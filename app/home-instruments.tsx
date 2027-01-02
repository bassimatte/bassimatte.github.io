const paths = {
  right: "M4 10h12m-5-5 5 5-5 5",
  down: "M10 3v14m-6-6 6 6 6-6",
  out: "M4 16 16 4M5 4h11v11",
  download: "M10 2v11m-5-5 5 5 5-5M3 16v2h14v-2",
  zoom: "M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5",
  source: "M6 5l-5 5 5 5m8-10 5 5-5 5m-2-13-4 16",
};

export function HomeIcon({ icon }: { icon: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[icon]} />
    </svg>
  );
}

type Project = {
  name: string;
  number: string;
  caption: string;
  description: string;
  live: string;
  code: string;
  samples: string[];
  sampleNames: string[];
  sampleGainsDb: number[];
  vst3Card?: string;
};

export function BrowserInstruments({ projects, italian = false }: { projects: Project[]; italian?: boolean }) {
  const source = italian ? "Codice sorgente" : "View source";
  return (
    <section className="projects-section" id="instruments">
      <div className="chapter">
        <span>01 /</span>
        <h2 id="instruments-title">{italian ? "Strumenti nel Browser" : "Browser Instruments"}</h2>
        <p>{italian ? "Li puoi suonare tutti e cinque gratis, direttamente nel browser." : "You can play all five for free, right here in your browser."}</p>
      </div>
      <div className="projects-grid">
        {projects.map(project => {
          const key = project.name.toLowerCase();
          return (
            <article className="project-card instrument" id={key} key={key}>
              <a className="cover" href={project.live} target="_blank" rel="noreferrer"
                aria-label={italian ? `Apri ${project.name}` : `Open ${project.name}`}>
                <canvas data-art={key} aria-hidden="true" />
                <span>{project.number} / 05</span>
                <small>{project.caption}</small>
              </a>
              <div className="instrument-copy">
                <div className="instrument-name">
                  <h3><a href={project.live} target="_blank" rel="noreferrer">{project.name}</a></h3>
                  {project.vst3Card && (
                    <a href={project.vst3Card} aria-label={italian ? "Scarica MANTICE VST3" : "Download MANTICE VST3"}>
                      VST3 <HomeIcon icon="down" />
                    </a>
                  )}
                </div>
                <p>{project.description}</p>
                <div className="actions">
                  <a href={project.live} target="_blank" rel="noreferrer">
                    {italian ? "Suona online" : "Play online"} <HomeIcon icon="out" />
                  </a>
                  <button className="sample-link" type="button" data-sample-project={key}
                    data-samples={project.samples.join("|")} data-sample-names={project.sampleNames.join("|")}
                    data-sample-gains-db={project.sampleGainsDb.join("|")}
                    aria-label={italian ? `Ascolta un esempio di ${project.name}` : `Play ${project.name} sample`}
                    aria-pressed="false">
                    <span className="sample-icon" aria-hidden="true">▶</span> {italian ? "Ascolta" : "Listen"}
                  </button>
                  <a href={`/guides/${key}/`} hrefLang="en">{italian ? "Guida (EN)" : "Guide"}</a>
                  <a className="source" href={project.code} target="_blank" rel="noreferrer"
                    title={source} aria-label={`${source} · ${project.name}`}><HomeIcon icon="source" /></a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
