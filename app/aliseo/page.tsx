import type { Metadata } from "next";
import { AliseoPage } from "../aliseo-components";

export const metadata: Metadata = {
  title: "Aliseo — Digitakt II sample manager for iPad",
  description: "Edit and transfer samples, record your Digitakt II over USB and back up projects with Aliseo on iPad.",
  keywords: ["ALISEO", "Digitakt II", "iPad sample manager", "Digitakt project backup", "Digitakt recording", "sample transfer"],
  alternates: { canonical: "/aliseo/", languages: { en: "/aliseo/", it: "/it/aliseo/", "x-default": "/aliseo/" } },
  openGraph: { type: "website", url: "/aliseo/", title: "Aliseo — Digitakt II sample manager for iPad", description: "Edit and transfer samples, record your Digitakt II over USB and back up projects with Aliseo on iPad.", images: ["/og.png"] },
};

export default function Page() { return <AliseoPage />; }
