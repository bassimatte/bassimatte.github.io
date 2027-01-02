import type { Vst3Product } from "./vst3-product-page";

const diramaLicense = "/officina/dirama-license-v1.1.txt";
const diramaChecksum = "/officina/Dirama-0.9.86-macOS-arm64.zip.sha256";
const emberfieldLicense = "/officina/emberfield-license.txt";
const plateauLicense = "https://www.gnu.org/licenses/gpl-3.0.html";
const plateauSource = "/officina/Plateau-1.3.0-source.zip";
const plateauChecksums = "/officina/Plateau-1.3.0-SHA256.txt";

export const dirama: Vst3Product = {
  slug: "dirama",
  name: "Dirama",
  bundle: "Dirama.vst3",
  version: "0.9.86",
  macos: 13,
  megabytes: 51,
  download: "/officina/Dirama-0.9.86-macOS-arm64.zip",
  license: diramaLicense,
  screenshot: { src: "/officina/dirama-radura-dark.png", light: "/officina/dirama-radura-light.png", width: 1600, height: 1160 },
  en: {
    title: "Dirama VST3 — Free Layered Sample Instrument for macOS",
    description: "Download Dirama, a free VST3 instrument for Apple silicon Macs. Layer up to four acoustic recordings with five sound engines and play them from a MIDI track.",
    subtitle: "Layered sample instrument for macOS",
    intro: "Dirama plays up to four recordings with one key. Try Radura. You’ll hear a kalimba, two wooden percussion sounds and a stream in the woods. You can change how each recording plays.",
    alt: "Dirama VST3 in the Graphite theme showing Radura’s four layers and the kalimba waveform",
    caption: "Radura’s four layers in the Graphite theme.",
    features: [
      ["Layer acoustic recordings", "Choose from 25 included recordings. Stack up to four on one MIDI instrument track and shape each layer independently."],
      ["Transform each layer", "Choose from five engines. Stretch a cello into a cloud of grains with Granular, or build rhythms from recordings with Generate."],
      ["Explore the Signature presets", "Radura opens by default. Search for Signature in Presets to find all five sounds, or choose Menu → Init to start with a dry upright piano."],
    ],
    setup: "Reopen your DAW and rescan VST3 plug-ins. In Ableton Live, enable VST3 system folders and drag Dirama onto a MIDI track.",
    playback: "Play a note to hear Radura. Use Menu → Appearance to switch themes. If you’re upgrading, move your old Dirama bundle outside the plug-in folders before rescanning to avoid duplicates.",
    licenseTitle: "License and credits",
    licenseText: "Free to use, including for professional creative work, under the Bassimat Software License v1.1. The ZIP includes recording credits and third-party notices.",
    resources: [
      { href: diramaLicense, label: "Bassimat Software License v1.1" },
      { href: diramaChecksum, label: "ZIP checksum (SHA-256)" },
    ],
  },
  it: {
    title: "Dirama VST3 — Strumento gratuito per campioni a livelli su macOS",
    description: "Scarica Dirama, uno strumento VST3 gratuito per Mac con Apple silicon. Sovrapponi fino a quattro registrazioni acustiche con cinque motori sonori e suonale da una traccia MIDI.",
    subtitle: "Strumento per campioni a livelli su macOS",
    intro: "Con Dirama puoi suonare fino a quattro registrazioni con un solo tasto. Prova Radura. Sentirai una kalimba, due percussioni di legno e un ruscello nel bosco. Puoi scegliere come riprodurre ogni registrazione.",
    alt: "Dirama VST3 in tema Graphite, con i quattro livelli di Radura e la forma d’onda della kalimba",
    caption: "I quattro livelli di Radura in tema Graphite.",
    features: [
      ["Sovrapponi registrazioni acustiche", "Scegli tra 25 registrazioni incluse. Sovrapponine fino a quattro su una traccia MIDI e modella ogni livello in modo indipendente."],
      ["Trasforma ogni livello", "Scegli tra cinque motori. Con Granular, trasforma un violoncello in una nuvola di grani. Con Generate, ricava ritmi dalle registrazioni."],
      ["Esplora i preset Signature", "Dirama si apre con Radura. Cerca Signature in Presets per trovare tutti e cinque i suoni, oppure scegli Menu → Init per partire da un pianoforte verticale senza effetti."],
    ],
    setup: "Riapri la DAW e ripeti la scansione dei plug-in VST3. In Ableton Live, attiva le cartelle di sistema VST3 e trascina Dirama su una traccia MIDI.",
    playback: "Suona una nota per ascoltare Radura. Cambia tema da Menu → Appearance. Se stai aggiornando Dirama, sposta la versione precedente fuori dalle cartelle dei plug-in prima della scansione per evitare duplicati.",
    licenseTitle: "Licenza e crediti",
    licenseText: "Uso gratuito anche per attività creative professionali, secondo la Bassimat Software License v1.1. Lo ZIP contiene i crediti delle registrazioni e le note sui componenti di terze parti.",
    resources: [
      { href: diramaLicense, label: "Bassimat Software License v1.1" },
      { href: diramaChecksum, label: "Checksum dello ZIP (SHA-256)" },
    ],
  },
};

