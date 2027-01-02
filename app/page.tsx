import { BrowserInstruments, HomeIcon } from "./home-instruments";
import { SoundStudiesSection } from "./sound-studies-section";
import { OfficinaSection } from "./officina-section";
import { AliseoHomeSection } from "./aliseo-components";
import { SiteHeader } from "./site-header";

const projects = [
  {
    number: "01",
    name: "Mantice",
    caption: "DRONE / CONTINUUM",
    description: "Mantice is a drone synth. Try the Amber Horizon preset and listen to how the sound brightens and fades.",
    live: "https://bassimatte.github.io/mantice/",
    code: "https://github.com/bassimatte/mantice",
    vst3Card: "#mantice-vst3",
    samples: ["https://cdn.freesound.org/previews/860/860122_15636277-hq.mp3"],
    sampleNames: ["expanding_drone"],
    sampleGainsDb: [0],
  },
  {
    number: "02",
    name: "Glorb",
    caption: "PROCEDURE / EMERGENCE",
    description: "Glorb makes everything from insect sounds to the bleeps of an old video game. It synthesises each sound from scratch.",
    live: "https://bassimatte.github.io/glorb/",
    code: "https://github.com/bassimatte/glorb",
    samples: [
      "https://cdn.freesound.org/previews/855/855481_15636277-hq.mp3",
      "https://cdn.freesound.org/previews/855/855564_15636277-hq.mp3",
    ],
    sampleNames: ["ui", "insects"],
    sampleGainsDb: [-1.5, -8.4],
  },
  {
    number: "03",
    name: "Campana",
    caption: "STRIKE / DECAY",
    description: "How long should a bell ring before the next one sounds? Try bringing the strikes closer together until you hear a chord.",
    live: "https://bassimatte.github.io/campana/",
    code: "https://github.com/bassimatte/campana",
    samples: ["https://cdn.freesound.org/previews/855/855554_15636277-hq.mp3"],
    sampleNames: ["aurora"],
    sampleGainsDb: [-2.1],
  },
  {
    number: "04",
    name: "Maresono",
    caption: "SPECTRUM / TIDE",
    description: "Maresono uses recordings of handmade ocean drums to generate waves that never settle into a loop. You can export up to two hours of audio.",
    live: "https://bassimatte.github.io/maresono/",
    code: "https://github.com/bassimatte/maresono",
    samples: ["/audio/maresono-onda-lunga-sample.mp3"],
    sampleNames: ["onda_lunga"],
    sampleGainsDb: [0],
  },
  {
    number: "05",
    name: "Filigrana",
    caption: "INK / PATH / MELODY",
    description: "Three voices trace the lines of a drawing. Move one voice to a different starting point and listen to how the melody changes.",
    live: "https://bassimatte.github.io/filigrana/",
    code: "https://github.com/bassimatte/filigrana",
    samples: ["/audio/filigrana-sample.mp3"],
    sampleNames: ["calm_trio"],
    sampleGainsDb: [0],
  },
];

