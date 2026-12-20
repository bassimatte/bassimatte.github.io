export function OfficinaSection({ italian = false }: { italian?: boolean }) {
  return (
    <section className="officina-section" id="officina" aria-labelledby="officina-title">
      <div className="section-heading officina-heading">
        <p className="section-number">02 — MAX FOR LIVE</p>
        <h2 id="officina-title">Officina</h2>
        <p>{italian ? "Dispositivi Max for Live per creare e trasformare il suono in Ableton Live." : "Max for Live devices for making and transforming sound in Ableton Live."}</p>
      </div>
      <article className="officina-card" aria-labelledby="asteroidi-title">
        <img className="officina-screenshot" src="/officina/asteroidi.png" width={989} height={231} loading="lazy" decoding="async" alt={italian ? "Asteroidi in Ableton Live con quattro pareti e gravità attiva" : "Asteroidi in Ableton Live with four-wall mode and gravity enabled"} />
        <div className="officina-card-body">
          <div>
            <p className="project-kicker">{italian ? "Effetto MIDI" : "MIDI Effect"}</p>
            <h3 id="asteroidi-title">Asteroidi</h3>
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
        <img className="officina-screenshot" src="/officina/genesi.png" width={850} height={230} loading="lazy" decoding="async" alt={italian ? "Scheda Grid di Genesi in Ableton Live" : "Genesi’s Grid tab in Ableton Live"} />
        <div className="officina-card-body">
          <div>
            <p className="project-kicker">{italian ? "Effetto MIDI" : "MIDI Effect"}</p>
            <h3 id="genesi-title">Genesi</h3>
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
      <article className="officina-card" id="anello" aria-labelledby="anello-title">
        <div className="officina-card-body">
          <div>
            <p className="project-kicker">{italian ? "Strumento" : "Instrument"}</p>
            <h3 id="anello-title">Anello</h3>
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
  );
}
