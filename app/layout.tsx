import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/layout/SiteShell';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ASTÄVIK Performance Lab | Bicicletas & Taller de Alto Rendimiento',
  description:
    'Plataforma oficial ASTÄVIK Performance Lab en Bogotá, Colombia. Bicicletas de carbono de alto módulo, equipamiento de telemetría, indumentaria técnica y taller de precisión.',
  keywords: [
    'ASTÄVIK',
    'Astāvik',
    'Bicicleta de Ruta',
    'Carbon Pro',
    'Shimano Di2',
    'Biomecánica Ciclismo Bogotá',
    'Ciclismo de Élite Colombia',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`dark ${inter.variable} ${montserrat.variable}`}>
      <body className="bg-void-black text-[#E5E2E1] font-sans antialiased min-h-screen flex flex-col selection:bg-brand-orange selection:text-void-black">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
