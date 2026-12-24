import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { SeloIA } from '@/components/SeloIA';
import type { Idioma } from '@/data/idiomas';
import type { Trabalho } from '@/data/trabalhos';
import { t } from '@/lib/i18n';
import { ehVideo, enquadramento, midia, posterParaOtimizar } from '@/lib/midia';
import { caminho } from '@/lib/rotas';

/** Card simples de trabalho (páginas de serviço): poster, título e função. Recebe o trabalho já no idioma. O poster liga com a página do trabalho na troca de página (trabalho-<slug>). */
export function CardTrabalho({ trabalho, lang }: { trabalho: Trabalho; lang: Idioma }) {
  const m = midia(trabalho.midia);
  return (
    <Link href={caminho(lang, { pagina: 'trabalhos', trabalho: trabalho.slug })} className="group flex flex-col gap-3">
      <span className="relative block aspect-[4/3] overflow-hidden bg-carvao">
        {/* Mesmo nome do índice: o poster voa até o topo da página do trabalho */}
        <ViewTransition name={`trabalho-${trabalho.slug}`} share="trabalho" default="none">
          <Image
            src={posterParaOtimizar(m)}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover ${enquadramento(m)} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
          />
        </ViewTransition>
        {trabalho.feitoComIA && <SeloIA lang={lang} className="absolute top-2 left-2" />}
        {ehVideo(m) && <span className="rotulo absolute right-2 bottom-2 bg-preto/80 px-2 py-1">{t(lang).assistir}</span>}
      </span>
      <span className="titulo-display text-[clamp(26px,2.6vw,40px)] group-hover:text-rec">{trabalho.titulo}</span>
      <span className="text-cinza">{[trabalho.cliente, trabalho.funcao].filter(Boolean).join(' · ')}</span>
    </Link>
  );
}
