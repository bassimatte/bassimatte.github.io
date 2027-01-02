import { HomeIcon } from "./home-instruments";

export function OfficinaSection({ italian = false }: { italian?: boolean }) {
  const catalog = italian ? "/it/officina/" : "/officina/";
  const guideLabel = italian ? "Guida (EN)" : "Guide";

  return (
    <section className="officina-section" id="officina" aria-labelledby="officina-title">
      <div className="chapter">
        <span>02 /</span>
        <h2 id="officina-title">VST3 &amp; Max for Live</h2>
        <nav className="officina-formats" aria-label={italian ? "Formati disponibili" : "Available formats"}>
          <a href="#vst3">{italian ? "Plug-in VST3" : "VST3 Plug-ins"} <HomeIcon icon="down" /></a>
          <a href="#max-for-live">{italian ? "Dispositivi Max for Live" : "Max for Live Devices"} <HomeIcon icon="down" /></a>
          <a href={catalog}>{italian ? "Esplora il catalogo VST3" : "Browse VST3 catalog"} <HomeIcon icon="out" /></a>
        </nav>
      </div>
      <section className="officina-format" id="vst3" aria-labelledby="vst3-title">
        <h3 id="vst3-title">{italian ? "Plug-in VST3" : "VST3 Plug-ins"}</h3>
        <article className="officina-card device" id="mantice-vst3" aria-labelledby="mantice-vst3-title">
          <a className="zoom" href="/officina/mantice-vst3.png?rev=playing" aria-label={italian ? "Ingrandisci MANTICE" : "Enlarge MANTICE"}>
            <img className="officina-screenshot" src="/officina/mantice-vst3.png?rev=playing" width={2400} height={1440} loading="lazy" decoding="async" alt={italian ? "MANTICE VST3 riproduce il preset Harmonic Lantern con il visualizzatore Aurora attivo" : "MANTICE VST3 playing the Harmonic Lantern preset with the Aurora visualizer active"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Strumento" : "Instrument"}</p>
              <h4 id="mantice-vst3-title"><a href={`${catalog}mantice-vst3/`}>MANTICE<HomeIcon icon="out" /></a></h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Tieni premuta una nota e ascolta come cambia il drone. Sovrapponi più tipi di sintesi, dalla FM alla sottrattiva, dalla granulare alla wavetable, per creare trame sonore in lenta evoluzione. Dal livello granulare puoi cercare suoni CC0 su Freesound. Salva la patch in My Presets per ritrovarla negli altri progetti." : "Hold a note and listen to the drone change. You can layer FM, subtractive, granular and wavetable synthesis to create slowly evolving textures. Search Freesound for CC0 sounds right from the granular layer, then save your patch in My Presets to use it in other projects."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 14+ · Apple silicon · Host VST3" : "macOS 14+ · Apple silicon · VST3 host"}</p>
              <div className="actions">
                <a className="button button-primary" href="https://github.com/bassimatte/mantice-vst3/releases/download/v1.5.0/MANTICE-VST3-1.5.0-macOS-arm64.zip">{italian ? "Scarica VST3" : "Download VST3"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/mantice-vst3/">{guideLabel}</a>
                <a href={`${catalog}mantice-vst3/`}>{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
              <p className="officina-note">1.5.0 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
              <p className="officina-note"><a href="https://github.com/bassimatte/mantice-vst3/releases/tag/v1.5.0">{italian ? "Note di rilascio, licenze e SHA-256" : "Release notes, licenses, and SHA-256"} ↗</a></p>
            </div>
            <details className="install">
              <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"}</summary>
              <div>
                <p>{italian ? "Chiudi la DAW, estrai lo ZIP e copia MANTICE.vst3 in" : "Quit your DAW, unzip the download, and copy MANTICE.vst3 to"} <code>~/Library/Audio/Plug-Ins/VST3/</code>.</p>
                <p>{italian ? "Riapri la DAW, ripeti la scansione dei plug-in VST3 e aggiungi MANTICE a una traccia MIDI. Scegli un preset e usa la modalità MIDI per suonarlo con una nota oppure Transport per avviarlo con la riproduzione della DAW." : "Reopen your DAW, rescan VST3 plug-ins, and add MANTICE to a MIDI track. Choose a preset and use MIDI mode to play it with a note, or Transport mode to start it with your DAW’s playback."}</p>
              </div>
            </details>
          </div>
        </article>
        <article className="officina-card device" id="dirama-vst3" aria-labelledby="dirama-vst3-title">
          <a className="zoom" href="/officina/dirama-radura-dark.png" aria-label={italian ? "Ingrandisci Dirama" : "Enlarge Dirama"}>
            <img className="officina-screenshot" src="/officina/dirama-radura-dark.png" width={1600} height={1160} loading="lazy" decoding="async" alt={italian ? "Dirama in tema Graphite con i quattro livelli di Radura e la forma d’onda della kalimba" : "Dirama in Graphite showing Radura’s four layers and the kalimba waveform"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Strumento" : "Instrument"}</p>
              <h4 id="dirama-vst3-title"><a href={`${catalog}dirama-vst3/`}>Dirama<HomeIcon icon="out" /></a></h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Prova Radura, uno dei cinque nuovi preset Signature. Sentirai una kalimba, due percussioni di legno e un ruscello nel bosco. Dirama offre 25 registrazioni acustiche. Puoi sovrapporne fino a quattro e scegliere per ciascuna uno dei cinque motori di riproduzione." : "Try Radura, one of five new Signature presets. You’ll hear a kalimba, two wooden percussion sounds and a stream in the woods. Dirama comes with 25 acoustic recordings. You can layer up to four at a time and choose one of five playback engines for each."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 13+ · Apple silicon · Host VST3" : "macOS 13+ · Apple silicon · VST3 host"}</p>
              <div className="actions">
                <a className="button button-primary" href="/officina/Dirama-0.9.86-macOS-arm64.zip" download>{italian ? "Scarica VST3" : "Download VST3"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/dirama-vst3/">{guideLabel}</a>
                <a href={`${catalog}dirama-vst3/`}>{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
              <p className="officina-note">0.9.86 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
            </div>
            <details className="install">
              <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"}</summary>
              <div>
                <p>{italian ? "Chiudi il programma audio ed estrai lo ZIP. Nel Finder premi ⇧⌘G e apri" : "Quit your host and unzip the download. In Finder press ⇧⌘G and open"} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {italian ? "Crea la cartella se manca. Se hai già Dirama, sostituisci il plug-in nella cartella in cui è installato. Altrimenti copia Dirama.vst3 in questa cartella." : "Create the folder if needed. If you already have Dirama, replace the existing plug-in where it is installed. Otherwise, copy Dirama.vst3 into this folder."}</p>
                <p>{italian ? "Riapri il programma e ripeti la scansione dei plug-in VST3. In Ableton Live trascina Dirama su una traccia MIDI e suona una nota per ascoltare Radura. Cerca Signature in Presets per provare tutti e cinque i nuovi suoni. Per cambiare tema apri Menu → Appearance." : "Reopen your host and rescan VST3 plug-ins. In Ableton Live, drag Dirama onto a MIDI track and play a note to hear Radura. Search for Signature in Presets to try all five new sounds. Switch themes under Menu → Appearance."}</p>
                <p>{italian ? "Uso gratuito anche per attività creative professionali." : "Free to use, including for professional creative work."}</p>
                <p><a href="/officina/dirama-radura-light.png">{italian ? "Vedi tema chiaro" : "View Light theme"} ↗</a> · <a href="/officina/dirama-license-v1.1.txt">{italian ? "Licenza" : "License"} ↗</a></p>
              </div>
            </details>
          </div>
        </article>
        <article className="officina-card device" id="emberfield-vst3" aria-labelledby="emberfield-vst3-title">
          <a className="zoom" href="/officina/emberfield-vst3-dark.png" aria-label={italian ? "Ingrandisci Emberfield" : "Enlarge Emberfield"}>
            <img className="officina-screenshot" src="/officina/emberfield-vst3-dark.png" width={2160} height={1328} loading="lazy" decoding="async" alt={italian ? "Emberfield VST3 in modalità scura con spettrogramma e curva di ritardo" : "Emberfield VST3 in Dark with a live spectrogram and a hand-drawn delay curve"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto audio" : "Audio effect"}</p>
              <h4 id="emberfield-vst3-title"><a href={`${catalog}emberfield-vst3/`}>Emberfield<HomeIcon icon="out" /></a></h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Disegna una curva per far arrivare l’eco delle note acute di un accordo prima di quella dei bassi. Regola il feedback per decidere quali frequenze continuano a ripetersi. Puoi seguire gli echi sullo spettrogramma e premere Freeze per prolungare la coda. Trovi 16 preset e altri 10 nella raccolta Originals." : "Draw a curve to make the high notes of a chord echo before the bass. Adjust the feedback to choose which frequencies keep repeating. You can follow the echoes on the spectrogram and press Freeze to hold the tail. There are 16 presets, plus another 10 in Originals."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 13+ · Apple silicon · Host VST3" : "macOS 13+ · Apple silicon · VST3 host"}</p>
              <div className="actions">
                <a className="button button-primary" href="/officina/Emberfield-1.0.0-macOS-arm64.zip" download>{italian ? "Scarica VST3" : "Download VST3"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/emberfield-vst3/">{guideLabel}</a>
                <a href={`${catalog}emberfield-vst3/`}>{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
              <p className="officina-note">1.0.0 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
            </div>
            <details className="install">
              <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"}</summary>
              <div>
                <p>{italian ? "Chiudi il programma audio ed estrai il file ZIP. Nel Finder scegli Vai → Vai alla cartella e apri" : "Quit your host and unzip the download. In Finder, choose Go → Go to Folder and open"} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {italian ? "Copia qui Emberfield.vst3, riavvia il programma audio e ripeti la scansione dei plug-in VST3." : "Copy Emberfield.vst3 there, then reopen your host and rescan VST3 plug-ins."}</p>
                <p>{italian ? "Carica Copper Trails su una traccia di pianoforte. Disegna su Delay o Feedback e trascina con il tasto destro per cancellare. Fai clic sul sole o sulla luna per cambiare tema." : "Load Copper Trails on a piano track. Draw on Delay or Feedback, then right-drag to erase. Click the sun or moon to switch themes."}</p>
                <p>{italian ? "Uso gratuito anche per attività creative professionali." : "Free to use, including for professional creative work."}</p>
                <p><a href="/officina/emberfield-vst3-light.png">{italian ? "Vedi tema chiaro" : "View Light theme"} ↗</a> · <a href="/officina/emberfield-license.txt">{italian ? "Licenza" : "License"} ↗</a></p>
              </div>
            </details>
          </div>
        </article>
        <article className="officina-card device" id="plateau" aria-labelledby="plateau-vst3-title">
          <a className="zoom" href="/officina/plateau-vst3-dark.png" aria-label={italian ? "Ingrandisci Plateau" : "Enlarge Plateau"}>
            <img className="officina-screenshot" src="/officina/plateau-vst3-dark.png" width={2176} height={776} loading="lazy" decoding="async" alt={italian ? "Plateau VST3 in tema Graphite con il grafico dei tempi di decadimento per frequenza" : "Plateau VST3 in Graphite showing estimated decay times by frequency"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto audio" : "Audio effect"}</p>
              <h4 id="plateau-vst3-title"><a href={`${catalog}plateau-vst3/`}>Plateau<HomeIcon icon="out" /></a></h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Plateau è un riverbero stereo a piastra basato su Plateau di Valley Audio. Puoi scegliere fra cinque algoritmi e 62 preset. Il grafico mostra quanto a lungo risuonano i bassi e gli acuti. Puoi aggiungere lo shimmer o usare Capture per prolungare la coda del riverbero." : "Plateau is a stereo plate reverb based on Valley Audio’s Plateau. Choose from five algorithms and 62 presets. The graph shows how long the lows and highs ring out. You can add shimmer or use Capture to hold the reverb tail."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 13+ · Apple silicon · Host VST3" : "macOS 13+ · Apple silicon · VST3 host"}</p>
              <div className="actions">
                <a className="button button-primary" href="/officina/Plateau-1.3.0-macOS-arm64.zip" download>{italian ? "Scarica VST3" : "Download VST3"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/plateau-vst3/">{guideLabel}</a>
                <a href={`${catalog}plateau-vst3/`}>{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
              <p className="officina-note">1.3.0 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
              <p className="officina-note"><a href="/officina/Plateau-1.3.0-source.zip" download>{italian ? "Codice sorgente e licenze" : "Source and licenses"} ↓</a> · <a href="/officina/Plateau-1.3.0-SHA256.txt">SHA-256</a></p>
            </div>
            <details className="install">
              <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"}</summary>
              <div>
                <p>{italian ? "Chiudi il programma audio ed estrai il file ZIP. Nel Finder scegli Vai → Vai alla cartella e apri" : "Quit your host and unzip the download. In Finder, choose Go → Go to Folder and open"} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {italian ? "Copia qui Plateau.vst3, riavvia il programma audio e ripeti la scansione dei plug-in VST3." : "Copy Plateau.vst3 there, then reopen your host and rescan VST3 plug-ins."}</p>
                <p>{italian ? "Inizia con Classic / M4L su una traccia audio. Regola il livello del riverbero con Wet e la durata della coda con Decay. Scegli Silk e apri Tone per regolare separatamente il decadimento dei bassi e degli acuti." : "Start with Classic / M4L on an audio track. Set Wet for the reverb level and Decay for the tail length. Choose Silk and open Tone to adjust bass and treble decay separately."}</p>
                <p>{italian ? "Uso gratuito anche per attività creative professionali." : "Free to use, including for professional creative work."}</p>
                <p><a href="/officina/plateau-vst3-light.png">{italian ? "Vedi tema chiaro" : "View Light theme"} ↗</a></p>
              </div>
            </details>
          </div>
        </article>
      </section>
      <section className="officina-format" id="max-for-live" aria-labelledby="max-for-live-title">
        <h3 id="max-for-live-title">{italian ? "Dispositivi Max for Live" : "Max for Live Devices"}</h3>
        <article className="officina-card device" aria-labelledby="asteroidi-title">
          <a className="zoom" href="/officina/asteroidi-2.png" aria-label={italian ? "Ingrandisci Asteroidi 2.0" : "Enlarge Asteroidi 2.0"}>
            <img className="officina-screenshot" src="/officina/asteroidi-2.png" width={2976} height={501} loading="lazy" decoding="async" alt={italian ? "Asteroidi 2.0, scheda Play con il preset Tidal Choir" : "Asteroidi 2.0 Play tab with the Tidal Choir preset"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Generatore MIDI" : "MIDI generator"}</p>
              <h4 id="asteroidi-title"><a href="/officina/asteroidi/" hrefLang="en">Asteroidi 2.0<HomeIcon icon="out" /></a></h4>
              <p className="officina-description">{italian ? "In Asteroidi i rimbalzi delle particelle diventano melodie e accordi. Scegli uno degli 86 preset e sposta un pianeta. Le traiettorie cambiano e con loro cambia il ritmo. Puoi salvare fino a 16 battute in una clip MIDI." : "In Asteroidi, bouncing particles play melodies and chords. Pick one of the 86 presets and move a planet. Listen to how the rhythm changes as the particles take different paths. You can capture up to 16 bars in a MIDI clip."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9</p>
              <div className="actions">
                <a className="button button-primary" href="https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Asteroidi-2.0-bsl-1.1.zip">{italian ? "Scarica .zip" : "Download .zip"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/asteroidi/">{guideLabel}</a>
                <a href="/officina/asteroidi/" hrefLang="en">{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
            </div>
          </div>
        </article>
        <article className="officina-card device" id="genesi" aria-labelledby="genesi-title">
          <a className="zoom" href="/officina/genesi.svg?rev=vector1" aria-label={italian ? "Ingrandisci Genesi" : "Enlarge Genesi"}>
            <img className="officina-screenshot" src="/officina/genesi.svg?rev=vector1" width={1700} height={460} loading="lazy" decoding="async" alt={italian ? "Scheda Grid di Genesi in Ableton Live" : "Genesi’s Grid tab in Ableton Live"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Generatore MIDI" : "MIDI generator"}</p>
              <h4 id="genesi-title"><a href="/officina/genesi/" hrefLang="en">Genesi<HomeIcon icon="out" /></a></h4>
              <p className="officina-description">{italian ? "Disegna una figura sulla griglia e scegli una scala. Mentre la figura cambia, quattro voci leggono le celle e le trasformano in note MIDI. Per ogni voce puoi scegliere la velocità e il percorso. All’avvio Genesi usa la regola Brian’s Brain." : "Draw a pattern on the grid and choose a scale. As the pattern changes, four voices read the cells and play MIDI notes. You decide how fast each voice moves and which path it takes. Genesi starts with a rule called Brian’s Brain."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max for Live</p>
              <div className="actions">
                <a className="button button-primary" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Genesi-bsl-1.1.zip">{italian ? "Scarica ZIP" : "Download ZIP"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/genesi/">{guideLabel}</a>
                <a href="/officina/genesi/" hrefLang="en">{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
            </div>
          </div>
        </article>
        <article className="officina-card device" id="anello" aria-labelledby="anello-title">
          <a className="zoom" href="/officina/anello.png" aria-label={italian ? "Ingrandisci Anello" : "Enlarge Anello"}>
            <img className="officina-screenshot" src="/officina/anello.png" width={1422} height={454} loading="lazy" decoding="async" alt={italian ? "Anello in Ableton Live con spettro e forma d’onda in modalità Drone" : "Anello in Ableton Live showing the spectrum and waveform in Drone mode"} />
            <span><HomeIcon icon="zoom" /></span>
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Strumento" : "Instrument"}</p>
              <h4 id="anello-title"><a href="/officina/anello/" hrefLang="en">Anello<HomeIcon icon="out" /></a></h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Tieni premuta una nota e sentirai un suono che sembra salire o scendere all’infinito. Anello crea quest’illusione con un oscillatore stereo Shepard–Risset. Puoi suonarlo via MIDI o lasciarlo suonare come un drone. Hai a disposizione sei preset." : "Hold a note and you’ll hear a tone that seems to rise or fall forever. Anello uses a stereo Shepard–Risset oscillator to create that illusion. You can play it via MIDI or let it run as a drone. It comes with six presets."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9</p>
              <div className="actions">
                <a className="button button-primary" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Anello-for-Max-for-Live.zip">{italian ? "Scarica ZIP" : "Download ZIP"} <HomeIcon icon="download" /></a>
                <a className="button button-secondary" href="/guides/anello/">{guideLabel}</a>
                <a href="/officina/anello/" hrefLang="en">{italian ? "Dettagli" : "Details"} <HomeIcon icon="right" /></a>
              </div>
            </div>
          </div>
        </article>
      </section>
      <dialog className="screenshot-viewer" aria-label={italian ? "Interfaccia" : "Interface preview"}>
        <button type="button" aria-label={italian ? "Chiudi" : "Close"}>×</button>
        <img alt="" />
      </dialog>
    </section>
  );
}
