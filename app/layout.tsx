import type { Metadata } from 'next';
import '../styles/tokens.css';
import '../styles/components.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://elpidiomarquez.com'),
  title: 'Elpidio Márquez · Software Engineering Graduate',
  description: 'Software Engineering graduate (B.S. April 2026, GPA 3.90) with full-stack projects in React, C# / ASP.NET Core, Node.js, SQL Server and MySQL. Based in Miami, open to entry-level software engineering roles and internships.',
  openGraph: {
    title: 'Elpidio Márquez · Software Engineering Graduate',
    description: 'Software Engineering graduate (GPA 3.90) with full-stack projects and a capstone system design, told through four characters. Open to entry-level roles and internships.',
    url: 'https://elpidiomarquez.com',
    siteName: 'Elpidio Márquez',
    type: 'website',
  },
  twitter: { card: 'summary', title: 'Elpidio Márquez · Software Engineering Graduate' },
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
