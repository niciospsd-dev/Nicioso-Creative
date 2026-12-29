
export type ThumbnailProject = {
  name: string;
  behanceUrl: string;
  segment?: string;
  imageUrl?: string;
  /** Thumb usada na grade de destaque da home (se diferente da capa). */
  homeImageUrl?: string;
};

// Ordem definida pelo usuário: Jovirone, Nicole Diretora, Sofia Espanha, Abelha.
export const THUMBNAIL_PROJECTS: ThumbnailProject[] = [
  {
    name: "Jovirone",
    imageUrl: "/media/thumbs/capa-jovirone.webp",
    homeImageUrl: "/media/thumbs/home-jovirone.webp",
    behanceUrl: "https://www.behance.net/gallery/216922877/Youtube-Thumbnail-Jovirone",
  },
  {
    name: "Nicole Diretora",
    segment: "LoL",
    imageUrl: "/media/thumbs/capa-nicole-diretora.webp",
    homeImageUrl: "/media/thumbs/home-nicole-diretora.webp",
    behanceUrl: "https://www.behance.net/gallery/220234697/Youtube-Thumbnail-Nicole-Diretora",
  },
  {
    name: "Sofia Espanha",
    imageUrl: "/media/thumbs/capa-sofia-espanha.webp",
    behanceUrl: "https://www.behance.net/gallery/233822121/YOUTUBE-THUMBNAIL-SOFIA-ESPANHA",
  },
  {
    name: "Abelha",
    imageUrl: "/media/thumbs/capa-abelha.webp",
    behanceUrl: "https://www.behance.net/gallery/240993947/YOUTUBE-THUMBNAIL-ABELHA",
  },
];
