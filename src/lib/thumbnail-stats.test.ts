import { describe, expect, it } from "vitest";
import { compactLikes, compactViews, countAtProgress, millions, thousands, THUMBNAIL_STATS, THUMBNAIL_VIEW_MILESTONE } from "./thumbnail-stats";

describe("Thumbnail stats", () => {
  it("usa os números informados pelo dono em 1º/12/2026", () => {
    expect(THUMBNAIL_STATS.views).toBe(4_850_000);
    expect(THUMBNAIL_STATS.likes).toBe(424_330);
    expect(THUMBNAIL_STATS.videos).toBe(164);
    expect(THUMBNAIL_VIEW_MILESTONE).toBe(4_850_000);
  });
  it("anima até o valor informado sem passar dele", () => {
    expect(countAtProgress(0)).toBe(0);
    expect(countAtProgress(1)).toBe(4_850_000);
    expect(countAtProgress(2)).toBe(4_850_000);
    expect(countAtProgress(1, THUMBNAIL_STATS.likes)).toBe(424_330);
  });
  it("formata sem arredondar para cima", () => {
    expect(millions(4_850_000, "pt")).toBe("4,85");
    expect(millions(4_850_000, "en")).toBe("4.85");
    expect(thousands(424_330)).toBe("424");
    expect(compactViews(4_850_000, "pt")).toBe("4,85M");
    expect(compactLikes(424_330)).toBe("424K");
  });
});
