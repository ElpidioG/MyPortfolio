import type { Metadata } from 'next';
import '../styles/tokens.css';
import '../styles/components.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://elpidiomarquez.com'),
  title: 'Elpidio Márquez · Software Engineer',
  description: 'Software engineer, B.S. 2026 (GPA 3.90), with nearly 3 years of production experience at a bank: full-stack, APIs, databases and UX. Based in Miami, open to entry-level roles and internships; growing specialization in AI and computational biology.',
  openGraph: {
    title: 'Elpidio Márquez · Software Engineer',
    description: 'Recent software engineering graduate with production banking experience, full-stack case studies and a growing specialization in AI and computational biology, told through four characters.',
    url: 'https://elpidiomarquez.com',
    siteName: 'Elpidio Márquez',
    type: 'website',
  },
  twitter: { card: 'summary', title: 'Elpidio Márquez · Software Engineer' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=DotGothic16&display=swap"
          rel="stylesheet"
        />
      </head>
      <body data-bg="gradient">{children}</body>
    </html>
  );
}
