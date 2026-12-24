import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Bandeira } from '@/components/Bandeira';
import { pdfCv } from '@/components/paginas/PaginaSobre';
import { SeloIA } from '@/components/SeloIA';
import { Player } from '@/components/trabalhos/Player';
import { codigoHtml, type Idioma, nomeIdioma } from '@/data/idiomas';
import type { Trabalho } from '@/data/trabalhos';
import { baixarApp, dadosVitrines } from '@/data/vitrines';
import { legendaEm, linkWhatsapp, perfilNo, t as textosDe, trabalhoEm } from '@/lib/i18n';
import { metadadosPagina } from '@/lib/metadados';
import { fonteParaOtimizar, midia } from '@/lib/midia';
import { vitrineDoSlug } from '@/lib/rotas';
import { emLinhas, idiomasDaVitrine, imagemVitrine, type Peca, pecasDoTrabalho, somaRazoes, trabalhosDaVitrine } from '@/lib/vitrines';

/** Entrelinha maior que a do site: em título de várias linhas, Ç, Ã e Í encostam na linha vizinha. O chinês já tem a dele. */
const entrelinha = (lang: Idioma) => (lang === 'zh' ? '' : 'leading-[0.96]!');

const externo = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function metadadosVitrine(lang: Idioma, slug: string): Metadata {
  const vitrine = vitrineDoSlug(lang, slug);
  if (!vitrine) return {};
  const v = dadosVitrines[vitrine].textos[lang];
  return {
    ...metadadosPagina(
      lang,
      { pagina: 'vitrine', vitrine },
      {
        titulo: v.tituloSeo,
        descricao: v.descricao,
        imagem: { url: imagemVitrine(vitrine, lang), width: 1200, height: 630, alt: `Paulo Rabelo${textosDe(lang).doisPontos}${v.titulo}` },
      },
    ),
    // Link para mandar a quem contrata: não disputa a busca com /trabalhos e /servicos
    robots: { index: false, follow: true },
  };
}

/**
 * Um tipo de trabalho só, sem o menu nem o rodapé do site: a peça mais forte
 * na primeira tela, uma timeline com os quadros da página e os trabalhos em
 * sequência, tocando ali mesmo.
 */
