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
          <img className="officina-screenshot" src="/officina/asteroidi.png?rev=70cbe08" width={989} height={231} loading="lazy" decoding="async" alt={italian ? "Asteroidi in Ableton Live con quattro pareti e gravità attiva" : "Asteroidi in Ableton Live with four-wall mode and gravity enabled"} />
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto MIDI" : "MIDI Effect"}</p>
              <h4 id="asteroidi-title">Asteroidi</h4>
              <p className="officina-description">{italian ? "Trasforma i rimbalzi delle particelle in melodie. Sposta i pianeti per deviare le traiettorie, scegli una scala e cattura una frase come clip MIDI." : "Turn bouncing particles into melodies. Move the planets to bend their paths, shape the notes with a scale, and capture a phrase as MIDI."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9</p>
              <div className="officina-actions">
                <a className="button button-primary" href="https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Asteroidi.amxd">{italian ? "Scarica .amxd" : "Download .amxd"} <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l">{italian ? "Vedi su GitHub" : "View on GitHub"} <span aria-hidden="true">↗</span></a>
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
                <a className="button button-primary" href="https://raw.githubusercontent.com/bassimatte/officina-m4l/main/Genesi.amxd">{italian ? "Scarica .amxd" : "Download .amxd"} <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l/blob/main/docs/genesi-tutorial.md">{italian ? "Leggi la guida (EN)" : "Read the tutorial"} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </article>
        <article className="officina-card" id="plateau" aria-labelledby="plateau-title">
          <img className="officina-screenshot" src="/officina/plateau.png" width={1936} height={390} loading="lazy" decoding="async" alt={italian ? "Dispositivo Plateau in Ableton Live con i controlli del riverbero" : "Plateau Max for Live device in Ableton Live, showing the reverb controls"} />
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto audio" : "Audio Effect"}</p>
              <h4 id="plateau-title">Plateau</h4>
              <p className="officina-description">{italian ? "Modella un riverbero stereo ampio con dimensione, diffusione, decadimento e tono. Aggiungi movimento con la modulazione, accorda le risonanze o mantieni la coda con Hold. Basato sull’algoritmo Plateau di Valley Audio." : "Shape a spacious stereo reverb with size, diffusion, decay and tone. Add movement with modulation, tune the resonances, or hold the tail. Based on Valley Audio’s Plateau algorithm."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9 · macOS Apple Silicon</p>
              <div className="officina-actions">
                <a className="button button-primary" href="https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Plateau-for-Max-for-Live.zip">{italian ? "Scarica il pacchetto " : "Download package "}<span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l/blob/main/docs/plateau-guide.md">{italian ? "Installazione e controlli (EN) " : "Install & controls "}<span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </article>
        <article className="officina-card" id="emberfield" aria-labelledby="emberfield-title">
          <img className="officina-screenshot" src="/officina/emberfield.png?panel=2" width={2728} height={684} loading="lazy" decoding="async" alt={italian ? "Mappa termica delle frequenze e controlli del delay spettrale stereo di Emberfield" : "Emberfield’s frequency heat map and stereo spectral delay controls"} />
          <div className="officina-card-body">
            <div>
              <p className="project-kicker">{italian ? "Effetto audio" : "Audio Effect"}</p>
              <h4 id="emberfield-title">Emberfield</h4>
              <p className="officina-byline">by bassimat</p>
              <p className="officina-description">{italian ? "Osserva le ripetizioni stereo propagarsi tra le frequenze. Modella la coda con Diffusion e Tilt, oppure premi Freeze per trattenere il suono mentre continua a evolversi. Include otto preset per Live." : "Watch stereo repeats spread across frequencies. Shape the tail with Diffusion and Tilt, or press Freeze to hold the sound as it keeps moving. Includes eight Live presets."}</p>
            </div>
            <div className="officina-downloads">
              <p className="officina-requirements">Ableton Live 12 · Max 9 · macOS</p>
              <div className="officina-actions">
                <a className="button button-primary" href="https://github.com/bassimatte/officina-m4l/raw/refs/heads/main/Emberfield-for-Max-for-Live.zip">{italian ? "Scarica dispositivo e preset" : "Download device + presets"} <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="https://github.com/bassimatte/officina-m4l/blob/main/docs/emberfield-guide.md">{italian ? "Installazione e controlli (EN)" : "Install & controls"} <span aria-hidden="true">↗</span></a>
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
      </section>
      <section className="officina-format" id="vst3" aria-labelledby="vst3-title">
        <h3 id="vst3-title">VST3</h3>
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
      </section>
    </section>
  );
}
