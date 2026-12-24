'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Palco3D } from '@/components/home/Palco3D';
import { SeloIA } from '@/components/SeloIA';
import { VideoLoop } from '@/components/VideoLoop';
import { abas, type Idioma } from '@/data/idiomas';
import { textos } from '@/data/textos';
import type { Trabalho } from '@/data/trabalhos';
import { ehVideo, midia } from '@/lib/midia';
import { gsap, MIDIA, ScrollTrigger, useGSAP } from '@/lib/motion';
import { caminho } from '@/lib/rotas';

interface Props {
  /** Já no idioma */
  itens: Trabalho[];
  lang: Idioma;
}

/** Mesma condição do CSS de .pelicula (globals.css): mouse, tela larga e movimento liberado */
const CONSULTA_PELICULA = `${MIDIA.desktop} and ${MIDIA.movimento}`;

/**
 * Destaques como película: no desktop a seção fica presa e, rolando para
 * baixo, os trabalhos correm na horizontal como clipes numa ilha de edição.
 * Cada um mantém a própria proporção. A agulha vermelha marca o que está no
 * ar: ele toca a prévia e acende. No celular, no tablet e com movimento
 * reduzido, os cards ficam um embaixo do outro (no toque, toca o que está no
 * meio da tela). Sem JS, a lista aparece inteira.
 */