export const emberfield: Vst3Product = {
  slug: "emberfield",
  name: "Emberfield",
  bundle: "Emberfield.vst3",
  version: "1.0.0",
  macos: 13,
  megabytes: 3.8,
  download: "/officina/Emberfield-1.0.0-macOS-arm64.zip",
  license: emberfieldLicense,
  screenshot: { src: "/officina/emberfield-vst3-dark.png", light: "/officina/emberfield-vst3-light.png", width: 2160, height: 1328 },
  en: {
    title: "Emberfield VST3 — Free Stereo Spectral Delay for macOS",
    description: "Download Emberfield, a free stereo spectral delay VST3 effect for Apple silicon Macs. Draw delay and feedback curves by frequency, watch the spectrogram, and freeze the tail.",
    subtitle: "Stereo spectral delay for macOS",
    intro: "Emberfield lets you set different delay times for high and low sounds. Play a chord and draw a curve so the high notes echo first. Press Freeze to keep the echoes going.",
    alt: "Emberfield VST3 in Dark showing the live spectrogram and a hand-drawn delay curve",
    caption: "Emberfield’s spectrogram and delay curve in Dark.",
    features: [
      ["Draw the timing of echoes", "Use Delay to set echo timing by frequency. Draw a curve to spread a single chord into a cascade of repeats."],
      ["Shape or hold the tail", "Paint on Feedback to control how long each frequency rings. Use Freeze to hold the tail and Clear to fade it out."],
      ["Start with a preset", "Try Copper Trails on piano or percussion. Explore 16 factory presets and 10 earlier sounds in the Originals collection."],
    ],
    setup: "Reopen your DAW, rescan VST3 plug-ins, and add Emberfield as an audio effect. In Ableton Live, enable VST3 system folders and look under Plug-Ins → VST3.",
    playback: "Load Copper Trails, then draw on Delay or Feedback while the track plays. Right-drag to erase a curve. Click the sun or moon to switch themes.",
    licenseTitle: "License and credits",
    licenseText: "Free to use, including for professional creative work, under the Bassimat Software License. The ZIP includes the license and third-party notices.",
    resources: [{ href: emberfieldLicense, label: "Bassimat Software License" }],
  },
  it: {
    title: "Emberfield VST3 — Delay spettrale stereo gratuito per macOS",
    description: "Scarica Emberfield, un delay spettrale stereo VST3 gratuito per Mac con Apple silicon. Disegna curve di ritardo e feedback per frequenza, segui lo spettrogramma e trattieni la coda.",
    subtitle: "Delay spettrale stereo per macOS",
    intro: "Con Emberfield puoi scegliere tempi di ritardo diversi per i suoni acuti e quelli bassi. Suona un accordo e disegna una curva per sentire prima l’eco delle note acute. Premi Freeze per far continuare gli echi.",
    alt: "Emberfield VST3 in tema scuro, con lo spettrogramma in tempo reale e una curva di ritardo disegnata a mano",
    caption: "Lo spettrogramma e la curva di ritardo di Emberfield in tema scuro.",
    features: [
      ["Disegna il tempo degli echi", "Usa Delay per impostare il ritardo per frequenza. Disegna una curva per trasformare un accordo in una cascata di ripetizioni."],
      ["Modella o trattieni la coda", "Disegna su Feedback per controllare quanto a lungo risuona ogni frequenza. Freeze trattiene la coda e Clear la sfuma."],
      ["Parti da un preset", "Prova Copper Trails sul pianoforte o sulle percussioni. Esplora 16 preset di fabbrica e 10 suoni precedenti nella raccolta Originals."],
    ],
    setup: "Riapri la DAW, ripeti la scansione dei plug-in VST3 e aggiungi Emberfield come effetto audio. In Ableton Live, attiva le cartelle di sistema VST3 e cercalo in Plug-In → VST3.",
    playback: "Carica Copper Trails, poi disegna su Delay o Feedback mentre la traccia suona. Trascina con il tasto destro per cancellare. Fai clic sul sole o sulla luna per cambiare tema.",
    licenseTitle: "Licenza e crediti",
    licenseText: "Uso gratuito anche per attività creative professionali, secondo la Bassimat Software License. Lo ZIP contiene la licenza e le note sui componenti di terze parti.",
    resources: [{ href: emberfieldLicense, label: "Bassimat Software License" }],
  },
};

