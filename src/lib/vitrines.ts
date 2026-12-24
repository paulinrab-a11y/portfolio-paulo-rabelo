import { type Idioma, idiomas, slugVitrine, type Vitrine } from '@/data/idiomas';
import { trabalhos } from '@/data/trabalhos';
import { dadosVitrines } from '@/data/vitrines';
import { type Midia, midia } from './midia';
import { caminho } from './rotas';
import { buscar } from './trabalhos';

/** Trabalhos da vitrine, na ordem dela: abre com o primeiro que tem vídeo (sem vídeo, com o primeiro) */
export function trabalhosDaVitrine(vitrine: Vitrine) {
  const lista = dadosVitrines[vitrine].trabalhos.map((s) => buscar(trabalhos, s)).filter((t) => t !== undefined);
  const abre = lista.find((t) => midia(t.midia).preview) ?? lista[0];
  return [abre, ...lista.filter((t) => t !== abre)];
}

/** Imagem de compartilhamento da vitrine (gerada por scripts/og.mjs) */
export function imagemVitrine(vitrine: Vitrine, lang: Idioma): string {
  return `/og/vitrine-${vitrine}-${lang}.jpg`;
}

export function slugsVitrines(lang: Idioma): string[] {
  return Object.values(slugVitrine).map((s) => s[lang]);
}

/** A mesma vitrine em cada idioma, para a troca de idioma */
export function idiomasDaVitrine(vitrine: Vitrine): Array<{ lang: Idioma; href: string }> {
  return idiomas.map((lang) => ({ lang, href: caminho(lang, { pagina: 'vitrine', vitrine }) }));
}

export type Peca = { razao: number; largura: number; altura: number } & ({ video: Midia } | { src: string; fallback?: string; label?: string });

/** Todas as peças de um trabalho, na ordem da página dele: principal, vídeos extras e galeria */
export function pecasDoTrabalho(trabalho: { midia: string; midiasExtras?: string[] }): Peca[] {
  const m = midia(trabalho.midia);
  const extras = [...(m.extra ?? []), ...(trabalho.midiasExtras ?? []).map((s) => midia(s))];
  const deVideo = (v: Midia): Peca => {
    const { width = v.width, height = v.height } = v.full ?? v;
    return { razao: width / height, largura: width, altura: height, video: v };
  };
  const deImagem = (i: { src: string; fallback?: string; width: number; height: number; label?: string }): Peca => ({
    razao: i.width / i.height,
    largura: i.width,
    altura: i.height,
    src: i.src,
    fallback: i.fallback,
    label: i.label,
  });
  const imagens = m.images ?? [];
  const principal = m.preview
    ? deVideo(m)
    : deImagem(imagens.find((i) => i.src === m.poster.avif) ?? { src: m.poster.avif, fallback: m.poster.jpg, width: m.width, height: m.height });
  const galeria = imagens.filter((i) => (i.label !== 'thumb' || !m.preview) && i.src !== m.poster.avif);
  return [principal, ...extras.map(deVideo), ...galeria.map(deImagem)];
}

export function somaRazoes(pecas: Array<{ razao: number }>): number {
  return pecas.reduce((s, p) => s + p.razao, 0);
}

/**
 * Divide as peças em linhas justificadas, sem mudar a ordem: na mesma linha
 * todas ficam com a mesma altura. `alvo` é a soma de proporções por linha
 * (quanto maior, mais baixa a linha).
 */
export function emLinhas<T extends { razao: number }>(pecas: T[], alvo: number): T[][] {
  const total = somaRazoes(pecas);
  const n = Math.max(1, Math.round(total / alvo));
  const linhas: T[][] = Array.from({ length: n }, () => []);
  let antes = 0;
  for (const p of pecas) {
    linhas[Math.min(n - 1, Math.floor(((antes + p.razao / 2) / total) * n))].push(p);
    antes += p.razao;
  }
  return linhas.filter((l) => l.length > 0);
}
