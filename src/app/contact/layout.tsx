import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contactez-nous",
  description:
    "Une question, une demande de devis ? Contactez CMS Confort par téléphone, WhatsApp, email ou via notre formulaire. 7j/7 de 8h à 20h.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