export function PaginaVitrine({ lang, slug }: { lang: Idioma; slug: string }) {
  const vitrine = vitrineDoSlug(lang, slug);
  if (!vitrine) notFound();
  const tx = textosDe(lang);
  const v = dadosVitrines[vitrine].textos[lang];
  const { nome, contato } = perfilNo(lang);
  const whatsapp = linkWhatsapp(v.mensagemWhatsapp);
  const email = `${contato.email.href}?subject=${encodeURIComponent(v.titulo)}&body=${encodeURIComponent(v.mensagemWhatsapp)}`;

  const lista = trabalhosDaVitrine(vitrine).map((t) => trabalhoEm(t, lang));
  const [abre, ...sequencia] = lista;
  const pecasAbre = pecasDoTrabalho(abre);
  // Na primeira tela: a peça deitada sozinha, ou as duas primeiras em pé, lado a lado
  const noMonitor = pecasAbre.slice(0, deitada(pecasAbre[0]) ? 1 : 2);
  // Um destaque grande: o primeiro trabalho deitado depois da abertura
  const grande = sequencia.find((t) => deitada(pecasDoTrabalho(t)[0]));

  return (
    <>
      <header className="margem sticky top-0 z-50 flex h-[var(--cabecalho)] items-center justify-between gap-2 border-b border-linha/70 bg-preto/92">
        <p className="rotulo shrink-0 text-creme max-sm:tracking-normal">{nome}</p>
        <div className="flex items-center gap-2 sm:gap-6">
          <nav aria-label={tx.nav.idioma}>
            <ul className="flex items-center sm:gap-1">
              {idiomasDaVitrine(vitrine).map((i) => (
                <li key={i.lang}>
                  <a
                    href={i.href}
                    hrefLang={codigoHtml[i.lang]}
                    lang={codigoHtml[i.lang]}
                    aria-current={i.lang === lang ? 'true' : undefined}
                    aria-label={`${nomeIdioma[i.lang].nome} (${nomeIdioma[i.lang].pais})`}
                    data-idioma={i.lang}
                    className={`rotulo flex min-h-11 items-center gap-1.5 px-1 transition-colors sm:px-1.5 ${i.lang === lang ? 'text-creme' : 'text-cinza hover:text-creme'}`}
                  >
                    <Bandeira lang={i.lang} className={i.lang === lang ? 'outline outline-1 outline-offset-2 outline-creme/80' : ''} />
                    <span className="hidden sm:inline">{i.lang.toUpperCase()}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#contato"
            className="rotulo flex min-h-11 items-center text-creme underline decoration-rec decoration-2 underline-offset-4 hover:text-rec max-sm:tracking-normal"
          >
            {tx.nav.contato}
          </a>
        </div>
      </header>

      <main id="conteudo">
        <section aria-labelledby="vitrine-titulo" className="margem grade items-end gap-y-8 pt-8 lg:min-h-[calc(100svh-var(--cabecalho))] lg:grid-rows-[1fr_auto] lg:pt-8 lg:pb-6">
          <div className={`col-span-12 self-center ${noMonitor.length === 1 && deitada(noMonitor[0]) ? 'lg:col-span-4' : 'lg:col-span-5'}`}>
            <h1 id="vitrine-titulo" className={`titulo-display ${entrelinha(lang)} text-[clamp(52px,6.4vw,116px)]`}>
              {v.titulo}
            </h1>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed lg:text-xl">{v.subtitulo}</p>
            <a href={whatsapp} {...externo} className="botao botao-rec mt-7">
              {tx.servicos.whatsapp}
            </a>
          </div>
          <div id={abre.slug} className={`col-span-12 self-center lg:pl-6 ${noMonitor.length === 1 && deitada(noMonitor[0]) ? 'lg:col-span-8' : 'lg:col-span-7'}`}>
            <Fileira pecas={noMonitor} trabalho={abre} lang={lang} alturaMaxima="62svh" className="lg:ml-auto" prioridade />
          </div>
          <Timeline lista={lista} rotulo={tx.nav.trabalhos} />
        </section>

        <Corte trabalho={abre} pecas={pecasAbre.slice(noMonitor.length)} numero={1} lang={lang} />
        {sequencia.map((t, i) => (
          <Corte key={t.slug} id={t.slug} trabalho={t} pecas={pecasDoTrabalho(t)} numero={i + 2} grande={t === grande} lang={lang} />
        ))}

        <section aria-labelledby="provas" className="cartela margem py-16 lg:py-24">
          <h2 id="provas" className="rotulo secundario mb-8">
            {tx.cv.resumo}
          </h2>
          <ul className="grid gap-x-12 lg:grid-cols-2">
            {v.provas.map((p) => (
              <li key={p} className="border-t border-preto/20 py-6 text-[clamp(22px,2vw,32px)] leading-snug text-balance">
                {p}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contato" className="margem bg-black py-20 lg:py-28">
        <h2 className={`titulo-display ${entrelinha(lang)} max-w-[12ch] text-[clamp(56px,10vw,168px)]`}>{v.chamada}</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={whatsapp} {...externo} className="botao botao-rec">
            {tx.servicos.whatsapp}
          </a>
          <a href={email} className="botao text-creme">
            {tx.servicos.email}
          </a>
          <a href={contato.linkedin.href} {...externo} className="botao text-creme">
            LinkedIn
          </a>
          {/* O PDF, e não a página do CV: ela tem o menu do site inteiro */}
          <a href={pdfCv(lang)} {...externo} className="botao text-creme">
            {tx.nav.cv} · PDF
          </a>
        </div>
      </footer>
    </>
  );
}

function deitada(p: Peca): boolean {
  return p.razao > 1.2;
}

/** Os quadros da página em sequência, como clipes numa trilha. Cada um leva ao trabalho. */
function Timeline({ lista, rotulo }: { lista: Trabalho[]; rotulo: string }) {
  return (
    <nav aria-label={rotulo} className="relative col-span-12 pt-2">
      <ol className="flex h-14 gap-px bg-linha lg:h-20">
        {lista.map((t, i) => (
          <li key={t.slug} className="min-w-0 flex-1">
            <a href={`#${t.slug}`} aria-label={t.titulo} data-ativo={i === 0 ? '' : undefined} className="corte-reel relative block h-full overflow-hidden bg-carvao">
              {/* biome-ignore lint/performance/noImgElement: miniatura decorativa, o mesmo poster do player logo abaixo */}
              <img src={midia(t.midia).poster.avif} alt="" decoding="async" className="h-full w-full object-cover" />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden truncate bg-preto/85 px-2 py-1 text-[13px] text-creme lg:block">
                {t.titulo}
              </span>
            </a>
          </li>
        ))}
      </ol>
      {/* Agulha parada no primeiro clipe: é ele que está no monitor */}
      <span aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0 left-0 w-0.5 bg-rec" />
    </nav>
  );
}

interface PropsCorte {
  id?: string;
  trabalho: Trabalho;
  pecas: Peca[];
  numero: number;
  grande?: boolean;
  lang: Idioma;
}

/** Um trabalho da sequência. A disposição sai do formato das peças: nada fica cortado nem ampliado. */
function Corte({ id, trabalho, pecas, numero, grande = false, lang }: PropsCorte) {
  const direita = numero % 2 === 0;
  const principal = pecas[0];
  const emPe = principal && !deitada(principal);
  // Duas telas deitadas ficam lado a lado, na largura toda
  const par = pecas.length === 2 && pecas.every((p) => deitada(p) && !('video' in p));
  // Quatro Reels já pedem a largura toda; imagem pequena (logo, cardápio) não
  const cabeAoLado = somaRazoes(pecas) <= (principal && 'video' in principal ? 2.1 : 2.4);
  const aoLado = principal && !grande && !par && (!emPe || cabeAoLado);
  // Peça deitada: ela e os vídeos do mesmo trabalho (a versão de celular) juntos, imagens embaixo
  const naLinha = emPe || par ? pecas : pecas.filter((p, i) => i === 0 || 'video' in p);
  const embaixo = pecas.filter((p) => !naLinha.includes(p));
  const linhas = aoLado || !emPe ? [naLinha] : emLinhas(naLinha, 3.4);
  const colunas = !aoLado ? 'lg:col-span-12' : somaRazoes(naLinha) > 1.2 ? 'lg:col-span-8' : 'lg:col-span-5';

  return (
    <article
      id={id}
      aria-labelledby={`t-${trabalho.slug}`}
      data-trabalho={trabalho.slug}
      className="margem grade gap-y-8 border-t border-linha py-14 first-of-type:border-t-0 lg:py-20"
    >
      {principal && (
        <div className={`col-span-12 space-y-3 ${colunas} ${aoLado && direita ? 'lg:order-last' : ''} ${aoLado && colunas === 'lg:col-span-5' && direita ? 'lg:col-start-8' : ''}`}>
          {linhas.map((l) => (
            <Fileira key={chave(l[0])} pecas={l} trabalho={trabalho} lang={lang} alturaMaxima={grande ? undefined : '82svh'} className={direita && aoLado ? 'lg:ml-auto' : ''} />
          ))}
        </div>
      )}
      <Ficha
        trabalho={trabalho}
        numero={numero}
        lang={lang}
        largo={!aoLado}
        className={!aoLado ? 'lg:col-span-12' : colunas === 'lg:col-span-8' ? 'lg:col-span-4' : 'lg:col-span-6'}
      />
      {embaixo.length > 0 && (
        <div className="order-last col-span-12 space-y-3">
          {emLinhas(embaixo, 5).map((l) => (
            <Fileira key={chave(l[0])} pecas={l} trabalho={trabalho} lang={lang} />
          ))}
        </div>
      )}
    </article>
  );
}

function Ficha({ trabalho: t, numero, lang, largo, className }: { trabalho: Trabalho; numero: number; lang: Idioma; largo: boolean; className: string }) {
  const tx = textosDe(lang);
  const app = t.categorias.includes('apps');
  // Cliente e função já estão embaixo do título
  const creditos = t.creditos.filter((c) => c.valor !== t.cliente && c.valor !== t.funcao);
  return (
    <div className={`col-span-12 self-center ${largo ? 'grade gap-y-6' : 'space-y-6'} ${className}`}>
      <header className="col-span-12 lg:col-span-5">
        <p className="rotulo mb-3 text-cinza">
          <span className="text-creme">{String(numero).padStart(2, '0')}</span> · {t.categorias.map((c) => tx.categorias[c]).join(' · ')}
        </p>
        <h2 id={`t-${t.slug}`} className={`titulo-display ${entrelinha(lang)} text-[clamp(40px,4.6vw,76px)] text-balance`}>
          {t.titulo}
        </h2>
        <p className="mt-4 text-cinza">{[t.cliente, t.funcao].filter(Boolean).join(' · ')}</p>
      </header>
      <div className="col-span-12 max-w-[56ch] space-y-4 leading-relaxed lg:col-span-4">
        <p>{t.texto.contexto}</p>
        <p>{t.texto.oQueFiz}</p>
        {t.texto.resultado && <p className="text-xl font-semibold">{t.texto.resultado}</p>}
        {t.link && (
          <a href={t.link.href} {...externo} className="botao mt-2 text-creme">
            {app ? baixarApp[lang] : tx.trabalho.verSite} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      {creditos.length > 0 && (
        <dl className="col-span-12 space-y-3 text-[15px] lg:col-span-3">
          {creditos.map((c) => (
            <div key={c.rotulo} className="border-t border-linha pt-2">
              <dt className="rotulo text-cinza">{c.rotulo}</dt>
              <dd className="mt-0.5">{c.valor}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

const chave = (p: Peca) => ('video' in p ? p.video.poster.jpg : p.src);

interface PropsFileira {
  pecas: Peca[];
  trabalho: Trabalho;
  lang: Idioma;
  /** Altura máxima da linha no desktop */
  alturaMaxima?: string;
  className?: string;
  prioridade?: boolean;
}

/**
 * Peças na mesma altura, como quadros de uma tira. No celular, a deitada que
 * abre ocupa a largura toda e as outras correm de lado, com a próxima
 * aparecendo na borda.
 */
function Fileira({ pecas, trabalho, lang, alturaMaxima, className = '', prioridade = false }: PropsFileira) {
  const soma = somaRazoes(pecas);
  // Imagem pequena não é ampliada além do arquivo
  const alturas = pecas.map((p) => ('video' in p ? Number.POSITIVE_INFINITY : p.altura));
  const teto = [alturaMaxima && `calc(${alturaMaxima} * ${soma.toFixed(3)})`, Number.isFinite(Math.min(...alturas)) && `${Math.round(Math.min(...alturas) * soma)}px`].filter(
    Boolean,
  );
  const abreDeitada = deitada(pecas[0]) && 'video' in pecas[0];
  return (
    <div
      className={`flex items-start gap-3 max-lg:!max-w-none ${abreDeitada ? 'max-lg:flex-col' : 'max-lg:-mx-[var(--margem)] max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-[var(--margem)] max-lg:overflow-x-auto max-lg:px-[var(--margem)]'} ${className}`}
      style={{ maxWidth: teto.length > 0 ? `min(100%, ${teto.join(', ')})` : undefined }}
    >
      {pecas.map((p, i) => (
        <div
          key={chave(p)}
          style={{ '--r': p.razao.toFixed(4), '--c': larguraNoCelular(p, pecas.length === 1 || (abreDeitada && i === 0)), aspectRatio: p.razao } as React.CSSProperties}
          className="relative w-[var(--c)] shrink-0 snap-start lg:w-auto lg:min-w-0 lg:flex-[calc(var(--r)*10)_1_0%]"
        >
          <Quadro peca={p} trabalho={trabalho} lang={lang} prioridade={prioridade && i === 0} />
          {trabalho.feitoComIA && <SeloIA lang={lang} className="absolute top-3 left-3" />}
        </div>
      ))}
    </div>
  );
}

/** Imagens de uma tira ficam na mesma altura; vídeo em pé deixa ver o próximo; tela de celular não toma a tela inteira */
function larguraNoCelular(p: Peca, sozinha: boolean): string {
  if (sozinha) return p.razao < 0.5 ? '72vw' : '100%';
  return 'video' in p ? '68vw' : `${Math.min(84, Math.round(p.razao * 72))}vw`;
}

function Quadro({ peca, trabalho, lang, prioridade }: { peca: Peca; trabalho: Trabalho; lang: Idioma; prioridade: boolean }) {
  const tx = textosDe(lang);
  if ('video' in peca) return <Player midia={peca.video} titulo={trabalho.titulo} lang={lang} className="monitor w-full" previa prioridade={prioridade} />;
  const legenda = legendaEm(peca.label, lang);
  return (
    // Tela de app e arte têm texto miúdo: o clique abre a peça inteira em outra guia
    <a href={peca.fallback ?? peca.src} target="_blank" rel="noopener" className="monitor absolute inset-0 block bg-carvao">
      <Image
        src={fonteParaOtimizar(peca)}
        alt={legenda ? `${trabalho.titulo}${tx.doisPontos}${legenda}` : trabalho.titulo}
        fill
        sizes={`(min-width: 1024px) ${deitada(peca) ? '60vw' : '33vw'}, 100vw`}
        className="object-contain"
        loading={prioridade ? 'eager' : 'lazy'}
        fetchPriority={prioridade ? 'high' : 'auto'}
      />
    </a>
  );
}
