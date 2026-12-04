import fs from "node:fs";
import path from "node:path";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";
import Index from "@/pages/Index";

const repoRoot = process.cwd();
const publicDir = path.join(repoRoot, "public");

class MockIntersectionObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn(() => []);
}

class MockResizeObserver {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

beforeAll(() => {
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    value: MockIntersectionObserver,
  });
  Object.defineProperty(window, "ResizeObserver", {
    writable: true,
    value: MockResizeObserver,
  });
  Object.defineProperty(window, "scrollTo", {
    writable: true,
    value: vi.fn(),
  });
});

describe("Portfolio Assets & Data Integrity", () => {
  it("stores hero, favicon, and OG assets cleanly without #OPENTOWORK legacy files", () => {
    expect(
      fs.existsSync(path.join(publicDir, PROFILE.heroImage.replace(/^\//, "")))
    ).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "images/og-image.png"))).toBe(
      true
    );
    expect(fs.existsSync(path.join(publicDir, "images/favicon.png"))).toBe(
      true
    );
    const pdfPath = path.join(publicDir, "Rafael-Victor-Portfolio.pdf");
    expect(fs.existsSync(pdfPath)).toBe(true);
    expect(fs.statSync(pdfPath).size).toBeGreaterThan(10000);

    expect(fs.existsSync(path.join(publicDir, "rafael-new-profile.png"))).toBe(
      false
    );
    expect(fs.existsSync(path.join(publicDir, "rafael-profile.jpg"))).toBe(
      false
    );

    const indexHtml = fs.readFileSync(
      path.join(repoRoot, "index.html"),
      "utf-8"
    );
    expect(indexHtml).not.toContain("rafael-new-profile");
    expect(indexHtml).not.toContain("rafael-profile");
    expect(indexHtml).toContain("/images/og-image.png");
    expect(indexHtml).toContain("/images/favicon.png");
  });

  it("maps every project screenshot to an existing unique file and keeps missing ones as placeholders", () => {
    const seenImages = new Set<string>();

    for (const project of PROJECTS) {
      if (project.image) {
        expect(seenImages.has(project.image)).toBe(false);
        seenImages.add(project.image);
        const assetPath = path.join(publicDir, project.image.replace(/^\//, ""));
        expect(fs.existsSync(assetPath)).toBe(true);
      }
    }

    expect(seenImages.size).toBe(5);
    const garimpo = PROJECTS.find((p) => p.id === "garimpoia-pro");
    expect(garimpo?.image).toBeUndefined();
    expect(
      PROJECTS.find((p) => p.id === "portal-acadepol-pcpb")
    ).toBeUndefined();
  });

  it("excludes non-technical skill groups and retains the 6 core engineering blocks", () => {
    const titles = SKILL_GROUPS.map((g) => g.title);
    expect(titles).toHaveLength(6);
    expect(titles).not.toContain("Marketing Digital");
    expect(titles).not.toContain("Pacote Office");
  });

  it("links GitHub and LinkedIn profiles and omits specific AI brand names", () => {
    expect(PROFILE.githubUrl).toBe("https://github.com/Rafael-Arnaud");
    expect(PROFILE.linkedinUrl).toBe(
      "https://www.linkedin.com/in/rafael-victor-arnaud/"
    );

    const portfolioSource = fs.readFileSync(
      path.join(repoRoot, "src/data/portfolio.ts"),
      "utf-8"
    );
    const indexHtml = fs.readFileSync(
      path.join(repoRoot, "index.html"),
      "utf-8"
    );
    expect(portfolioSource.toLowerCase()).not.toContain("gemini");
    expect(indexHtml.toLowerCase()).not.toContain("gemini");
  });
});

describe("Portfolio Page Interactions", () => {
  const renderPage = () =>
    render(
      <MotionConfig reducedMotion="always">
        <Index />
      </MotionConfig>
    );

  it("renders Hero with top-aligned portrait and status badge", () => {
    renderPage();

    expect(screen.getByText(PROFILE.statusBadge)).toBeInTheDocument();
    expect(screen.getByText(PROFILE.subtitle)).toBeInTheDocument();

    const heroImg = screen.getByAltText(PROFILE.heroImageAlt);
    expect(heroImg).toHaveAttribute("src", PROFILE.heroImage);
    expect(heroImg.className).toContain("object-cover");
    expect(heroImg.className).toContain("object-top");

    const pdfLinks = screen.getAllByRole("link", { name: /Baixar PDF/i });
    expect(pdfLinks.length).toBeGreaterThanOrEqual(1);
    expect(pdfLinks[0]).toHaveAttribute("href", "/Rafael-Victor-Portfolio.pdf");
    expect(pdfLinks[0]).toHaveAttribute("download", "Rafael-Victor-Portfolio.pdf");

    const githubLinks = screen.getAllByRole("link", { name: /^GitHub$/i });
    const linkedinLinks = screen.getAllByRole("link", { name: /^LinkedIn$/i });
    expect(githubLinks[0]).toHaveAttribute(
      "href",
      "https://github.com/Rafael-Arnaud"
    );
    expect(linkedinLinks[0]).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/rafael-victor-arnaud/"
    );
  });

  it("filters projects by category and opens the case-study modal", async () => {
    renderPage();

    // Initially all 7 projects are rendered
    for (const project of PROJECTS) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }

    // Filter to IA & Automação
    fireEvent.click(screen.getByRole("tab", { name: /IA & Automação/i }));
    await waitFor(() => {
      expect(
        screen.queryByText("Manto Store — E-commerce e Catálogo Esportivo")
      ).not.toBeInTheDocument();
    });
    expect(
      screen.getByText("GarimpoIA Pro — Extensão Chrome com IA")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Assistente Virtual com IA para Triagem")
    ).toBeInTheDocument();

    // Open modal for Assistente Virtual
    const detailButtons = screen.getAllByRole("button", {
      name: /Ver Detalhes/i,
    });
    fireEvent.click(detailButtons[1]);

    await waitFor(() => {
      expect(screen.getByText("Problema")).toBeInTheDocument();
      expect(screen.getByText("Arquitetura & Entregas")).toBeInTheDocument();
      expect(screen.getByText("Stack Completa")).toBeInTheDocument();
    });
  });

  it("copies email to clipboard and displays confirmation feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    renderPage();

    const copyBtn = screen.getByRole("button", { name: /Copiar E-mail/i });
    fireEvent.click(copyBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(PROFILE.email);
      expect(screen.getByText("Copiado!")).toBeInTheDocument();
    });
  });
});
