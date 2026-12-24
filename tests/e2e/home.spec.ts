import { expect, test } from './fixtures';

test.describe('home', () => {
  test.beforeEach(async ({ page }) => {
    // Pula a abertura: ela tem teste próprio
    await page.addInitScript(() => sessionStorage.setItem('abertura-vista', '1'));
  });

  test('em segundos: quem é, trabalho em movimento e como chamar', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /Paulo\s+Rabelo/i })).toBeVisible();
    await expect(page.getByText('edição · motion · direção de arte').first()).toBeAttached();
    await expect(page.getByRole('link', { name: 'Ver trabalhos' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Falar comigo' })).toBeVisible();
    await expect(page.getByTestId('abertura')).toBeHidden();
  });

  test('6 trabalhos selecionados com link para a página de cada um', async ({ page }) => {
    await page.goto('/');
    const itens = page.locator('#trabalhos ol > li');
    await expect(itens).toHaveCount(6);
    await expect(itens.first().getByRole('link')).toHaveAttribute('href', /^\/trabalhos\/[a-z0-9-]+$/);
  });

  test('contato: WhatsApp com a mensagem, e-mail, LinkedIn e Instagram', async ({ page }) => {
    await page.goto('/');
    const fim = page.locator('#contato');
    await expect(fim.getByRole('heading', { name: /Trabalhe comigo/i })).toBeAttached();
    const zap = await fim.getByRole('link', { name: /WhatsApp/ }).getAttribute('href');
    expect(decodeURIComponent(zap ?? '')).toBe('https://wa.me/5511975231957?text=Oi, Paulo! Vi seu portfólio e quero falar sobre um projeto.');
    await expect(fim.getByRole('link', { name: /paulinrab@gmail.com/ })).toHaveAttribute('href', 'mailto:paulinrab@gmail.com');
    await expect(fim.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', /linkedin\.com\/in\/paulinrab/);
    await expect(fim.getByRole('link', { name: /whynotvisuals_/ })).toBeAttached();
  });

  test('o timecode do cabeçalho anda com a rolagem e termina em FIM', async ({ page }) => {
    await page.goto('/');
    const tc = page.getByTestId('timecode-cabecalho');
    await expect(tc).toHaveText('00:00:00:00');
    // As seções presas (película, timeline) só ganham a altura final depois que o
    // ScrollTrigger mede a página: repete o pulo até chegar ao fim de verdade
    await expect
      .poll(async () => {
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        return tc.textContent();
      })
      .toBe('FIM');
  });

  test('em inglês o timecode termina em END, não em FIM', async ({ page }) => {
    await page.goto('/en');
    const tc = page.getByTestId('timecode-cabecalho');
    // As seções presas (película, timeline) só ganham a altura final depois que o
    // ScrollTrigger mede a página: repete o pulo até chegar ao fim de verdade
    await expect
      .poll(async () => {
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        return tc.textContent();
      })
      .toBe('END');
  });

  test('clientes e artistas em créditos', async ({ page }) => {
    await page.goto('/');
    const creditos = page.getByRole('region', { name: 'Lista de clientes e artistas' });
    for (const nome of ['OHC Motors', 'DDPAI', 'Hora Bolas Club', 'Podcast Opinião Segura', 'Anjo005']) {
      await expect(creditos.getByText(nome, { exact: true }).first()).toBeAttached();
    }
  });

  test('sem largura extra: a página não abre com zoom de afastamento no celular', async ({ page }) => {
    for (const rota of ['/', '/trabalhos', '/trabalhos/ugc-com-ia', '/sobre', '/cv']) {
      await page.goto(rota);
      const [largura, visivel] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(largura, rota).toBeLessThanOrEqual(visivel);
    }
  });

  test('menu do celular abre, fecha com Esc e fecha ao navegar', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'O menu em <details> só aparece no celular');
    await page.goto('/');
    const menu = page.locator('header details');
    await menu.locator('summary').click();
    await expect(menu).toHaveAttribute('open', '');
    await expect(menu.getByRole('link', { name: /Marketing/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');
    await menu.locator('summary').click();
    await menu.getByRole('link', { name: /Sites/ }).click();
    await expect(page).toHaveURL(/\/trabalhos\/sites$/);
    await expect(menu).not.toHaveAttribute('open', '');
  });

  test('cabeçalho cabe numa tela de 320 px (o Menu não fica cortado)', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/trabalhos');
    const [largura, visivel, direitaMenu] = await page.evaluate(() => {
      const h = document.querySelector('header') as HTMLElement;
      return [h.scrollWidth, h.clientWidth, (document.querySelector('header summary') as HTMLElement).getBoundingClientRect().right];
    });
    expect(largura).toBeLessThanOrEqual(visivel);
    expect(direitaMenu).toBeLessThanOrEqual(320);
  });

  test('menu com Serviços cabe no cabeçalho em 1024, 1280 e 1440 px, nos quatro idiomas', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Larguras de desktop');
    for (const largura of [1024, 1280, 1440]) {
      await page.setViewportSize({ width: largura, height: 800 });
      for (const [rota, servicos] of [
        ['/links', '/servicos'],
        ['/en/services', '/en/services'],
        ['/es/servicios', '/es/servicios'],
        ['/zh/services', '/zh/services'],
      ]) {
        await page.goto(rota);
        // Abaixo de 1280 px as sete entradas não cabem em linha: ficam no botão Menu
        const emLinha = largura >= 1280;
        await expect(page.locator('header summary')).toBeVisible({ visible: !emLinha });
        if (!emLinha) await page.locator('header summary').click();
        await expect(page.locator(`header nav a[href="${servicos}"]:not([data-idioma])`).filter({ visible: true })).toHaveCount(1);
        const medida = await page.evaluate(() => {
          const h = document.querySelector('header') as HTMLElement;
          const blocos = [...h.children].map((c) => c.getBoundingClientRect());
          const itens = [...h.querySelectorAll('nav:first-child > ul > li')].map((li) => li.getBoundingClientRect());
          return {
            sobra: h.clientWidth - h.scrollWidth,
            sobrepoe: blocos.some((b, i) => i > 0 && b.left < blocos[i - 1].right),
            linhas: new Set(itens.map((r) => Math.round(r.top))).size,
            altura: Math.max(...itens.map((r) => r.height)),
          };
        });
        expect(medida, `${rota} em ${largura}`).toMatchObject({ sobra: 0, sobrepoe: false, linhas: 1 });
        expect(medida.altura, `${rota} em ${largura}`).toBeLessThan(34);
      }
    }
  });

  test('menu do celular fecha ao tocar em Contato na própria home', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'O menu em <details> só aparece no celular');
    await page.goto('/');
    const menu = page.locator('header details');
    await menu.locator('summary').click();
    await menu.getByRole('link', { name: /Contato/ }).click();
    await expect(menu).not.toHaveAttribute('open', '');
    await expect(page.locator('#contato')).toBeInViewport();
  });

  test('nenhum vídeo continua tocando fora da tela', { tag: '@video' }, async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('load');
    // Passa pela timeline e pelos destaques e para no fim da página
    // scrollBy e não mouse.wheel: o WebKit do iPhone não tem roda do mouse
    for (let y = 0; y < 12; y++) {
      await page.evaluate(() => window.scrollBy(0, 900));
      await page.waitForTimeout(150);
    }
    // A página só ganha a altura final depois que o ScrollTrigger mede as seções
    // presas, e o vídeo pausa pelo IntersectionObserver (assíncrono): confere
    // até estabilizar no fim da página
    await expect
      .poll(
        async () => {
          await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          await page.waitForTimeout(400);
          return page.evaluate(() =>
            [...document.querySelectorAll('video')]
              .filter((v) => !v.paused)
              .map((v) => {
                const r = v.getBoundingClientRect();
                return { src: v.currentSrc.split('/').pop(), naTela: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth };
              })
              .filter((v) => !v.naTela),
          );
        },
        { timeout: 15_000 },
      )
      .toEqual([]);
  });

  test('timeline: setas do teclado trocam o clipe no monitor', async ({ page, isMobile }) => {
    test.skip(isMobile, 'No celular a timeline vira faixas com toque');
    await page.goto('/');
    const primeiro = page.locator('section.so-movimento .lg\\:block [data-clipe="0"]');
    await primeiro.focus();
    await expect(primeiro).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('section.so-movimento .lg\\:block [data-clipe="1"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('section.so-movimento .lg\\:block [data-clipe="1"]')).toBeFocused();
  });

  test('timeline: a agulha segue o mouse sobre as trilhas, sem prender a rolagem', async ({ page, isMobile }) => {
    test.skip(isMobile, 'No celular a timeline vira faixas com toque');
    await page.goto('/');
    const secao = page.locator('section.so-movimento');
    // Só a película dos destaques prende a tela
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    await expect(secao).not.toHaveCSS('position', 'sticky');
    const trilhas = secao.locator('[data-trilhas]');
    await trilhas.scrollIntoViewIfNeeded();
    const caixa = await trilhas.boundingBox();
    if (!caixa) throw new Error('trilhas sem posição');
    // Leva a agulha até o fim: o clipe que termina no fim da timeline acende
    await page.mouse.move(caixa.x + caixa.width - 2, caixa.y + caixa.height / 2);
    const noFim = await trilhas.locator('[data-clipe]').evaluateAll((bs) => {
      const ultimo = bs.reduce((a, b) => (b.getBoundingClientRect().right > a.getBoundingClientRect().right ? b : a));
      return (ultimo as HTMLElement).dataset.clipe;
    });
    await expect(trilhas.locator(`[data-clipe="${noFim}"]`)).toHaveAttribute('aria-pressed', 'true');
  });

  test('JSON-LD de pessoa com o nome completo e do site', async ({ page }) => {
    await page.goto('/');
    // A home tem mais de um bloco (pessoa e site): pega o da pessoa
    const blocos = await page.locator('script[type="application/ld+json"]').allTextContents();
    const ld = blocos.map((b) => JSON.parse(b)).find((d) => d['@type'] === 'Person') ?? {};
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Paulo Vitor Pereira Rabelo');
    expect(blocos.map((b) => JSON.parse(b)['@type'])).toContain('WebSite');
  });
});

