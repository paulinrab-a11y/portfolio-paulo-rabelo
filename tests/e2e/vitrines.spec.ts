import AxeBuilder from '@axe-core/playwright';
import { idiomas, slugVitrine, vitrines } from '../../src/data/idiomas';
import { dadosVitrines } from '../../src/data/vitrines';
import { expect, test } from './fixtures';

const rota = (id: (typeof vitrines)[number], lang: (typeof idiomas)[number]) => `${lang === 'pt' ? '' : `/${lang}`}/${slugVitrine[id][lang]}`;

for (const id of vitrines) {
  test.describe(`vitrine ${id}`, () => {
    test('mostra só os trabalhos do tipo, sem link para outras áreas', async ({ page }) => {
      await page.goto(rota(id, 'pt'));
      await expect(page.getByRole('heading', { level: 1, name: dadosVitrines[id].textos.pt.titulo })).toBeVisible();
      const slugs = await page.locator('[data-trabalho]').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.trabalho));
      expect(slugs.sort()).toEqual([...dadosVitrines[id].trabalhos].sort());

      // Link interno: âncora, a mesma vitrine em outro idioma, o CV em PDF ou a peça inteira
      const internos = await page.locator('a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? ''));
      const permitidos = idiomas.map((l) => rota(id, l));
      expect(internos.filter((h) => !permitidos.includes(h) && !/^\/(media\/|paulo-rabelo-cv[^/]*\.pdf$)/.test(h))).toEqual([]);
      for (const h of await page.locator('a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute('href') ?? ''))) await expect(page.locator(h)).toHaveCount(1);
    });

    test('a troca de idioma mantém a vitrine e a mensagem do WhatsApp diz o tipo', async ({ page }) => {
      await page.goto(rota(id, 'pt'));
      for (const lang of ['en', 'es', 'zh', 'pt'] as const) {
        await page.locator(`header a[data-idioma="${lang}"]`).click();
        await expect(page).toHaveURL(new RegExp(`${rota(id, lang)}$`));
        const tx = dadosVitrines[id].textos[lang];
        await expect(page.getByRole('heading', { level: 1, name: tx.titulo })).toBeVisible();
        const zaps = page.locator('a[href^="https://wa.me/"]');
        await expect(zaps).toHaveCount(2);
        for (const a of await zaps.all()) expect(new URL((await a.getAttribute('href')) ?? '').searchParams.get('text')).toBe(tx.mensagemWhatsapp);
      }
    });

    test('noindex, canônico e imagem próprios, hreflang nos quatro idiomas e fora do sitemap', async ({ page, request }) => {
      await page.goto(rota(id, 'en'));
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${rota(id, 'en')}$`));
      for (const [codigo, lang] of [
        ['pt-BR', 'pt'],
        ['en', 'en'],
        ['es', 'es'],
        ['zh-CN', 'zh'],
      ] as const) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${codigo}"]`)).toHaveAttribute('href', new RegExp(`${rota(id, lang)}$`));
      }
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', new RegExp(`/og/vitrine-${id}-en\\.jpg$`));
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', `Paulo Rabelo: ${dadosVitrines[id].textos.en.titulo}`);
      const locs = [...(await (await request.get('/sitemap.xml')).text()).matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1]);
      for (const l of idiomas) expect(locs).not.toContain(rota(id, l));
    });

    test('sem rolagem lateral em 390, console limpo e sem violação WCAG A/AA', async ({ page }) => {
      const achados: string[] = [];
      page.on('pageerror', (e) => achados.push(`pageerror: ${e.message}`));
      page.on('console', (m) => {
        // Os vídeos são bloqueados de propósito pelo fixture
        if (['error', 'warning'].includes(m.type()) && !/Failed to load resource|ERR_FAILED|ERR_ABORTED/.test(m.text())) achados.push(`${m.type()}: ${m.text()}`);
      });
      await page.setViewportSize({ width: 390, height: 844 });
      for (const lang of idiomas) {
        await page.goto(rota(id, lang));
        // O body corta o que sobra: mede cada elemento que não está numa tira que rola
        const vazando = await page.evaluate(() =>
          [...document.querySelectorAll('header *, h1, h2, main p, main a, footer a')]
            .filter((e) => !e.closest('.overflow-x-auto, .max-lg\\:overflow-x-auto, .sr-only') && e.getBoundingClientRect().right > innerWidth + 1)
            .map((e) => `${e.tagName} ${e.textContent?.slice(0, 30)}`),
        );
        expect(vazando, lang).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), lang).toBe(390);
      }
      await page.goto(rota(id, 'pt'));
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('.grao').exclude('.vinheta').analyze();
      expect(
        violations.map(
          (v) =>
            `${v.id}: ${v.nodes
              .map((n) => n.target.join(' '))
              .slice(0, 3)
              .join(' | ')}`,
        ),
      ).toEqual([]);
      expect(achados).toEqual([]);
    });
  });
}

test('vídeo inteiro só carrega no play, e um som por vez', { tag: '@video' }, async ({ page }) => {
  const inteiros: string[] = [];
  page.on('request', (r) => {
    if (/\/full\.(mp4|webm)/.test(r.url())) inteiros.push(r.url());
  });
  await page.goto('/direct-response');
  await page.waitForLoadState('load');
  await page.locator('footer').scrollIntoViewIfNeeded();
  expect(inteiros).toEqual([]);

  const players = page.locator('video[data-player]');
  const tocando = () => players.evaluateAll((vs) => vs.map((v, i) => ((v as HTMLVideoElement).paused ? -1 : i)).filter((i) => i >= 0));
  const assistir = page.getByRole('button', { name: /Assistir/ });
  await assistir.first().click();
  await expect.poll(tocando).toEqual([0]);
  // O primeiro botão agora é o do segundo player
  await assistir.first().click();
  await expect.poll(tocando).toEqual([1]);

  // Tocando, os controles não cobrem a legenda; pausado, voltam
  await page.locator('h1').hover();
  await expect(page.locator('main input[type="range"]').nth(1).locator('../..')).toHaveCSS('opacity', '0');
  await players.nth(1).click({ position: { x: 60, y: 60 } });
  await expect.poll(tocando).toEqual([]);
  await expect(page.locator('main input[type="range"]').nth(1).locator('../..')).toHaveCSS('opacity', '1');
});
