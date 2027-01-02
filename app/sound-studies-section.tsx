// Shared bilingual Sound Studies section; keep in sync with GitHub Pages HTML.
export function SoundStudiesSection({ italian = false }: { italian?: boolean }) {
  return italian ? (
    <section className="sound-studies-section" id="sound-studies" aria-labelledby="sound-studies-title">
  <div className="section-heading">
    <p className="section-number">03 — STUDI SUL SUONO</p>
    <h3 id="sound-studies-title">Esperimenti d’ascolto.</h3>
    <p>Qui raccolgo alcuni brani che ho fatto con questi strumenti. Per ognuno racconto in poche righe cosa ho provato a fare.</p>
  </div>
  <div className="sound-studies-grid">
    <article className="sound-study-card sound-study-campana" id="study-campana">
      <div className="sound-study-art" aria-hidden="true"><svg viewBox="0 0 480 210" fill="none" aria-hidden="true"><g transform="translate(145 105)" stroke="#d9a62e"><ellipse rx="115" ry="43" opacity=".23"/><ellipse rx="91" ry="34" opacity=".4"/><ellipse rx="66" ry="25" opacity=".62"/><ellipse rx="42" ry="16" opacity=".94"/><path d="M-115 0Q-96 54 0 58Q96 54 115 0" opacity=".85"/><circle r="4" fill="#d9a62e"/></g><g stroke="#ff885a" strokeWidth="1.5"><rect x="310" y="46" width="13" height="122" rx="6" opacity=".8"/><rect x="336" y="38" width="12" height="110" rx="6"/><rect x="362" y="43" width="11" height="93" rx="5"/><rect x="388" y="55" width="10" height="79" rx="5"/><rect x="414" y="49" width="11" height="92" rx="5" opacity=".75"/></g></svg><span>RISONANZA / DECADIMENTO</span></div>
      <div className="sound-study-body">
        <p className="sound-study-meta">CAMPANA / MAGGIO 2026</p>
        <h3>Una campana, due atmosfere.</h3>
        <p className="sound-study-description">Ho fatto entrambi i brani con Campana. In Tempio si sente una pulsazione lenta mentre il suono si spegne. In Festa i rintocchi si susseguono molto più in fretta.</p>
        <div className="sound-study-list" aria-label="Ascolti">
          <div className="sound-study-listen">
            <div><strong>Tempio</strong><small>Bowl · G Dorian · 35 BPM</small><small>05:10</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/855297/" target="_blank" rel="noreferrer" aria-label="Ascolta Tempio su Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
          <div className="sound-study-listen">
            <div><strong>Festa</strong><small>Tubular · C Major · 90 BPM</small><small>05:05</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/855553/" target="_blank" rel="noreferrer" aria-label="Ascolta Festa su Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="sound-study-tools"><span>Strumenti</span><a href="#campana">Campana</a></div>
      </div>
    </article>
    <article className="sound-study-card sound-study-glorb" id="study-glorb">
      <div className="sound-study-art" aria-hidden="true"><svg viewBox="0 0 480 210" fill="none" aria-hidden="true"><g stroke="#ff6633"><path d="M18 146C75 94 116 173 181 134S285 107 344 138 408 164 462 128" opacity=".8"/><path d="M18 163C75 111 116 190 181 151S285 124 344 155 408 181 462 145" opacity=".5"/><path d="M18 179C75 127 116 206 181 167S285 140 344 171 408 197 462 161" opacity=".3"/></g><g stroke="#00c8f0" strokeOpacity=".8" strokeWidth="1.5"><path d="M42 100l7-21 7 36 7-14m35-25 4-36 4 57 4-21m42 45 4-34 7 48 7-90 6 55 6-14m38-18 5-28 4 53 5-29m37-41 4 48 7-74 5 41m31 67 5-30 4 57 7-42m41-40 7-42 6 63 7-22m27 28 6-21 5 35 6-14"/></g><g fill="#00c8f0"><circle cx="102" cy="40" r="3"/><circle cx="170" cy="47" r="3"/><circle cx="369" cy="32" r="3"/></g></svg><span>IMPULSI IRREGOLARI / DRONE CONTINUO</span></div>
      <div className="sound-study-body">
        <p className="sound-study-meta">GLORB + MANTICE / LUGLIO 2026</p>
        <h3>Un drone e qualche glitch</h3>
        <p className="sound-study-description">Sono partito da un drone di Mantice e ho aggiunto riverbero e chorus. Poi ho allungato alcuni suoni di Glorb e li ho sovrapposti al drone.</p>
        <div className="sound-study-list" aria-label="Ascolti">
          <div className="sound-study-listen">
            <div><strong>Organic Bouncing Glitches</strong><small>06:13</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/861250/" target="_blank" rel="noreferrer" aria-label="Ascolta Organic Bouncing Glitches su Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="sound-study-tools"><span>Strumenti</span><a href="#glorb">Glorb</a><a href="#mantice">Mantice</a></div>
      </div>
    </article>
    <article className="sound-study-card sound-study-filigrana" id="study-filigrana">
      <div className="sound-study-art" aria-hidden="true"><svg viewBox="0 0 480 210" fill="none" aria-hidden="true"><g stroke="#a9c2ac" strokeWidth="1.2"><path d="M42 125C27 31 204 0 282 44S431 155 292 187 100 147 133 71 333 5 424 132" opacity=".65"/><path d="M66 73C177 0 359 149 405 82S198 12 152 165 344 208 427 106" opacity=".48"/><path d="M21 155C74 214 180 158 240 59S419 59 450 153" opacity=".36"/></g><circle cx="132" cy="71" r="5" fill="#ff885a"/><circle cx="286" cy="45" r="5" fill="#70c5dc"/><circle cx="240" cy="59" r="5" fill="#c39adc"/></svg><span>INCHIOSTRO / TRATTO / TRE VOCI</span></div>
      <div className="sound-study-body">
        <p className="sound-study-meta">FILIGRANA / OTTOBRE 2026</p>
        <h3>La geometria di una melodia.</h3>
        <p className="sound-study-question">Che voce avrebbe un disegno se potessimo ascoltarne le linee?</p>
        <p className="sound-study-description">Per Voices from Your Soul ho scelto un suono per ciascuna delle tre voci. Prova a seguire il flauto quando incrocia gli archi e le campane.</p>
        <div className="sound-study-list" aria-label="Ascolti">
          <div className="sound-study-listen">
            <div><strong>Voices from Your Soul</strong><small>02:01</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/875778/" target="_blank" rel="noreferrer" aria-label="Ascolta Voices from Your Soul su Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="sound-study-tools"><span>Strumenti</span><a href="#filigrana">Filigrana</a></div>
      </div>
    </article>
  </div>
  <a className="text-link sound-studies-archive" href="#sounds">Archivio Freesound <span aria-hidden="true">↓</span></a>
</section>
  ) : (
    <section className="sound-studies-section" id="sound-studies" aria-labelledby="sound-studies-title">
  <div className="section-heading">
    <p className="section-number">03 — SOUND STUDIES</p>
    <h3 id="sound-studies-title">Experiments in listening.</h3>
    <p>These are short pieces I made with the instruments on this page. I’ve added a few notes on what I tried in each one.</p>
  </div>
  <div className="sound-studies-grid">
    <article className="sound-study-card sound-study-campana" id="study-campana">
      <div className="sound-study-art" aria-hidden="true"><svg viewBox="0 0 480 210" fill="none" aria-hidden="true"><g transform="translate(145 105)" stroke="#d9a62e"><ellipse rx="115" ry="43" opacity=".23"/><ellipse rx="91" ry="34" opacity=".4"/><ellipse rx="66" ry="25" opacity=".62"/><ellipse rx="42" ry="16" opacity=".94"/><path d="M-115 0Q-96 54 0 58Q96 54 115 0" opacity=".85"/><circle r="4" fill="#d9a62e"/></g><g stroke="#ff885a" strokeWidth="1.5"><rect x="310" y="46" width="13" height="122" rx="6" opacity=".8"/><rect x="336" y="38" width="12" height="110" rx="6"/><rect x="362" y="43" width="11" height="93" rx="5"/><rect x="388" y="55" width="10" height="79" rx="5"/><rect x="414" y="49" width="11" height="92" rx="5" opacity=".75"/></g></svg><span>RESONANCE / DECAY</span></div>
      <div className="sound-study-body">
        <p className="sound-study-meta">CAMPANA / MAY 2026</p>
        <h3>One bell instrument, two moods.</h3>
        <p className="sound-study-description">I made both pieces with Campana. In Tempio, listen for the slow pulse as the bell rings out. In Festa, the next strike comes much sooner.</p>
        <div className="sound-study-list" aria-label="Listening examples">
          <div className="sound-study-listen">
            <div><strong>Tempio</strong><small>Bowl · G Dorian · 35 BPM</small><small>05:10</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/855297/" target="_blank" rel="noreferrer" aria-label="Listen to Tempio on Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
          <div className="sound-study-listen">
            <div><strong>Festa</strong><small>Tubular · C Major · 90 BPM</small><small>05:05</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/855553/" target="_blank" rel="noreferrer" aria-label="Listen to Festa on Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="sound-study-tools"><span>Instruments</span><a href="#campana">Campana</a></div>
      </div>
    </article>
    <article className="sound-study-card sound-study-glorb" id="study-glorb">
      <div className="sound-study-art" aria-hidden="true"><svg viewBox="0 0 480 210" fill="none" aria-hidden="true"><g stroke="#ff6633"><path d="M18 146C75 94 116 173 181 134S285 107 344 138 408 164 462 128" opacity=".8"/><path d="M18 163C75 111 116 190 181 151S285 124 344 155 408 181 462 145" opacity=".5"/><path d="M18 179C75 127 116 206 181 167S285 140 344 171 408 197 462 161" opacity=".3"/></g><g stroke="#00c8f0" strokeOpacity=".8" strokeWidth="1.5"><path d="M42 100l7-21 7 36 7-14m35-25 4-36 4 57 4-21m42 45 4-34 7 48 7-90 6 55 6-14m38-18 5-28 4 53 5-29m37-41 4 48 7-74 5 41m31 67 5-30 4 57 7-42m41-40 7-42 6 63 7-22m27 28 6-21 5 35 6-14"/></g><g fill="#00c8f0"><circle cx="102" cy="40" r="3"/><circle cx="170" cy="47" r="3"/><circle cx="369" cy="32" r="3"/></g></svg><span>IRREGULAR PULSES / CONTINUOUS DRONE</span></div>
      <div className="sound-study-body">
        <p className="sound-study-meta">GLORB + MANTICE / JULY 2026</p>
        <h3>Glitches over a drone</h3>
        <p className="sound-study-description">I added reverb and chorus to a Mantice drone. Then I stretched a few sounds from Glorb and played them over it.</p>
        <div className="sound-study-list" aria-label="Listening examples">
          <div className="sound-study-listen">
            <div><strong>Organic Bouncing Glitches</strong><small>06:13</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/861250/" target="_blank" rel="noreferrer" aria-label="Listen to Organic Bouncing Glitches on Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="sound-study-tools"><span>Instruments</span><a href="#glorb">Glorb</a><a href="#mantice">Mantice</a></div>
      </div>
    </article>
    <article className="sound-study-card sound-study-filigrana" id="study-filigrana">
      <div className="sound-study-art" aria-hidden="true"><svg viewBox="0 0 480 210" fill="none" aria-hidden="true"><g stroke="#a9c2ac" strokeWidth="1.2"><path d="M42 125C27 31 204 0 282 44S431 155 292 187 100 147 133 71 333 5 424 132" opacity=".65"/><path d="M66 73C177 0 359 149 405 82S198 12 152 165 344 208 427 106" opacity=".48"/><path d="M21 155C74 214 180 158 240 59S419 59 450 153" opacity=".36"/></g><circle cx="132" cy="71" r="5" fill="#ff885a"/><circle cx="286" cy="45" r="5" fill="#70c5dc"/><circle cx="240" cy="59" r="5" fill="#c39adc"/></svg><span>INK / PATH / THREE VOICES</span></div>
      <div className="sound-study-body">
        <p className="sound-study-meta">FILIGRANA / OCTOBER 2026</p>
        <h3>The Geometry of a Melody.</h3>
        <p className="sound-study-question">What voice would a drawing have if we could listen to its lines?</p>
        <p className="sound-study-description">For Voices from Your Soul, I chose a different sound for each of the three voices. Listen for the flute, the bowed strings and the soft bells as their paths cross.</p>
        <div className="sound-study-list" aria-label="Listening examples">
          <div className="sound-study-listen">
            <div><strong>Voices from Your Soul</strong><small>02:01</small></div>
            <a href="https://freesound.org/people/bassimat/sounds/875778/" target="_blank" rel="noreferrer" aria-label="Listen to Voices from Your Soul on Freesound">Freesound <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="sound-study-tools"><span>Instruments</span><a href="#filigrana">Filigrana</a></div>
      </div>
    </article>
  </div>
  <a className="text-link sound-studies-archive" href="#sounds">Freesound archive <span aria-hidden="true">↓</span></a>
</section>
  );
}