test.describe('herói: monitor e mini timeline do reel', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('abertura-vista', '1'));
  });

  test('um clipe por corte do reel, cada um levando a um trabalho, e o link do que está no monitor', async ({ page }) => {
    await page.goto('/');
    const cortes = page.locator('[data-corte]');
    await expect(cortes).toHaveCount(16);
    for (const href of await cortes.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) expect(href).toMatch(/^\/trabalhos\/[a-z0-9-]+$/);
    const noMonitor = page.locator('section[aria-labelledby="heroi-nome"] a.link-monitor');
    await expect(noMonitor).toHaveAttribute('href', '/trabalhos/fashion-film-the-invisible-force');
  });

  test('o nome do trabalho em tela troca no corte e bate com o clipe aceso', { tag: '@video' }, async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Autoplay do WebKit no CI não é confiável');
    await page.goto('/');
    // Lê o clipe aceso e o link de uma vez só: cada corte dura ~1,5 s
    const estado = () =>
      page.evaluate(() => ({
        link: document.querySelector('section[aria-labelledby="heroi-nome"] a.link-monitor')?.getAttribute('href'),
        clipe: document.querySelector('[data-corte][data-ativo]')?.getAttribute('href'),
      }));
    await expect.poll(async () => (await estado()).link, { timeout: 15_000 }).not.toBe('/trabalhos/fashion-film-the-invisible-force');
    await expect
      .poll(async () => {
        const e = await estado();
        return e.link === e.clipe;
      })
      .toBe(true);
  });
});

