import { describe, expect, it } from 'vitest';
import { emLinhas, idiomasDaVitrine, pecasDoTrabalho, slugsVitrines, somaRazoes, trabalhosDaVitrine } from './vitrines';

describe('trabalhosDaVitrine', () => {
  it('abre com o primeiro que tem vídeo e mantém a ordem do resto', () => {
    expect(trabalhosDaVitrine('sites').map((t) => t.slug)).toEqual(['site-ohc-motors', 'site-rabelo-design', 'site-whynot', 'site-mh-phones', 'site-passem-a-respeitar']);
  });

  it('sem nenhum vídeo, abre com o primeiro da lista', () => {
    expect(trabalhosDaVitrine('apps')[0].slug).toBe('app-whynot-lab');
  });
});

describe('pecasDoTrabalho', () => {
  it('vídeo principal, vídeos extras e galeria, nessa ordem', () => {
    const pecas = pecasDoTrabalho({ midia: 'clipe-sopranos', midiasExtras: ['sopranos-ja-saiu'] });
    expect(pecas.map((p) => 'video' in p)).toEqual([true, true]);
    expect(pecas[0].razao).toBeCloseTo(16 / 9, 2);
  });

  it('a imagem principal não se repete na galeria', () => {
    const fontes = pecasDoTrabalho({ midia: 'hora-bolas' }).map((p) => ('src' in p ? p.src : ''));
    expect(new Set(fontes).size).toBe(fontes.length);
    expect(fontes).toHaveLength(9);
  });
});

describe('emLinhas', () => {
  const pecas = (...razoes: number[]) => razoes.map((razao) => ({ razao }));

  it('divide sem mudar a ordem nem perder peça', () => {
    const todas = pecas(0.56, 0.56, 0.56, 1.5, 0.67, 1.5, 0.56, 0.56, 0.56);
    const linhas = emLinhas(todas, 3.4);
    expect(linhas).toHaveLength(2);
    expect(linhas.flat()).toEqual(todas);
    for (const l of linhas) expect(somaRazoes(l)).toBeGreaterThan(2.5);
  });

  it('poucas peças ficam numa linha só, e nenhuma linha sai vazia', () => {
    expect(emLinhas(pecas(0.56), 3.4)).toHaveLength(1);
    for (const l of emLinhas(pecas(12, 0.5), 3)) expect(l.length).toBeGreaterThan(0);
  });
});

describe('idiomas', () => {
  it('a troca de idioma fica na mesma vitrine', () => {
    expect(idiomasDaVitrine('apps').map((i) => i.href)).toEqual(['/apps', '/en/apps', '/es/apps', '/zh/apps']);
    expect(slugsVitrines('es')).toEqual(['direct-response', 'edicion', 'marketing', 'apps', 'sitios-web']);
  });
});
