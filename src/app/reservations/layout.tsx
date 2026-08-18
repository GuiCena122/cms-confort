import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Réserver une prestation",
  description:
    "Réservez votre ménage en 3 étapes : choisissez votre service, renseignez les détails et confirmez. CMS Confort — Paris & Île-de-France.",
};

export default function ReservationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
