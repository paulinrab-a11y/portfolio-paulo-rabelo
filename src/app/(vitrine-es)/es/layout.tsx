import { Documento } from '@/components/Documento';
import type { Idioma } from '@/data/idiomas';
import { metadadosBase, viewport as viewportBase } from '@/lib/metadados';

const LANG = 'es' satisfies Idioma;

export const metadata = metadadosBase(LANG);
export const viewport = viewportBase;

/** Layout raiz das vitrines no idioma: o mesmo documento do site, sem o menu e o rodapé */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Documento lang={LANG} moldura={false}>
      {children}
    </Documento>
  );
}
