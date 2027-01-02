import type { Metadata } from "next";
import { AliseoPage } from "../../aliseo-components";

export const metadata: Metadata = {
  title: "Aliseo — Gestione dei campioni del Digitakt II su iPad",
  description: "Con Aliseo puoi modificare e trasferire campioni, registrare il Digitakt II via USB e salvare i progetti sull’iPad.",
  keywords: ["ALISEO", "Digitakt II", "gestione campioni iPad", "backup progetti Digitakt", "registrazione Digitakt", "trasferimento campioni"],
  alternates: { canonical: "/it/aliseo/", languages: { en: "/aliseo/", it: "/it/aliseo/", "x-default": "/aliseo/" } },
  openGraph: { type: "website", url: "/it/aliseo/", title: "Aliseo — Gestione dei campioni del Digitakt II su iPad", description: "Con Aliseo puoi modificare e trasferire campioni, registrare il Digitakt II via USB e salvare i progetti sull’iPad.", images: ["/og.png"] },
};

export default function Page() { return <AliseoPage italian />; }
