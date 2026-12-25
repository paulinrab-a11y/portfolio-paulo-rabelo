import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { idiomas, vitrines } from '@/data/idiomas';
import { trabalhos } from '@/data/trabalhos';
import { dadosVitrines } from '@/data/vitrines';
import { imagemVitrine } from '@/lib/vitrines';

const raiz = join(__dirname, '..', '..');

describe.each(vitrines)('vitrine %s', (id) => {
  const { trabalhos: lista, textos } = dadosVitrines[id];

  it('todo slug existe em trabalhos.ts, sem repetir', () => {
    const slugs = trabalhos.map((t) => t.slug);
    for (const s of lista) expect(slugs, s).toContain(s);
    expect(new Set(lista).size).toBe(lista.length);
  });

  it('não mostra as peças que ficaram de fora por decisão', () => {
    expect(lista).not.toContain('historia-ilustrada-ia');
  });

  it('UGC e criativos com IA aparecem só em direct response, a pedido do Paulo', () => {
    for (const s of ['criativos-direct-response', 'ugc-com-ia']) expect(lista.includes(s)).toBe(id === 'direct-response');
  });

  it.each(idiomas)('textos completos em %s, com a descrição no tamanho', (lang) => {
    const tx = textos[lang];
    for (const [campo, valor] of Object.entries(tx))
      expect(
        [valor].flat().every((x) => x.trim().length > 1),
        campo,
      ).toBe(true);
    expect(tx.provas).toHaveLength(textos.pt.provas.length);
    expect(tx.descricao.length).toBeLessThanOrEqual(155);
    if (lang === 'zh') expect(JSON.stringify(Object.values(tx).flat().join(''))).not.toMatch(/[?!,]\s/);
  });

  it.each(idiomas)('imagem de compartilhamento 1200×630 própria em %s', (lang) => {
    const jpg = readFileSync(join(raiz, 'public', imagemVitrine(id, lang)));
    const sof = jpg.findIndex((b, i) => b === 0xff && [0xc0, 0xc2].includes(jpg[i + 1]));
    expect([jpg.readUInt16BE(sof + 7), jpg.readUInt16BE(sof + 5)]).toEqual([1200, 630]);
  });
});

it('nenhum slug de vitrine esconde uma rota fixa do site', () => {
  const fixas = readdirSync(join(raiz, 'src/app/(pt)'));
  for (const id of vitrines) expect(fixas).not.toContain(id);
});
