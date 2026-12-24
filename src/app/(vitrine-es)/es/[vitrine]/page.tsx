// Rota fina: o conteúdo está em src/components/paginas (o mesmo em todos os idiomas).
import { metadadosVitrine, PaginaVitrine } from '@/components/paginas/PaginaVitrine';
import type { Idioma } from '@/data/idiomas';
import { slugsVitrines } from '@/lib/vitrines';

const LANG = 'es' satisfies Idioma;

export const dynamicParams = false;

export function generateStaticParams() {
  return slugsVitrines(LANG).map((vitrine) => ({ vitrine }));
}

export async function generateMetadata({ params }: PageProps<'/es/[vitrine]'>) {
  return metadadosVitrine(LANG, (await params).vitrine);
}

export default async function Page({ params }: PageProps<'/es/[vitrine]'>) {
  return <PaginaVitrine lang={LANG} slug={(await params).vitrine} />;
}
