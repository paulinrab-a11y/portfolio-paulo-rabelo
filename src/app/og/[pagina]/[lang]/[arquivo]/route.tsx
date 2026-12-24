import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { type Idioma, idiomas } from '@/data/idiomas';
import { servicos } from '@/data/servicos';
import { textos } from '@/data/textos';
import { trabalhos } from '@/data/trabalhos';
import { servicoEm, trabalhoEm } from '@/lib/i18n';
import { type Midia, midia } from '@/lib/midia';
import { servicosComTrabalho, trabalhoDaVitrine, trabalhosDoServico } from '@/lib/servicos';
import { buscar } from '@/lib/trabalhos';

/**
 * Imagem de compartilhamento (WhatsApp, LinkedIn) de cada trabalho e serviço:
 * a peça inteira, sem corte nem filtro, com o título e o nome. Tudo sai no
 * build; endereço fora da lista é 404, sem função rodando. O link nos
 * metadados vem de imagemPeca (src/lib/metadados.ts).
 */
export const dynamic = 'force-static';
export const dynamicParams = false;

interface Params {
  pagina: string;
  lang: string;
  arquivo: string;
}

export function generateStaticParams(): Params[] {
  return idiomas.flatMap((lang) => [
    ...trabalhos.map((t) => ({ pagina: 'trabalhos', lang, arquivo: `${t.slug}.jpg` })),
    ...servicosComTrabalho(servicos, trabalhos).map((s) => ({ pagina: 'servicos', lang, arquivo: `${s.slug}.jpg` })),
  ]);
}

/** Título no idioma e a peça que ilustra (no serviço, o trabalho do monitor da página) */
function conteudo(pagina: string, lang: Idioma, slug: string): { titulo: string; m: Midia; ia?: boolean } | undefined {
  if (pagina === 'trabalhos') {
    const t = buscar(trabalhos, slug);
    return t && { titulo: trabalhoEm(t, lang).titulo, m: midia(t.midia), ia: t.feitoComIA };
  }
  const s = servicos.find((x) => x.slug === slug);
  const t = s && trabalhoDaVitrine(s, trabalhosDoServico(s, trabalhos));
  return t && { titulo: servicoEm(s, lang).titulo, m: midia(t.midia), ia: t.feitoComIA };
}

const LARGURA = 1200;
const ALTURA = 630;
const RESPIRO = 56;
const fonte = (arquivo: string) => readFile(join(process.cwd(), 'src/estilos/fontes', arquivo));

export async function GET(_: Request, { params }: { params: Promise<Params> }) {
  const { pagina, lang, arquivo } = await params;
  const idioma = lang as Idioma;
  const c = conteudo(pagina, idioma, arquivo.replace(/\.jpg$/, ''));
  if (!c) return new Response(null, { status: 404 });
  const { titulo, m, ia } = c;

  // A peça cabe inteira numa caixa de 660 × 518
  const escala = Math.min(660 / m.width, (ALTURA - RESPIRO * 2) / m.height);
  const [largura, altura] = [Math.round(m.width * escala), Math.round(m.height * escala)];
  const colunaTexto = LARGURA - RESPIRO * 3 - largura;
  // A maior palavra cabe na coluna: letra latina da Big Shoulders tem até ~0,54 em; ideograma, 1 em (e quebra em qualquer ponto)
  const chines = idioma === 'zh';
  const maior = Math.max(...titulo.split(/\s+/).map((p) => p.replace(/[\u2e80-\uffef]/g, '').length), 4);
  // e o texto todo cabe na altura (título longo ao lado de peça larga)
  const pelaAltura = Math.sqrt((colunaTexto * 380) / (titulo.length * (chines ? 1.2 : 0.7)));
  const corpo = Math.floor(Math.min(chines ? 84 : 116, colunaTexto / (maior * 0.54), pelaAltura));

  const [big, noto, poster] = await Promise.all([
    fonte('og-big-shoulders-black.ttf'),
    fonte('og-noto-sans-sc.otf'),
    readFile(join(/* turbopackIgnore: true */ process.cwd(), 'public', m.poster.jpg)),
  ]);
  const src = `data:image/${m.poster.jpg.endsWith('.png') ? 'png' : 'jpeg'};base64,${poster.toString('base64')}`;
  const canto = { position: 'absolute', width: 26, height: 26, borderColor: '#f3efe4', borderStyle: 'solid', borderWidth: 0 } as const;

  const png = await new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: RESPIRO,
        background: '#0b0b0c',
        color: '#f3efe4',
        fontFamily: 'Big, Noto',
      }}
    >
      <div style={{ width: colunaTexto, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 34, textTransform: 'uppercase' }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#e23e3a', marginRight: 14 }} />
          Paulo Rabelo
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          {/* A Noto do repositório é Regular: o contorno dá o peso de título aos ideogramas */}
          <div style={{ fontSize: corpo, lineHeight: chines ? 1.12 : 0.98, textTransform: 'uppercase', ...(chines ? { WebkitTextStroke: '2px #f3efe4' } : {}) }}>{titulo}</div>
          {ia && (
            <div style={{ display: 'flex', alignItems: 'center', marginTop: 24, padding: '6px 14px', border: '2px solid #f3efe4', fontSize: 26, textTransform: 'uppercase' }}>
              <div style={{ width: 11, height: 11, background: '#e23e3a', marginRight: 10 }} />
              {textos[idioma].selo.ia}
            </div>
          )}
        </div>
      </div>
      <div style={{ position: 'relative', display: 'flex', width: largura, height: altura }}>
        {/* biome-ignore lint/performance/noImgElement: o ImageResponse só aceita <img> */}
        <img src={src} alt="" width={largura} height={altura} />
        <div style={{ ...canto, top: -12, left: -12, borderTopWidth: 3, borderLeftWidth: 3 }} />
        <div style={{ ...canto, top: -12, right: -12, borderTopWidth: 3, borderRightWidth: 3 }} />
        <div style={{ ...canto, bottom: -12, left: -12, borderBottomWidth: 3, borderLeftWidth: 3 }} />
        <div style={{ ...canto, bottom: -12, right: -12, borderBottomWidth: 3, borderRightWidth: 3 }} />
      </div>
    </div>,
    {
      width: LARGURA,
      height: ALTURA,
      fonts: [
        { name: 'Big', data: big, weight: 400 },
        { name: 'Noto', data: noto, weight: 400 },
      ],
    },
  ).arrayBuffer();

  // JPEG: o WhatsApp deixa de mostrar a prévia quando a imagem pesa demais
  const jpg = await sharp(Buffer.from(png)).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