export const plateau: Vst3Product = {
  slug: "plateau",
  name: "Plateau",
  bundle: "Plateau.vst3",
  version: "1.3.0",
  macos: 13,
  megabytes: 3.2,
  download: "/officina/Plateau-1.3.0-macOS-arm64.zip",
  license: plateauLicense,
  screenshot: { src: "/officina/plateau-vst3-dark.png", light: "/officina/plateau-vst3-light.png", width: 2176, height: 776 },
  en: {
    title: "Plateau VST3 — Free Stereo Plate Reverb for macOS",
    description: "Download Plateau, a free stereo plate reverb VST3 for Apple silicon Macs. Explore five reverb algorithms, 62 presets, shimmer, and a decay graph.",
    subtitle: "Stereo plate reverb for macOS",
    intro: "Plateau is a stereo plate reverb. Play a snare hit and watch the graph to see how long the lows and highs ring out. Try one of 62 presets or choose from five reverb algorithms.",
    alt: "Plateau VST3 in Graphite showing estimated decay times across the frequency range",
    caption: "The frequency decay graph in Plateau’s Graphite theme.",
    features: [
      ["Choose a plate character", "Explore five algorithms and 62 presets. Start with Classic / M4L and adjust Wet and Decay to fit the track."],
      ["See how the tail decays", "Use the graph to compare decay times by frequency. Choose Silk and open Tone to adjust bass and treble decay separately."],
      ["Extend the tail", "Add shimmer to introduce pitch-shifted reflections, or use Capture to hold the current reverb tail."],
    ],
    setup: "Reopen your DAW and rescan VST3 plug-ins. Add Plateau as an audio effect and load Classic / M4L. Keep one installed copy of Plateau.vst3.",
    playback: "Adjust Wet to blend in the reverb and Decay to set the length of the tail. Open Info for the in-app guide.",
    licenseTitle: "License and source",
    licenseText: "Free to use and distributed under GPL-3.0-or-later. The reverb tank is based on Plateau from ValleyRackFree by Valley Audio Soft and Dale Johnson. The matching source archive includes license notices.",
    resources: [
      { href: plateauSource, label: "Download source and licenses" },
      { href: plateauChecksums, label: "ZIP checksums (SHA-256)" },
      { href: plateauLicense, label: "GNU GPL v3" },
    ],
  },
  it: {
    title: "Plateau VST3 — Riverbero stereo a piastra gratuito per macOS",
    description: "Scarica Plateau, un riverbero stereo a piastra VST3 gratuito per Mac con Apple silicon. Include cinque algoritmi, 62 preset, shimmer e un grafico del decadimento.",
    subtitle: "Riverbero stereo a piastra per macOS",
    intro: "Plateau è un riverbero stereo a piastra. Suona un colpo di rullante e guarda sul grafico quanto durano i bassi e gli acuti. Puoi provare 62 preset e scegliere fra cinque algoritmi di riverbero.",
    alt: "Plateau VST3 in tema Graphite, con il grafico dei tempi di decadimento stimati per frequenza",
    caption: "Il grafico del decadimento per frequenza in tema Graphite.",
    features: [
      ["Scegli il carattere della piastra", "Esplora cinque algoritmi e 62 preset. Parti da Classic / M4L e regola Wet e Decay per adattare il riverbero alla traccia."],
      ["Osserva il decadimento della coda", "Usa il grafico per confrontare i tempi di decadimento per frequenza. Scegli Silk e apri Tone per regolare separatamente il decadimento di bassi e acuti."],
      ["Prolunga la coda", "Aggiungi lo shimmer per trasporre le riflessioni o usa Capture per trattenere la coda del riverbero."],
    ],
    setup: "Riapri la DAW e ripeti la scansione dei plug-in VST3. Aggiungi Plateau come effetto audio e carica Classic / M4L. Mantieni una sola copia installata di Plateau.vst3.",
    playback: "Regola Wet per dosare il riverbero e Decay per impostare la durata della coda. Apri Info per leggere la guida integrata.",
    licenseTitle: "Licenza e codice sorgente",
    licenseText: "Uso gratuito e distribuzione con licenza GPL-3.0-or-later. Il motore del riverbero deriva da Plateau di ValleyRackFree, di Valley Audio Soft e Dale Johnson. L’archivio del codice sorgente di questa versione include le licenze.",
    resources: [
      { href: plateauSource, label: "Scarica il codice sorgente e le licenze" },
      { href: plateauChecksums, label: "Checksum degli ZIP (SHA-256)" },
      { href: plateauLicense, label: "GNU GPL v3" },
    ],
  },
};
