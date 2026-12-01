import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ProveedorInstalacionStock } from "@/componentes/instalacion/ProveedorInstalacionStock";
import { RegistrarNotificaciones } from "@/componentes/notificaciones/RegistrarNotificaciones";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gestión de Stock",
    template: "%s | Gestión de Stock",
  },
  description: "Sistema interno de gestión de stock, productos y pedidos",
  icons: { apple: "/iconos/stock-192.png" },
};

export const viewport: Viewport = { themeColor: "#18181b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RegistrarNotificaciones />
        <ProveedorInstalacionStock>{children}</ProveedorInstalacionStock>
      </body>
    </html>
  );
}
