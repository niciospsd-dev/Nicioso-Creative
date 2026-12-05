import c1 from "@/assets/thumb-capa-1.jpg.asset.json";
import c2 from "@/assets/thumb-capa-2.png.asset.json";
import c3 from "@/assets/thumb-capa-3.png.asset.json";
import c4 from "@/assets/thumb-capa-4.png.asset.json";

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
    imageUrl: c1.url,
    homeImageUrl: "/media/thumbs/home-jovirone.webp",
    behanceUrl: "https://www.behance.net/gallery/216922877/Youtube-Thumbnail-Jovirone",
  },
  {
    name: "Nicole Diretora",
    segment: "LoL",
    imageUrl: c2.url,
    homeImageUrl: "/media/thumbs/home-nicole-diretora.webp",
    behanceUrl: "https://www.behance.net/gallery/220234697/Youtube-Thumbnail-Nicole-Diretora",
  },
  {
    name: "Sofia Espanha",
    imageUrl: c3.url,
    behanceUrl: "https://www.behance.net/gallery/233822121/YOUTUBE-THUMBNAIL-SOFIA-ESPANHA",
  },
  {
    name: "Abelha",
    imageUrl: c4.url,
    behanceUrl: "https://www.behance.net/gallery/240993947/YOUTUBE-THUMBNAIL-ABELHA",
  },
];
