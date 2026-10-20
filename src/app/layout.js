import { Geist, Geist_Mono } from "next/font/google";
import { PerfilProvider } from "../context/PerfilContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Programmer's Quest",
  description: "Plataforma educacional gamificada com temática de RPG para aprender programação.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PerfilProvider>{children}</PerfilProvider>
      </body>
    </html>
  );
}
