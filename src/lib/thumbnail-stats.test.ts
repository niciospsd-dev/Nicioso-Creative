import { describe, expect, it } from "vitest";
import { compactLikes, compactViews, countAtProgress, millions, thousands, THUMBNAIL_STATS, THUMBNAIL_VIEW_MILESTONE } from "./thumbnail-stats";

describe("Thumbnail stats", () => {
  it("usa os números informados pelo dono em 18/12/2026", () => {
    expect(THUMBNAIL_STATS.views).toBe(5_020_000);
    expect(THUMBNAIL_STATS.likes).toBe(430_660);
    expect(THUMBNAIL_STATS.videos).toBe(170);
    expect(THUMBNAIL_VIEW_MILESTONE).toBe(5_020_000);
  });
  it("anima até o valor informado sem passar dele", () => {
    expect(countAtProgress(0)).toBe(0);
    expect(countAtProgress(1)).toBe(5_020_000);
    expect(countAtProgress(2)).toBe(5_020_000);
    expect(countAtProgress(1, THUMBNAIL_STATS.likes)).toBe(430_660);
  });
  it("formata sem arredondar para cima", () => {
    expect(millions(5_020_000, "pt")).toBe("5,02");
    expect(millions(5_020_000, "en")).toBe("5.02");
    expect(thousands(430_660)).toBe("430");
    expect(compactViews(5_020_000, "pt")).toBe("5,02M");
    expect(compactLikes(430_660)).toBe("430K");
  });
});
