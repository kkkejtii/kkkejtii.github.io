// Strona /tresci/ jest komponentem klienckim ('use client'), a takie komponenty nie mogą
// eksportować metadanych — stąd osobny layout, tak samo jak w app/archive/layout.js.
// Tytuł jako obiekt, żeby szablon z app/layout.js dalej doklejał nazwisko.
import { SITE_NAME } from '../../lib/site';

export const metadata = {
  title: {
    default: 'Archiwum treści',
    template: `%s — ${SITE_NAME}`,
  },
  description:
    'Archiwum materiałów Katarzyny Kołodziej — rolki i materiały drukowane ' +
    'tworzone dla marek, m.in. Pracownie Optyczne.',
  alternates: { canonical: '/tresci' },
};

export default function TresciLayout({ children }) {
  return children;
}