test.describe('destaques como película', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('abertura-vista', '1'));
  });

  /** Índice do quadro aceso e se ele está sob a agulha */
  const sobAgulha = (page: import('@playwright/test').Page) =>
    page.evaluate(() => {
      const agulha = document.querySelector('.pelicula-agulha') as HTMLElement;
      const q = document.querySelector('[data-quadro][data-ativo]') as HTMLElement | null;
      if (!q) return null;
      const x = agulha.getBoundingClientRect().left;
      const r = q.getBoundingClientRect();
      return { i: Number(q.dataset.quadro), sob: r.left <= x && x <= r.right };
    });

  test('rolando, a película corre na horizontal e o quadro aceso fica sob a agulha', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Película só no desktop com mouse');
    await page.goto('/');
    await page.locator('#trabalhos').scrollIntoViewIfNeeded();
    await expect(page.locator('.pelicula-agulha')).toBeVisible();
    await expect(page.locator('[data-palco-3d]')).toHaveCount(1);
    await expect.poll(() => sobAgulha(page)).toEqual({ i: 0, sob: true });
    // Duas voltas de roda caem no meio da película (mais que isso passa do fim do rolo em telas baixas)
    for (let k = 0; k < 2; k++) {
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(150);
    }
    await expect
      .poll(async () => {
        const e = await sobAgulha(page);
        return e !== null && e.i > 0 && e.sob;
      })
      .toBe(true);
  });

  test('entrar e sair da película não conta como layout shift', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Película só no desktop com mouse');
    await page.goto('/');
    await expect(page.locator('[data-palco-3d]')).toHaveCount(1);
    await page.evaluate(() => {
      const w = window as unknown as { saltos: number };
      w.saltos = 0;
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as unknown as Array<{ value: number }>) w.saltos += e.value;
      }).observe({ type: 'layout-shift' });
    });
    await page.locator('#trabalhos').scrollIntoViewIfNeeded();
    // Passa da entrada e da saída da seção presa, até a timeline chegar à tela
    let presa = false;
    await expect
      .poll(
        async () => {
          await page.mouse.wheel(0, 400);
          await page.waitForTimeout(60);
          const [topo, abaixo] = await page.evaluate(() => [
            document.querySelector('#trabalhos')?.getBoundingClientRect().top ?? 1,
            document.querySelector('section.so-movimento')?.getBoundingClientRect().top ?? 9999,
          ]);
          if (topo === 0) presa = true;
          return abaixo;
        },
        { timeout: 30_000, intervals: [50] },
      )
      .toBeLessThan(200);
    expect(presa).toBe(true);
    expect(await page.evaluate(() => (window as unknown as { saltos: number }).saltos)).toBeLessThan(0.1);
  });

  test('no teclado, o quadro focado vai para baixo da agulha', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Película só no desktop com mouse');
    await page.goto('/');
    await page.locator('#trabalhos').scrollIntoViewIfNeeded();
    await page.locator('[data-quadro="3"] a').focus();
    await expect.poll(() => sobAgulha(page)).toEqual({ i: 3, sob: true });
  });

  test('no teclado, o foco que chega antes do JS também acende o quadro certo', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Película só no desktop com mouse');
    let liberar = () => {};
    const liberado = new Promise<void>((r) => {
      liberar = r;
    });
    await page.route('**/*.js', async (rota) => {
      await liberado;
      await rota.continue();
    });
    await page.goto('/', { waitUntil: 'commit' });
    await page.locator('[data-quadro="3"] a').focus();
    expect(await sobAgulha(page)).toBeNull();
    liberar();
    await expect.poll(() => sobAgulha(page)).toEqual({ i: 3, sob: true });
  });

  test('no teclado, vindo do topo da página, o foco também acende o quadro certo', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Película só no desktop com mouse');
    await page.goto('/');
    await expect(page.locator('[data-quadro][data-ativo]')).toHaveCount(1);
    await page.locator('[data-quadro="4"] a').focus();
    await expect.poll(() => sobAgulha(page)).toEqual({ i: 4, sob: true });
    expect(await page.locator('#trabalhos').evaluate((s) => s.scrollLeft)).toBe(0);
  });

  test('no celular e com movimento reduzido, os quadros ficam um embaixo do outro, sem prender a rolagem', async ({ page, isMobile }) => {
    if (!isMobile) await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.pelicula-agulha')).toBeHidden();
    await expect(page.locator('#trabalhos')).not.toHaveCSS('position', 'sticky');
    const esquerdas = await page.locator('[data-quadro]').evaluateAll((qs) => qs.map((q) => Math.round(q.getBoundingClientRect().left)));
    expect(Math.min(...esquerdas)).toBeGreaterThanOrEqual(0);
  });
});

