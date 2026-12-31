import { Vst3ProductPage, vst3Metadata, type Vst3Product } from "./vst3-product-page";

const repository = "https://github.com/bassimatte/mantice-vst3";
const version = "1.5.0";
const release = `${repository}/releases/tag/v${version}`;
const sourceRevision = "bfcfc6dccc66c58cd87e0506d2879c3b9f30e38a";
const releaseSource = `${repository}/tree/${sourceRevision}`;
const releaseFiles = `${repository}/blob/${sourceRevision}`;
const license = `${releaseFiles}/LICENSE`;

const english: Vst3Product["en"] = {
  title: "MANTICE VST3 — Free Ambient Drone Synth for macOS",
  description: "Download MANTICE VST3, a free ambient drone synthesizer by Matteo Bassi for Apple silicon Macs. Layer FM, subtractive, granular, and wavetable synthesis in your DAW.",
  alt: "MANTICE VST3 playing the Harmonic Lantern preset, with ribbons moving across the Aurora visualizer",
  subtitle: "Ambient drone synthesizer for macOS",
  intro: "Build slowly evolving drones in your DAW. Blend independent layers of FM, subtractive, granular, and wavetable synthesis, then shape how the sound changes over time.",
  caption: "Harmonic Lantern playing in MANTICE with the Aurora visualizer.",
  features: [
    ["Layer different engines", "Combine four synthesis types. In a granular layer, search Freesound, preview CC0 recordings and import a sound without a personal API key."],
    ["Make the sound evolve", "Draw automation curves or use Morphing Journeys to move between patches. Watch each layer respond in the Aurora visualizer."],
    ["Keep your sounds", "Start with a factory preset and save your own patches to My Presets. Reopen them across DAW projects on the same Mac, or use YAML to import and export them."],
  ],
  setup: "Reopen your DAW and rescan VST3 plug-ins. Add MANTICE to an instrument track and choose a preset.",
  playback: "In MIDI mode, a note starts the drone. Transport follows your DAW’s playback, and Free Run plays while the DAW processes the track.",
  licenseTitle: "License and source",
  licenseText: "Free to use, including for professional creative work. Source available under the Bassimat Software License v1.1.",
  resources: [
    { href: license, label: "Bassimat Software License v1.1" },
    { href: releaseSource, label: "Source for this release" },
    { href: release, label: "ZIP checksum and third-party credits" },
  ],
  release: { href: release, label: "Release notes" },
  guide: { href: `${releaseFiles}/vst3/README.md`, label: "VST3 user guide (English)" },
  related: { href: "/mantice/", label: "Play MANTICE in your browser" },
};

const italianCopy: Vst3Product["it"] = {
  title: "MANTICE VST3 — Sintetizzatore gratuito per droni ambient su macOS",
  description: "Scarica MANTICE VST3, il sintetizzatore gratuito di Matteo Bassi per droni ambient su Mac con Apple silicon. Combina sintesi FM, sottrattiva, granulare e wavetable nella tua DAW.",
  alt: "MANTICE VST3 riproduce il preset Harmonic Lantern e i nastri scorrono nel visualizzatore Aurora",
  subtitle: "Sintetizzatore per droni ambient su macOS",
  intro: "Crea droni in lenta evoluzione nella tua DAW. Combina livelli indipendenti di sintesi FM, sottrattiva, granulare e wavetable e modella il suono nel tempo.",
  caption: "Il preset Harmonic Lantern in riproduzione con il visualizzatore Aurora.",
  features: [
    ["Combina più motori", "Combina quattro tipi di sintesi. Da un livello granulare puoi cercare, ascoltare e importare registrazioni CC0 da Freesound senza una chiave API personale."],
    ["Fai evolvere il suono", "Disegna curve di automazione o usa Morphing Journeys per passare da una patch all’altra. Segui ogni livello nel visualizzatore Aurora."],
    ["Salva i tuoi suoni", "Parti da un preset di fabbrica e salva le tue patch in My Presets. Ritrovale nei progetti della tua DAW sullo stesso Mac o usa YAML per importarle ed esportarle."],
  ],
  setup: "Riapri la DAW e ripeti la scansione dei plug-in VST3. Aggiungi MANTICE a una traccia strumento e scegli un preset.",
  playback: "In modalità MIDI, una nota avvia il drone. Transport segue la riproduzione della DAW e Free Run suona mentre la DAW elabora la traccia.",
  licenseTitle: "Licenza e codice sorgente",
  licenseText: "Uso gratuito anche per attività creative professionali. Codice sorgente disponibile con la Bassimat Software License v1.1.",
  resources: [
    { href: license, label: "Bassimat Software License v1.1" },
    { href: releaseSource, label: "Codice sorgente di questa versione" },
    { href: release, label: "Checksum dello ZIP e crediti di terze parti" },
  ],
  release: { href: release, label: "Note di rilascio" },
  guide: { href: `${releaseFiles}/vst3/README.md`, label: "Guida al VST3 (in inglese)" },
  related: { href: "/mantice/", label: "Suona MANTICE nel browser" },
};

export const mantice: Vst3Product = {
  slug: "mantice",
  name: "MANTICE",
  bundle: "MANTICE.vst3",
  version,
  macos: 14,
  megabytes: 142,
  download: `${repository}/releases/download/v${version}/MANTICE-VST3-${version}-macOS-arm64.zip`,
  license,
  screenshot: { src: "/officina/mantice-vst3.png?rev=playing", width: 2400, height: 1440 },
  en: english,
  it: italianCopy,
};

export function manticeVst3Metadata(italian = false) {
  return vst3Metadata(mantice, italian);
}

export function ManticeVst3Page({ italian = false }: { italian?: boolean }) {
  return <Vst3ProductPage product={mantice} italian={italian} />;
}
