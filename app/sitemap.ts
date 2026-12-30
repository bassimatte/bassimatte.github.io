import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-08-29");
  return [
    { url: "https://bassimatte.github.io/", lastModified, changeFrequency: "monthly", priority: 1 },
    { url: "https://bassimatte.github.io/it/", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: "https://bassimatte.github.io/support/", lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://bassimatte.github.io/it/support/", lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: "https://bassimatte.github.io/officina/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/it/officina/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/officina/mantice-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/it/officina/mantice-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/officina/dirama-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/it/officina/dirama-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/officina/emberfield-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/it/officina/emberfield-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/officina/plateau-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/it/officina/plateau-vst3/", lastModified: "2026-12-28" },
    { url: "https://bassimatte.github.io/filigrana/", lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://bassimatte.github.io/maresono/", lastModified: "2026-12-30" },
    { url: "https://bassimatte.github.io/maresono/download-ocean-sounds/", lastModified: "2026-12-30" },
    { url: "https://bassimatte.github.io/maresono/ocean-sounds-for-sleep/", lastModified: "2026-12-30" },
  ];
}
