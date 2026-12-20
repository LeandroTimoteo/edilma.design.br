import type { Metadata } from 'next';
import './globals.css';
import './premium.css';

export const metadata: Metadata = {
  title: 'Edilma & Design | Presentes personalizados com carinho',
  description: 'Camisetas, canecas e presentes personalizados feitos com cuidado em João Pessoa. Sua ideia, do seu jeito.',
  keywords: ['presentes personalizados', 'camisetas personalizadas', 'canecas personalizadas', 'João Pessoa'],
  icons: { icon: '/edilma-mark.svg' },
  openGraph: {
    type: 'website',
    title: 'Edilma & Design | Presentes personalizados com carinho',
    description: 'Camisetas, canecas e presentes personalizados feitos com cuidado em João Pessoa. Sua ideia, do seu jeito.',
    siteName: 'Edilma & Design',
    images: [{ url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&h=630&q=85', width: 1200, height: 630, alt: 'Camisetas e presentes artesanais da Edilma & Design' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edilma & Design | Presentes personalizados com carinho',
    description: 'Camisetas, canecas e presentes personalizados feitos com cuidado em João Pessoa. Sua ideia, do seu jeito.',
    images: ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&h=630&q=85'],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
