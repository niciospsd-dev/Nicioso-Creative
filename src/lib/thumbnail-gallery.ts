import { THUMBNAIL_PROJECTS, type ThumbnailProject } from "./thumbnail-projects";

/** One real video thumbnail, credited to the creator it was made for.
    `test`: made as a test for the creator and never published — always labelled as such. */
export type GalleryThumb = {
  id: string;
  creator: string;
  imageUrl: string;
  test?: boolean;
};

const project = (name: string): ThumbnailProject => {
  const found = THUMBNAIL_PROJECTS.find((p) => p.name === name);
  if (!found) throw new Error(`Projeto de thumbnail desconhecido: ${name}`);
  return found;
};

const series = (creator: string, slug: string, count: number, extra: Partial<GalleryThumb> = {}): GalleryThumb[] =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return { id: `${slug}-${n}`, creator, imageUrl: `/media/thumbs/${slug}-${n}.webp`, ...extra };
  });

const cover = (creator: string, slug: string): GalleryThumb => ({
  id: `${slug}-capa`,
  creator,
  imageUrl: project(creator).imageUrl!,
});

// Thumbs enviadas pelo usuário, na ordem dos arquivos recebidos.
// As capas 16:9 de Nicole, Sofia e Abelha também são thumbs reais de vídeo e abrem cada série;
// a capa do Jovirone é uma capa de projeto do Behance (não 16:9) e fica só na home.
// Samuel Venâncio: thumb de teste que não foi ao ar (sinalizada como teste no site).
export const GALLERY_CREATORS = [
  "Jovirone",
  "Nicole Diretora",
  "Sofia Espanha",
  "Abelha",
  "Clayver!",
  "Samuel Venâncio",
] as const;

export const THUMBNAILS_BY_CREATOR: Record<string, GalleryThumb[]> = {
  Jovirone: series("Jovirone", "jovirone", 10),
  "Nicole Diretora": [cover("Nicole Diretora", "nicole-diretora"), ...series("Nicole Diretora", "nicole-diretora", 9)],
  "Sofia Espanha": [cover("Sofia Espanha", "sofia-espanha"), ...series("Sofia Espanha", "sofia-espanha", 9)],
  Abelha: [cover("Abelha", "abelha"), ...series("Abelha", "abelha", 3)],
  "Clayver!": series("Clayver!", "clayver", 2),
  "Samuel Venâncio": series("Samuel Venâncio", "samuel-venancio", 1, { test: true }),
};

/** All thumbs, alternating creators so the first screen shows variety; tests go last. */
export function interleavedThumbs(): GalleryThumb[] {
  const lists = GALLERY_CREATORS.map((c) => (THUMBNAILS_BY_CREATOR[c] ?? []).filter((t) => !t.test));
  const out: GalleryThumb[] = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i++) {
    for (const list of lists) if (list[i]) out.push(list[i]!);
  }
  const tests = GALLERY_CREATORS.flatMap((c) => (THUMBNAILS_BY_CREATOR[c] ?? []).filter((t) => t.test));
  return [...out, ...tests];
}

/** Only thumbs that went live — used where the page simulates a real YouTube feed. */
export function publishedThumbs(): GalleryThumb[] {
  return interleavedThumbs().filter((t) => !t.test);
}

export function behanceFor(creator: string): string | undefined {
  return THUMBNAIL_PROJECTS.find((p) => p.name === creator)?.behanceUrl;
}

/** Até `n` thumbs publicadas do criador em versão pequena (360 px), para prévias decorativas. */
export function previewThumbs(creator: string, n = 3): string[] {
  return (THUMBNAILS_BY_CREATOR[creator] ?? [])
    .filter((t) => !t.test && t.imageUrl.startsWith("/media/thumbs/"))
    .slice(0, n)
    .map((t) => t.imageUrl.replace("/media/thumbs/", "/media/thumbs/sm/"));
}
