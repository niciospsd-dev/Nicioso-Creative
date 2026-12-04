import { expect, test } from "vitest";
import { THUMBNAIL_PROJECTS } from "./thumbnail-projects";

test("os quatro projetos de thumbnails têm link do Behance, na ordem dada pelo usuário", () => {
  expect(THUMBNAIL_PROJECTS.map((p) => p.name)).toEqual([
    "Jovirone",
    "Nicole Diretora",
    "Sofia Espanha",
    "Abelha",
  ]);
  expect(THUMBNAIL_PROJECTS.map((p) => p.behanceUrl)).toEqual([
    "https://www.behance.net/gallery/216922877/Youtube-Thumbnail-Jovirone",
    "https://www.behance.net/gallery/220234697/Youtube-Thumbnail-Nicole-Diretora",
    "https://www.behance.net/gallery/233822121/YOUTUBE-THUMBNAIL-SOFIA-ESPANHA",
    "https://www.behance.net/gallery/240993947/YOUTUBE-THUMBNAIL-ABELHA",
  ]);
});