test('manifesto: a agência inteira numa ilha de edição, em cada idioma', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('abertura-vista', '1'));
  await page.goto('/');
  const manifesto = page.getByRole('region', { name: 'Manifesto' });
  await expect(manifesto).toContainText('Uma agência inteira cabe numa ilha de edição.');
  await expect(manifesto).toContainText('A minha.');
  // Acento e til não podem ser cortados pela máscara de cada linha
  const folgas = await manifesto.locator('[data-linha]').evaluateAll((linhas) =>
    linhas.map((l) => {
      const mascara = (l.parentElement as HTMLElement).getBoundingClientRect();
      return (l.getBoundingClientRect().top - mascara.top) / parseFloat(getComputedStyle(l).fontSize);
    }),
  );
  for (const f of folgas) expect(f).toBeGreaterThan(0.15);
  await page.goto('/en');
  await expect(page.getByRole('region', { name: 'Manifesto' })).toContainText('A whole agency fits in one editing suite.');
});

test.describe('saiu agora', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('abertura-vista', '1'));
  });

  test('os trabalhos novos aparecem com o mês, e os apps com o botão de baixar', async ({ page }) => {
    await page.goto('/');
    const secao = page.locator('section[aria-labelledby="novidades-titulo"]');
    await expect(secao.getByRole('heading', { level: 2, name: 'Saiu agora' })).toBeVisible();
    await expect(secao.locator('li')).toHaveCount(6);
    await expect(secao.getByRole('link', { name: 'WHYNOT LAB', exact: true })).toHaveAttribute('href', '/trabalhos/app-whynot-lab');
    const baixar = secao.getByRole('link', { name: /Baixar grátis/ });
    await expect(baixar).toHaveCount(1);
    await expect(baixar.first()).toHaveAttribute('href', /^https:\/\/whynot-site-gamma\.vercel\.app/);
    await expect(secao.locator('time').first()).toHaveAttribute('datetime', /^\d{4}-\d{2}$/);
  });
});
