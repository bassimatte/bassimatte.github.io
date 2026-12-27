export function OfficinaSection({ italian = false }: { italian?: boolean }) {
  return (
    <section className="officina-section" id="officina" aria-labelledby="officina-title">
      <div className="section-heading officina-heading">
        <p className="section-number">02 — AUDIO &amp; MIDI</p>
        <h2 id="officina-title">Officina</h2>
        <nav className="officina-formats" aria-label={italian ? "Formati di Officina" : "Officina formats"}>
          <a href="#max-for-live">Max for Live <span aria-hidden="true">↓</span></a>
          <a href="#vst3">VST3 <span aria-hidden="true">↓</span></a>
        </nav>
      </div>
      <section className="officina-format" id="max-for-live" aria-labelledby="max-for-live-title">
        <h3 id="max-for-live-title">Max for Live</h3>
        <article className="officina-card" aria-labelledby="asteroidi-title">
          <img className="officina-screenshot" src="/officina/asteroidi-2.png" width={2976} height={501} loading="lazy" decoding="async" alt={italian ? "Asteroidi 2.0, scheda Play con il preset Tidal Choir" : "Asteroidi 2.0 Play tab with the Tidal Choir preset"} />
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto MIDI" : "MIDI Effect"}</p>
              <h4 id="asteroidi-title">Asteroidi 2.0</h4>
              <p className="officina-description">{italian ? "Trasforma i rimbalzi delle particelle in melodie e accordi. Parti da uno degli 86 preset, sposta i pianeti per deviare le traiettorie e cattura fino a 16 battute in una clip MIDI." : "Turn bouncing particles into melodies and chords. Start with one of 86 presets, move the planets to bend the paths and capture up to 16 bars as a MIDI clip."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9</p>
              <div className="officina-actions">
                <a className="button button-primary" href="https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Asteroidi-2.0-bsl-1.1.zip">{italian ? "Scarica .zip" : "Download .zip"} <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l/blob/main/docs/asteroidi-tutorial.md">{italian ? "Leggi la guida (EN)" : "Read the tutorial"} <span aria-hidden="true">↗</span></a>
                <a href="https://github.com/bassimatte/officina-m4l/blob/main/LICENSE-BASSIMAT.md">{italian ? "Licenza" : "License"}</a>
              </div>
            </div>
          </div>
        </article>
        <article className="officina-card" id="genesi" aria-labelledby="genesi-title">
          <img className="officina-screenshot" src="/officina/genesi.svg?rev=vector1" width={1700} height={460} loading="lazy" decoding="async" alt={italian ? "Scheda Grid di Genesi in Ableton Live" : "Genesi’s Grid tab in Ableton Live"} />
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto MIDI" : "MIDI Effect"}</p>
              <h4 id="genesi-title">Genesi</h4>
              <p className="officina-description">{italian ? "Disegna un motivo su una griglia che evolve e trasforma le celle in note MIDI. Imposta velocità e movimento per ciascuna delle quattro voci e scegli una scala per la melodia. Le nuove istanze partono con la regola Brian’s Brain." : "Draw a pattern on an evolving grid and turn its cells into MIDI notes. Give four independent voices their own rates and movement, and shape the melody with a scale. New instances start with the Brian’s Brain rule."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max for Live</p>
              <div className="officina-actions">
                <a className="button button-primary" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Genesi-bsl-1.1.zip">{italian ? "Scarica ZIP" : "Download ZIP"} <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l/blob/main/docs/genesi-tutorial.md">{italian ? "Leggi la guida (EN)" : "Read the tutorial"} <span aria-hidden="true">↗</span></a>
                <a href="https://github.com/bassimatte/officina-m4l/blob/main/LICENSE-BASSIMAT.md">{italian ? "Licenza" : "License"}</a>
              </div>
            </div>
          </div>
        </article>
        <article className="officina-card" id="anello" aria-labelledby="anello-title">
          <img className="officina-screenshot" src="/officina/anello.png" width={1422} height={454} loading="lazy" decoding="async" alt={italian ? "Anello in Ableton Live con spettro e forma d’onda in modalità Drone" : "Anello in Ableton Live showing the spectrum and waveform in Drone mode"} />
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Strumento" : "Instrument"}</p>
              <h4 id="anello-title">Anello</h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Oscillatore stereo Shepard–Risset per glissandi che sembrano salire o scendere all’infinito. Suonalo via MIDI o usalo come drone continuo. Include sei preset." : "A stereo Shepard–Risset oscillator for tones that seem to rise or fall forever. Play it from MIDI or let it run as a drone. Includes six presets."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9</p>
              <div className="officina-actions">
                <a className="button button-primary" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Anello-for-Max-for-Live.zip">{italian ? "Scarica ZIP" : "Download ZIP"} <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l/tree/main/Anello">{italian ? "Guida e sorgente" : "Guide and source"} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </article>
        <div className="officina-actions">
          <a className="button button-secondary officina-note" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Asteroidi-classic-bsl-1.1.zip">{italian ? "Scarica" : "Download"} Asteroidi Classic (ZIP) <span aria-hidden="true">↓</span></a>
          <a className="button button-secondary officina-note" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Emberfield-bsl-1.1.zip">{italian ? "Scarica" : "Download"} Emberfield M4L (ZIP) <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <section className="officina-format" id="vst3" aria-labelledby="vst3-title">
        <h3 id="vst3-title">VST3</h3>
        <article className="officina-card" id="dirama-vst3" aria-labelledby="dirama-vst3-title">
          <a className="officina-preview" href="/officina/dirama-vst3-dark.png">
            <img className="officina-screenshot" src="/officina/dirama-vst3-dark.png" width={1600} height={1160} loading="lazy" decoding="async" alt={italian ? "Dirama in tema Graphite con quattro campioni sovrapposti e il violoncello nel motore Granular" : "Dirama in Graphite with four layered samples and a cello in the Granular engine"} />
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Strumento · VST3" : "Instrument · VST3"}</p>
              <h4 id="dirama-vst3-title">Dirama</h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Sovrapponi fino a quattro registrazioni e scegli un motore diverso per ciascuna. Trasforma un violoncello in una nuvola di grani o lascia che Generate crei un ritmo con i suoni di oggetti e strumenti. Include cinque motori e 25 registrazioni acustiche." : "Layer up to four recordings and choose a different engine for each. Turn a cello into a cloud of grains, or let Generate build a rhythm from everyday objects and instruments. Includes five engines and 25 acoustic recordings."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 13+ · Apple silicon · Host VST3" : "macOS 13+ · Apple silicon · VST3 host"}</p>
              <div className="officina-actions">
                <a className="button button-primary" href="/officina/Dirama-0.9.85-macOS-arm64.zip" download>{italian ? "Scarica VST3" : "Download VST3"} <span aria-hidden="true">↓</span></a>
                <details className="officina-guide">
                  <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"} <span aria-hidden="true"></span></summary>
                  <div>
                    <p>{italian ? "Chiudi il programma audio ed estrai lo ZIP. Nel Finder premi ⇧⌘G e apri" : "Quit your host and unzip the download. In Finder press ⇧⌘G and open"} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {italian ? "Crea la cartella se manca e copia al suo interno Dirama.vst3." : "Create the folder if needed and copy Dirama.vst3 into it."}</p>
                    <p>{italian ? "Riapri il programma e ripeti la scansione dei plug-in VST3. In Ableton Live trascina Dirama su una traccia MIDI, scegli un preset e suona una nota. Per cambiare tema apri Menu → Appearance." : "Reopen your host and rescan VST3 plug-ins. In Ableton Live, drag Dirama onto a MIDI track, choose a preset and play a note. Switch themes under Menu → Appearance."}</p>
                    <p>{italian ? "Uso gratuito anche per attività creative professionali." : "Free to use, including for professional creative work."}</p>
                    <p><a href="/officina/dirama-vst3-light.png">{italian ? "Vedi tema chiaro" : "View Light theme"} ↗</a> · <a href="/officina/dirama-license.txt">{italian ? "Licenza" : "License"} ↗</a></p>
                  </div>
                </details>
              </div>
              <p className="officina-note">0.9.85 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
            </div>
          </div>
        </article>
        <article className="officina-card" id="emberfield-vst3" aria-labelledby="emberfield-vst3-title">
          <a className="officina-preview" href="/officina/emberfield-vst3-dark.png">
            <img className="officina-screenshot" src="/officina/emberfield-vst3-dark.png" width={2160} height={1328} loading="lazy" decoding="async" alt={italian ? "Emberfield VST3 in modalità scura con spettrogramma e curva di ritardo" : "Emberfield VST3 in Dark with a live spectrogram and a hand-drawn delay curve"} />
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto audio · VST3" : "Audio Effect · VST3"}</p>
              <h4 id="emberfield-vst3-title">Emberfield</h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Disegna una curva di ritardo per far risuonare gli acuti di un accordo prima delle note basse. Regola il feedback per frequenza, segui le ripetizioni nello spettrogramma e premi Freeze per trattenere la coda. Include 16 preset e 10 suoni della raccolta Originals." : "Draw a curve to make the high notes of a chord echo before the bass. Shape feedback by frequency, watch the repeats in the spectrogram and press Freeze to hold the tail. Includes 16 presets and 10 more in Originals."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 13+ · Apple silicon · Host VST3" : "macOS 13+ · Apple silicon · VST3 host"}</p>
              <div className="officina-actions">
                <a className="button button-primary" href="/officina/Emberfield-1.0.0-macOS-arm64.zip" download>{italian ? "Scarica VST3" : "Download VST3"} <span aria-hidden="true">↓</span></a>
                <details className="officina-guide">
                  <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"} <span aria-hidden="true"></span></summary>
                  <div>
                    <p>{italian ? "Chiudi il programma audio ed estrai il file ZIP. Nel Finder scegli Vai → Vai alla cartella e apri" : "Quit your host and unzip the download. In Finder, choose Go → Go to Folder and open"} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {italian ? "Copia qui Emberfield.vst3, riavvia il programma audio e ripeti la scansione dei plug-in VST3." : "Copy Emberfield.vst3 there, then reopen your host and rescan VST3 plug-ins."}</p>
                    <p>{italian ? "Carica Copper Trails su una traccia di pianoforte. Disegna su Delay o Feedback e trascina con il tasto destro per cancellare. Fai clic sul sole o sulla luna per cambiare tema." : "Load Copper Trails on a piano track. Draw on Delay or Feedback, then right-drag to erase. Click the sun or moon to switch themes."}</p>
                    <p>{italian ? "Uso gratuito anche per attività creative professionali." : "Free to use, including for professional creative work."}</p>
                    <p><a href="/officina/emberfield-vst3-light.png">{italian ? "Vedi tema chiaro" : "View Light theme"} ↗</a> · <a href="/officina/emberfield-license.txt">{italian ? "Licenza" : "License"} ↗</a></p>
                  </div>
                </details>
              </div>
              <p className="officina-note">1.0.0 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
            </div>
          </div>
        </article>
        <article className="officina-card" id="plateau" aria-labelledby="plateau-vst3-title">
          <a className="officina-preview" href="/officina/plateau-vst3-dark.png">
            <img className="officina-screenshot" src="/officina/plateau-vst3-dark.png" width={2176} height={776} loading="lazy" decoding="async" alt={italian ? "Plateau VST3 in tema Graphite con il grafico dei tempi di decadimento per frequenza" : "Plateau VST3 in Graphite showing estimated decay times by frequency"} />
          </a>
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto audio · VST3" : "Audio Effect · VST3"}</p>
              <h4 id="plateau-vst3-title">Plateau</h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Un riverbero stereo a piastra con cinque algoritmi e 62 preset. Il grafico mostra quanto a lungo risuonano i bassi e gli acuti. Aggiungi lo shimmer o usa Capture per trattenere la coda. Basato su Plateau di Valley Audio." : "Shape a stereo plate reverb with five algorithms and 62 presets. Use the decay graph to see how long the bass and treble ring. Add shimmer or hold the tail with Capture. Based on Valley Audio’s Plateau."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">{italian ? "macOS 13+ · Apple silicon · Host VST3" : "macOS 13+ · Apple silicon · VST3 host"}</p>
              <div className="officina-actions">
                <a className="button button-primary" href="/officina/Plateau-1.3.0-macOS-arm64.zip" download>{italian ? "Scarica VST3" : "Download VST3"} <span aria-hidden="true">↓</span></a>
                <details className="officina-guide">
                  <summary className="button button-secondary">{italian ? "Installazione e controlli" : "Install & controls"} <span aria-hidden="true"></span></summary>
                  <div>
                    <p>{italian ? "Chiudi il programma audio ed estrai il file ZIP. Nel Finder scegli Vai → Vai alla cartella e apri" : "Quit your host and unzip the download. In Finder, choose Go → Go to Folder and open"} <code>~/Library/Audio/Plug-Ins/VST3/</code>. {italian ? "Copia qui Plateau.vst3, riavvia il programma audio e ripeti la scansione dei plug-in VST3." : "Copy Plateau.vst3 there, then reopen your host and rescan VST3 plug-ins."}</p>
                    <p>{italian ? "Inizia con Classic / M4L su una traccia audio. Regola il livello del riverbero con Wet e la durata della coda con Decay. Scegli Silk e apri Tone per regolare separatamente il decadimento dei bassi e degli acuti." : "Start with Classic / M4L on an audio track. Set Wet for the reverb level and Decay for the tail length. Choose Silk and open Tone to adjust bass and treble decay separately."}</p>
                    <p>{italian ? "Uso gratuito anche per attività creative professionali." : "Free to use, including for professional creative work."}</p>
                    <p><a href="/officina/plateau-vst3-light.png">{italian ? "Vedi tema chiaro" : "View Light theme"} ↗</a></p>
                  </div>
                </details>
              </div>
              <p className="officina-note">1.3.0 · ZIP · {italian ? "Firma ad hoc. macOS potrebbe bloccare il plug-in perché non è autenticato da Apple." : "Ad-hoc signed. macOS may block this unnotarized plug-in."}</p>
              <p className="officina-note"><a href="/officina/Plateau-1.3.0-source.zip" download>{italian ? "Codice sorgente e licenze" : "Source and licenses"} ↓</a> · <a href="/officina/Plateau-1.3.0-SHA256.txt">SHA-256</a></p>
            </div>
          </div>
        </article>
      </section>
    </section>
  );
}