const archiveSounds = [
  {
    id: "839053",
    title: "Granular Ambient Landscape in C Major at 120bpm",
    duration: "04:16",
    preview: "https://cdn.freesound.org/previews/839/839053_15636277-hq.mp3",
  },
  {
    id: "861210",
    title: "Ambient Drones, Wind and Chimes Growing into your Mind Soundscape",
    duration: "03:00",
    preview: "https://cdn.freesound.org/previews/861/861210_15636277-hq.mp3",
  },
  {
    id: "845391",
    title: "Drone Like Growling Pad for Dark Ambient",
    duration: "00:30",
    preview: "https://cdn.freesound.org/previews/845/845391_15636277-hq.mp3",
  },
  {
    id: "859546",
    title: "Minimal Vintage Relaxing Meditative Ambient Piano Soundscape in C minor",
    duration: "43:57",
    preview: "https://cdn.freesound.org/previews/859/859546_15636277-hq.mp3",
  },
  {
    id: "861250",
    title: "Organic Bouncing Glitches with Shimmering Tones and Background Drone",
    duration: "06:12",
    preview: "https://cdn.freesound.org/previews/861/861250_15636277-hq.mp3",
  },
  {
    id: "884991",
    title: "Ethereal Piano Ambient Texture with Shimmering High-Frequency Reverb",
    duration: "02:02",
    preview: "https://cdn.freesound.org/previews/884/884991_15636277-hq.mp3",
  },
  {
    id: "880227",
    title: "Evolving Peaceful and Dreamy Ambient Soundscape over the Sanctuary of Waters in Guaratuba River Valleys",
    duration: "03:30",
    preview: "https://cdn.freesound.org/previews/880/880227_15636277-hq.mp3",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://bassimatte.github.io/#person",
      name: "Matteo Bassi",
      alternateName: "bassimat",
      url: "https://bassimatte.github.io/",
      sameAs: [
        "https://github.com/bassimatte",
        "https://freesound.org/people/bassimat/",
        "https://t.me/m1285b",
        "https://wa.me/bassimat",
      ],
      knowsAbout: [
        "Generative instruments",
        "Experimental sound design",
        "Sound transformation",
        "Audio synthesis",
      ],
    },
    ...projects.map((project) => ({
      "@type": "SoftwareApplication",
      name: project.name,
      url: project.live,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web browser",
      isAccessibleForFree: true,
      creator: { "@id": "https://bassimatte.github.io/#person" },
      description: project.description,
    })),
    {
      "@type": "SoftwareApplication",
      name: "ALISEO",
      url: "https://bassimatte.github.io/aliseo/",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "iPadOS 17 or later",
      isAccessibleForFree: true,
      creator: { "@id": "https://bassimatte.github.io/#person" },
    },
    {
      "@type": "SoftwareApplication",
      name: "ALISEO",
      url: "https://bassimatte.github.io/aliseo/",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "iPadOS 17 or later",
      isAccessibleForFree: true,
      creator: { "@id": "https://bassimatte.github.io/#person" },
    },
    {
      "@type": "SoftwareApplication",
      name: "ALISEO",
      url: "https://bassimatte.github.io/aliseo/",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "iPadOS 17 or later",
      isAccessibleForFree: true,
      creator: { "@id": "https://bassimatte.github.io/#person" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <SiteHeader />
      <link rel="stylesheet" href="/homepage.css" precedence="default" />
      <script src="/homepage.js" defer />

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal-dot" aria-hidden="true" />Independent sound maker · Italy</p>
            <h1>Matteo Bassi<span>make sound from nothing.</span></h1>
            <p className="hero-intro">I build generative instruments and experiment with ways to transform sound. I like to follow the unexpected.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#instruments">Browser Instruments <HomeIcon icon="down" /></a>
              <a className="button button-secondary" href="#officina">VST3 &amp; Max for Live <HomeIcon icon="down" /></a>
              <a className="button button-secondary" href="#listen">Listen <HomeIcon icon="down" /></a>
            </div>
          </div>

          <div className="aurora">
            <canvas data-art="field" aria-hidden="true" />
            <button type="button" className="motion" hidden aria-label="Pause motion"><i /><i /></button>
          </div>
        </section>

        <BrowserInstruments projects={projects} />
        <OfficinaSection />

        <section id="listen" aria-labelledby="listen-title">
          <div className="listen-heading">
            <h2 id="listen-title">Listen</h2>
            <div className="listen-options">
              <a className="button button-secondary" href="#sound-studies">Sound Studies <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#sounds">Freesound Archive <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <SoundStudiesSection />

          <section className="sounds-section" id="sounds">
            <div className="sounds-orbit" aria-hidden="true"><span /><span /><span /><i /></div>
            <div className="sounds-copy">
              <p className="section-number">04 — FREESOUND ARCHIVE</p>
              <h3>Sounds I’ve recorded and made</h3>
              <p>I share field recordings, sounds I make with synths and everyday noises I’ve reworked. I put them on Freesound so you can find a sound you like and make it your own.</p>
              <div className="sound-topics" aria-label="Sound archive topics">
                <span>FIELD RECORDING</span><span>AMBIENT</span><span>FOLEY</span><span>GENERATIVE</span><span>GRANULAR</span>
              </div>
              <div className="archive-list" aria-label="Selected sounds from the archive">
                {archiveSounds.map((sound) => (
                  <div className="archive-item" key={sound.id}>
                    <button
                      className="archive-play"
                      type="button"
                      data-sample-project="archive"
                      data-sample-label={sound.title}
                      data-samples={sound.preview}
                      data-sample-names={sound.id}
                      aria-label={`Play ${sound.title}`}
                      aria-pressed="false"
                    ><span className="sample-icon" aria-hidden="true">▶</span></button>
                    <strong>{sound.title}{sound.id === "880227" && <><br /><small>Adapted from a recording by <a href="https://freesound.org/people/ricardoemfield/sounds/838365/" target="_blank" rel="noreferrer">ricardoemfield</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a></small></>}</strong>
                    <span className="archive-duration">{sound.duration}</span>
                    <a href={`https://freesound.org/people/bassimat/sounds/${sound.id}/`} target="_blank" rel="noreferrer">Freesound <span aria-hidden="true">↗</span></a>
                  </div>
                ))}
              </div>
              <a className="text-link" href="https://freesound.org/people/bassimat/" target="_blank" rel="noreferrer">Visit bassimat on Freesound <span aria-hidden="true">↗</span></a>
            </div>
          </section>
        </section>

        <AliseoHomeSection />

        <section className="about-section" id="about">
          <p className="section-number">06 — ABOUT</p>
          <div className="about-grid">
            <h2>Curiosity is the<span>instrument.</span></h2>
            <div className="about-copy">
              <p className="about-lead">I’m fascinated by the idea of creating something from nothing.</p>
              <p>For me, making sound is somewhere between experimentation and meditation. It gives me time to slow down, listen and explore things I wasn’t expecting to hear.</p>
              <p>I build these instruments so that others can enjoy that same experience. Have a play with them and see what happens.</p>
              <div className="about-links">
                <a href="https://github.com/bassimatte" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href="https://freesound.org/people/bassimat/" target="_blank" rel="noreferrer">Freesound <span aria-hidden="true">↗</span></a>
                <a href="/support/">Support <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-number">07 — CONTACT</p>
          <div className="contact-grid">
            <div className="contact-copy">
              <h2>Say hello.</h2>
              <p>
                I’m happy to answer questions, hear your feedback, talk about working together or just chat about sound. You can reach me by email, Telegram or WhatsApp.
              </p>
            </div>
            <div className="contact-actions">
              <button className="contact-card contact-email" type="button" data-email-link="YmFzc2kubWF0dGVvQGdtYWlsLmNvbQ==" aria-label="Send Matteo Bassi an email">
                <span className="contact-label">Email</span>
                <strong>Send an email</strong>
                <i aria-hidden="true">↗</i>
              </button>
              <a className="contact-card contact-telegram" href="https://t.me/m1285b" target="_blank" rel="noreferrer">
                <span className="contact-label">Telegram</span>
                <strong>@m1285b</strong>
                <i aria-hidden="true">↗</i>
              </a>
              <a className="contact-card contact-whatsapp" href="https://wa.me/bassimat" target="_blank" rel="noreferrer">
                <span className="contact-label">WhatsApp</span>
                <strong>@bassimat</strong>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div><p className="footer-name">Matteo Bassi <span>/ bassimat</span></p><p>Generative instruments · sound transformation · open tools</p></div>
        <div className="footer-links"><a href="/guides/" hrefLang="en">All guides</a><a href="#about">About</a><a href="/support/">Support</a><a href="#contact">Contact</a><a href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script dangerouslySetInnerHTML={{ __html: `(function(){var b=document.querySelector('[data-email-link]');if(!b)return;b.addEventListener('click',function(){window.location.href='mailto:'+atob(b.getAttribute('data-email-link'));});})();` }} />
    </>
  );
}
