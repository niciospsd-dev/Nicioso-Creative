import l01 from "@/assets/logo-projeto-01.png.asset.json";
import l02 from "@/assets/logo-projeto-02.png.asset.json";
import l03 from "@/assets/logo-projeto-03.png.asset.json";
import l04 from "@/assets/logo-projeto-04.png.asset.json";
import l05 from "@/assets/logo-projeto-05.png.asset.json";
import l06 from "@/assets/logo-projeto-06.png.asset.json";
import l07 from "@/assets/logo-projeto-07.png.asset.json";
import l08 from "@/assets/logo-projeto-08.png.asset.json";
import l09 from "@/assets/logo-projeto-09.png.asset.json";

export type LogoProject = {
  slug: string;
  name: string;
  imageUrl?: string;
  summary?: string;
};

// Owner-supplied logo images; names and explanations arrive later from the owner.
const images = [l01, l02, l03, l04, l05, l06, l07, l08, l09];
export const logoProjects: LogoProject[] = images.map((asset, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { slug: `projeto-${n}`, name: `Projeto ${n}`, imageUrl: asset.url };
});

export function findLogoProject(slug: string) {
  return logoProjects.find((project) => project.slug === slug);
}
