import type { Metadata } from "next";
import "./globals.css";

const title = "Ignacio Gomez | Desarrollador Full Stack";
const description =
  "Portfolio de Ignacio Gomez, desarrollador web Full Stack especializado en Next.js, TypeScript y aplicaciones web modernas.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Ignacio Gomez",
    "Desarrollador Full Stack",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Ignacio Gomez", url: "https://github.com/Nachorojo2015" }],
  creator: "Ignacio Gomez",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-neutral-950">{children}</body>
    </html>
  );
}
