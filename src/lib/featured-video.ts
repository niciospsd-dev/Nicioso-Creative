// Cole aqui o link do YouTube do vídeo em destaque da página de Thumbnails.
export const FEATURED_VIDEO_URL = "";

export function youtubeEmbedUrl(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}
