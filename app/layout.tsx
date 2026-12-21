import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IdeiaTasks | Ideia Saúde Ocupacional",
  description: "Gestão de tarefas e comunicação com clientes da Ideia Saúde Ocupacional.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
