import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Métadonnées du site BelgoConnect
export const metadata = {
  title: "BelgoConnect",
  description: "Plateforme pour connecter les étudiants belges et belges à l’étranger.",
};

// Layout principal avec barre de navigation
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-50 dark:bg-black`}>
        {/* Barre de navigation */}
        <nav className="w-full bg-blue-900 text-white py-4 px-8 flex justify-between items-center shadow">
          <div className="font-bold text-xl">BelgoConnect</div>
          <ul className="flex gap-6 text-base">
            {/* Navigation avec next/link pour éviter les erreurs 404 et optimiser le routing */}
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/conseils">Conseils</Link></li>
            <li><Link href="/etudiants">Étudiants</Link></li>
            <li><Link href="/discussions">Discussions</Link></li>
          </ul>
        </nav>
        {/* Contenu principal */}
        {children}
      </body>
    </html>
  );
}
