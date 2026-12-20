const videoId = "GvJSkUCzaXY";
const labels = {
  en: { download: "Download VST3", video: "MANTICE VST3 demo", youtube: "Watch on YouTube" },
  it: { download: "Scarica VST3", video: "Demo di MANTICE VST3", youtube: "Guarda su YouTube" },
};

export function ManticeVst3Demo({ releaseUrl, locale }: { releaseUrl: string; locale: keyof typeof labels }) {
  const { download, video, youtube } = labels[locale];

  return (
    <div className="project-vst3">
      <a className="project-vst3-download" href={releaseUrl} target="_blank" rel="noreferrer">
        {download} <span aria-hidden="true">↗</span>
      </a>
      <div className="project-vst3-demo">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?hl=${locale}`}
          title={video}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <a href={`https://youtu.be/${videoId}`} target="_blank" rel="noreferrer">
          {youtube} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
