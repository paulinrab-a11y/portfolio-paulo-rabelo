import Link from 'next/link';
import { SeloIA } from '@/components/SeloIA';
import { VideoLoop } from '@/components/VideoLoop';
import { codigoHtml, type Idioma } from '@/data/idiomas';
import { textos } from '@/data/textos';
import { novidades, type Trabalho } from '@/data/trabalhos';
import { midia, proporcao } from '@/lib/midia';
import { caminho } from '@/lib/rotas';
import { buscar } from '@/lib/trabalhos';

/** Lugar de cada novidade na grade: as duas primeiras grandes, as outras em fileira (em pares no celular) */
const LUGAR = ['col-span-2 md:col-span-13', 'col-span-2 md:col-span-11'];

/**
 * Tela de site ou app aparece inteira, na proporção dela. Só na fileira de
 * baixo, em quadro vertical, ela é recortada, e aí a partir do canto de cima à
 * esquerda, onde ficam o título e o menu.
 */
function quadro(t: Trabalho, i: number): string {
  if (i >= 2) return 'aspect-[4/5]';
  return ehTela(t) ? 'aspect-(--razao)' : 'aspect-[16/10]';
}
const ehTela = (t: Trabalho) => t.categorias.some((c) => c === 'sites' || c === 'apps') && midia(t.midia).orientation !== 'vertical';

/**
 * "Saiu agora": o que acabou de sair da ilha, com o mês. Apps têm o botão de
 * baixar direto; o resto leva ao trabalho. Server component: o conteúdo já
 * chega traduzido e só o VideoLoop roda no navegador.
 */
export function Novidades({ lang, lista }: { lang: Idioma; lista: Trabalho[] }) {
  const tx = textos[lang].novidades;
  const mes = new Intl.DateTimeFormat(codigoHtml[lang], { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const itens = novidades.flatMap((n) => {
    const t = buscar(lista, n.slug);
    return t ? [{ ...n, t }] : [];
  });

  return (
    <section aria-labelledby="novidades-titulo" className="margem py-[clamp(80px,14vh,160px)]">
      <p className="rotulo mb-3 text-rec">{tx.rotulo}</p>
      <h2 id="novidades-titulo" className="titulo-display mb-12 text-[clamp(48px,8vw,128px)]">
        {tx.titulo}
      </h2>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-24 md:gap-x-6 md:gap-y-14">
        {itens.map(({ t, mes: m, baixar }, i) => {
          const href = caminho(lang, { pagina: 'trabalhos', trabalho: t.slug });
          return (
            <li key={t.slug} className={`novidade flex flex-col ${LUGAR[i] ?? 'md:col-span-6'}`}>
              <Link href={href} tabIndex={-1} aria-hidden="true" className="group relative block overflow-hidden bg-carvao">
                <span className={`novidade-midia relative block ${quadro(t, i)}`} style={{ '--razao': proporcao(midia(t.midia)) } as React.CSSProperties}>
                  <VideoLoop
                    midia={midia(t.midia)}
                    ajuste={ehTela(t) ? 'topo' : 'cover'}
                    alt=""
                    preencher
                    sizes={i < 2 ? '(min-width: 768px) 58vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
                  />
                </span>
                {t.feitoComIA && <SeloIA lang={lang} className="absolute top-3 left-3" />}
              </Link>
              <div className="mt-4">
                <p className="rotulo text-rec">
                  <time dateTime={m}>{mes.format(new Date(`${m}-01T00:00:00Z`))}</time>
                </p>
                <h3 className={`titulo-display mt-2 ${i < 2 ? 'text-[clamp(36px,4vw,64px)]' : 'text-[clamp(24px,2.4vw,40px)]'}`}>
                  <Link href={href} className="transition-colors hover:text-rec focus-visible:text-rec">
                    {t.titulo}
                  </Link>
                </h3>
                <p className={`mt-1 text-cinza ${i < 2 ? '' : 'max-md:text-sm'}`}>{[t.cliente, t.funcao].filter(Boolean).join(' · ')}</p>
                {baixar && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={baixar} target="_blank" rel="noopener noreferrer" className="botao botao-rec">
                      {tx.baixar} <span aria-hidden="true">↗</span>
                    </a>
                    <Link href={href} className="botao text-creme">
                      {tx.ver}
                    </Link>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
