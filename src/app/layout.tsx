import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Chelo Detail | Detailing, PPF y Polarizados",
  description:
    "Especialistas en PPF, tratamientos cerámicos, polarizados y detailing profesional en Carhué y la zona.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}