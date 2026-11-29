import type { Metadata } from "next";
import { WalletProvider } from "@/components/WalletProvider";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const siteUrl = "https://feriacheck.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "FeriaCheck — señas verificables",
  description:
    "Señas y apartados con comprobante verificable para ferias de Santa Cruz de la Sierra",
  applicationName: "FeriaCheck",
  icons: {
    icon: [
      { url: "/brand/mark.svg", type: "image/svg+xml" },
      { url: "/brand/mark.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [{ url: "/brand/mark.png", sizes: "512x512", type: "image/png" }],
    shortcut: "/brand/mark.png",
  },
  openGraph: {
    type: "website",
    locale: "es_BO",
    url: siteUrl,
    siteName: "FeriaCheck",
    title: "FeriaCheck — señas verificables",
    description:
      "Señas y apartados con comprobante verificable para ferias de Santa Cruz de la Sierra",
    images: [
      {
        url: "/brand/mark.png",
        width: 512,
        height: 512,
        alt: "FeriaCheck",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "FeriaCheck — señas verificables",
    description:
      "Señas y apartados con comprobante verificable para ferias de Santa Cruz de la Sierra",
    images: ["/brand/mark.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Ryan Haskins: Anton (display condensado) + grotesk limpia (cuerpo) */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <WalletProvider>
          <AppShell>{children}</AppShell>
        </WalletProvider>
      </body>
    </html>
  );
}