export function Selecionados({ itens, lang }: Props) {
  const tx = textos[lang];
  const s = tx.selecionados;
  const raiz = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLDivElement>(null);
  /** Espaço vazio depois da seção: é a rolagem que ela passa presa (position: sticky) */
  const pista = useRef<HTMLDivElement>(null);
  const gatilho = useRef<ScrollTrigger | null>(null);
  /** Centro de cada quadro (e do fim do rolo) em px, na coordenada do trilho */
  const centros = useRef<number[]>([]);
  const [ativo, setAtivo] = useState<number | null>(null);
  const atual = useRef<number | null>(null);
  /** Progresso da película (0 a 1), lido pelo palco 3D a cada quadro */
  const progresso = useRef(0);
  const [palco, setPalco] = useState(false);
  const posters = useMemo(() => itens.map((t) => midia(t.midia).poster.jpg), [itens]);

  const acender = useCallback((i: number | null) => {
    if (i === atual.current) return;
    atual.current = i;
    setAtivo(i);
  }, []);

  useGSAP(
    () => {
      gsap.matchMedia().add(CONSULTA_PELICULA, () => {
        const el = trilho.current;
        const secao = raiz.current;
        const espaco = pista.current;
        if (!el || !secao || !espaco) return;
        const medir = () => {
          centros.current = [...el.querySelectorAll<HTMLElement>('[data-quadro], [data-fim-rolo]')].map((q) => q.offsetLeft + q.offsetWidth / 2);
        };
        // Da agulha sobre o primeiro quadro até a agulha sobre o fim do rolo
        const distancia = () => {
          const c = centros.current;
          return c.length > 1 ? c[c.length - 1] - c[0] : 0;
        };
        // Antes de cada medição do ScrollTrigger: as seções de baixo já contam com a pista
        const preparar = () => {
          medir();
          espaco.style.height = `${distancia()}px`;
        };
        preparar();
        ScrollTrigger.addEventListener('refreshInit', preparar);
        const quadroNoAr = (x: number) => {
          const c = centros.current;
          const agulha = c[0] - x;
          let melhor = 0;
          for (let i = 1; i < c.length; i++) if (Math.abs(c[i] - agulha) < Math.abs(c[melhor] - agulha)) melhor = i;
          // O último centro é o fim do rolo: nada toca ali
          return melhor < c.length - 1 ? melhor : null;
        };
        // Quadros em 3D: o que está sob a agulha fica de frente; os outros giram e recuam, como num carrossel.
        // Declarado antes do tween: o onUpdate dispara já na criação quando a página abre rolada.
        const quadros = [...el.querySelectorAll<HTMLElement>('[data-quadro]')];
        const inclinar = (x: number) => {
          const c = centros.current;
          const vw = window.innerWidth;
          quadros.forEach((q, i) => {
            const d = Math.max(-1.2, Math.min(1.2, (c[i] + x - c[0]) / vw));
            gsap.set(q, { rotateY: -d * 32, z: -Math.abs(d) * 260, transformPerspective: 1400, transformOrigin: d > 0 ? 'left center' : 'right center' });
          });
        };
        const acompanhar = () => {
          const x = Number(gsap.getProperty(el, 'x'));
          acender(quadroNoAr(x));
          inclinar(x);
        };
        const tween = gsap.to(el, {
          x: () => -distancia(),
          ease: 'none',
          // Também aqui, e não só no ScrollTrigger: o scrub continua depois da última rolagem, e o quadro aceso ficava para trás
          onUpdate: acompanhar,
          scrollTrigger: {
            // O pai, e não a seção: presa por sticky, ela muda de lugar com a rolagem
            trigger: secao.parentElement,
            start: 'top top',
            end: () => `+=${distancia()}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
            // Cada parada deixa um quadro inteiro sob a agulha
            snap: {
              snapTo: (p: number, st?: ScrollTrigger) => {
                const c = centros.current;
                const d = distancia();
                if (!d) return p;
                const alvos = c.map((x) => (x - c[0]) / d);
                const perto = (v: number) => alvos.reduce((m, a, i) => (Math.abs(a - v) < Math.abs(alvos[m] - v) ? i : m), 0);
                // p já vem com a velocidade projetada, que pode levar de uma vez ao fim do rolo. O embalo passa no
                // máximo um quadro de onde a rolagem está; parada em cima de um quadro (foco do teclado), fica nele.
                const real = st?.progress ?? p;
                const aqui = perto(real);
                if (Math.abs(alvos[aqui] - real) * d < 2) return alvos[aqui];
                return alvos[Math.max(aqui - 1, Math.min(aqui + 1, perto(p)))];
              },
              duration: { min: 0.2, max: 0.5 },
              ease: 'power2.out',
            },
            onUpdate: (self) => {
              progresso.current = self.progress;
              acompanhar();
            },
          },
        });
        inclinar(Number(gsap.getProperty(el, 'x')));
        gatilho.current = tween.scrollTrigger ?? null;
        acender(0);
        setPalco(true);
        // O foco pode chegar antes de a película montar (Tab com o JS ainda carregando): o onFocus não teve para onde levar.
        // De novo no primeiro refresh, quando as medidas finais podem mudar o começo da pista.
        const alinharFoco = () => {
          const i = quadros.findIndex((q) => q.contains(document.activeElement));
          if (i >= 0) focar(i);
        };
        const noRefresh = () => {
          ScrollTrigger.removeEventListener('refresh', noRefresh);
          alinharFoco();
        };
        alinharFoco();
        ScrollTrigger.addEventListener('refresh', noRefresh);
        return () => {
          ScrollTrigger.removeEventListener('refresh', noRefresh);
          ScrollTrigger.removeEventListener('refreshInit', preparar);
          espaco.style.height = '';
          gatilho.current = null;
          acender(null);
          setPalco(false);
          gsap.set(quadros, { clearProps: 'transform' });
        };
      });
    },
    { scope: raiz },
  );

  // Toque e telas estreitas: o quadro que cruza o meio da tela toca a prévia
  useEffect(() => {
    if (window.matchMedia(CONSULTA_PELICULA).matches) return;
    const quadros = raiz.current?.querySelectorAll<HTMLElement>('[data-quadro]');
    if (!quadros) return;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const i = Number((e.target as HTMLElement).dataset.quadro);
          if (e.isIntersecting) acender(i);
          else if (atual.current === i) acender(null);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const q of quadros) io.observe(q);
    return () => io.disconnect();
  }, [acender]);

  /** Teclado na película: leva a rolagem até o quadro focado ficar sob a agulha */
  const focar = (i: number) => {
    const st = gatilho.current;
    const c = centros.current;
    if (!st || c.length < 2) return;
    const p = (c[i] - c[0]) / (c[c.length - 1] - c[0]);
    window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: 'instant' });
  };

  return (
    <div>
      <section ref={raiz} id="trabalhos" aria-labelledby="selecionados-titulo" className="pelicula margem relative isolate py-[clamp(72px,12vh,140px)]">
        {palco && (
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Palco3D posters={posters} progresso={progresso} />
          </div>
        )}
        <div className="mb-10 flex items-end justify-between lg:mb-6 gap-6 border-b border-linha pb-6">
          <div>
            <p className="rotulo mb-3 text-rec">{s.rotulo}</p>
            <h2 id="selecionados-titulo" className="titulo-display text-[clamp(48px,8vw,128px)] lg:whitespace-nowrap">
              {s.titulo}
            </h2>
          </div>
          <nav aria-label={tx.indice.abasAria} className="hidden md:block">
            <ul className="rotulo flex flex-wrap justify-end gap-x-5 gap-y-2 text-cinza">
              {abas.map((a) => (
                <li key={a}>
                  <Link href={caminho(lang, { pagina: 'trabalhos', aba: a })} className="hover:text-creme">
                    {tx.abas[a].nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={caminho(lang, { pagina: 'trabalhos' })} className="text-creme hover:text-rec">
                  {s.todos}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pelicula-janela relative">
          <div ref={trilho} className="pelicula-trilho" style={{ '--razao-primeiro': razao(itens[0]) } as React.CSSProperties}>
            <ol className="pelicula-quadros">
              {itens.map((t, i) => {
                const m = midia(t.midia);
                return (
                  <li key={t.slug} data-quadro={i} data-ativo={ativo === i ? '' : undefined} className="pelicula-quadro" style={{ '--razao': razao(t) } as React.CSSProperties}>
                    <Link href={caminho(lang, { pagina: 'trabalhos', trabalho: t.slug })} className="group block" onFocus={() => focar(i)}>
                      <span className="pelicula-midia relative block overflow-hidden bg-carvao">
                        <VideoLoop midia={m} alt="" tocar={ativo === i} preencher sizes="(min-width: 1024px) 60vw, 100vw" />
                        {t.feitoComIA && <SeloIA lang={lang} className="absolute top-3 left-3" />}
                        {ehVideo(m) && <span className="rotulo absolute right-3 bottom-3 bg-preto/80 px-2 py-1 text-creme">{tx.assistir}</span>}
                      </span>
                      <span className="mt-4 flex items-baseline gap-3">
                        <span className="rotulo text-cinza tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                        <span className="titulo-display text-[clamp(30px,3vw,48px)] lg:text-[clamp(26px,2.4vw,42px)] transition-colors group-hover:text-rec group-focus-visible:text-rec">
                          {t.titulo}
                        </span>
                      </span>
                      <span className="mt-1 block text-cinza">{[t.cliente, t.funcao].filter(Boolean).join(' · ')}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            {/* Fim do rolo: a última parada leva a todos os trabalhos */}
            <div data-fim-rolo className="pelicula-fim">
              <Link href={caminho(lang, { pagina: 'trabalhos' })} className="botao botao-rec">
                {s.todos}
              </Link>
            </div>
          </div>
          <div aria-hidden="true" className="pelicula-agulha" />
        </div>

        <nav aria-label={tx.indice.abasAria} className="mt-10 lg:hidden">
          <ul className="flex flex-wrap gap-2">
            {abas.map((a) => (
              <li key={a}>
                <Link href={caminho(lang, { pagina: 'trabalhos', aba: a })} className="botao text-creme">
                  {tx.abas[a].nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
      <div ref={pista} aria-hidden="true" />
    </div>
  );
}

/** Largura sobre altura da peça (o quadro mantém a proporção na película) */
function razao(t: Trabalho | undefined): number {
  if (!t) return 16 / 9;
  const m = midia(t.midia);
  return Math.round((m.width / m.height) * 1000) / 1000;
}
