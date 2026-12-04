import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { ProjectGallery } from "./project-gallery";

afterEach(cleanup);

describe("Project destination", () => {
  it("opens the supplied project's Behance destination in a separate tab", () => {
    const url = "https://www.behance.net/gallery/123456789/Selected-project";
    render(<ProjectGallery category="Branding" projects={[{ name: "Selected project", behanceUrl: url }]} />);
    const link = screen.getByRole("link", { name: "Ver Selected project no Behance" });
    expect(link.getAttribute("href")).toBe(url);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("does not invent a destination for an unselected project", () => {
    render(<ProjectGallery category="Logo Design" projects={[{ name: "Projeto 01" }]} />);
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
  });
});