import type { Metadata, Viewport } from "next";
import { Inter, Nunito } from "next/font/google";
import { InstallPrompt } from "@/components/InstallPrompt";
import "./globals.css";

const nunito = Nunito({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-nunito",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ClikSet",
  description: "Réservez votre lavage auto en quelques secondes",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ClikSet",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0f1f3d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${nunito.variable} ${inter.variable}`}>
      <body className="bg-slate-100 font-sans">
        {/* Plain (non-positioned, non-contain) wrapper: it only caps/centers the page width.
            Fixed-position bars (nav, toasts, action bars) stay anchored to the real viewport —
            each centers itself independently with left-1/2 + max-w-[430px] + -translate-x-1/2,
            so they're always visible without relying on this wrapper as a containing block.
            No screen below fixes a px width: everything scales between 320px and 430px, then
            stays centered (this wrapper + bg-slate-100 on body) on tablet/desktop. */}
        <div className="relative mx-auto w-full max-w-[430px] bg-white">{children}</div>
        <InstallPrompt />
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js'); }); }`,
          }}
        />
      </body>
    </html>
  );
}
