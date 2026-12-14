/**
 * Theme is intentionally small. The skill rules forbid a generic dark-navy
 * and neon look, so every video picks its own ground and one accent from the
 * subject, and passes them here. Anything not overridden falls back to the
 * neutral defaults below, which are deliberately plain.
 */
export type Theme = {
  ground: string;
  ink: string;
  accent: string;
  muted: string;
  /** Font stack for Latin, Bangla and Devanagari. */
  latin: string;
  bangla: string;
  devanagari: string;
};

export const defaultTheme: Theme = {
  ground: "#f4f0e6",
  ink: "#1b1a17",
  accent: "#b4302a",
  muted: "#6c675d",
  latin: '"Noto Sans", "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif',
  bangla: '"Noto Sans Bengali", "Noto Sans", sans-serif',
  devanagari: '"Noto Sans Devanagari", "Noto Sans", sans-serif',
};

/**
 * Fonts are bundled as woff2 in public/fonts so a render never depends on the
 * network, and so Bangla and Devanagari shape correctly on the runner.
 *
 * Built as a function because the file paths have to go through staticFile(),
 * which resolves against the Remotion static root at render time.
 */
export const buildFontFaces = (staticFile: (path: string) => string) => `
@font-face {
  font-family: "Noto Sans";
  src: url("${staticFile("fonts/noto-sans-latin.woff2")}") format("woff2");
  font-weight: 100 900;
  font-display: block;
}
@font-face {
  font-family: "Noto Sans Bengali";
  src: url("${staticFile("fonts/noto-sans-bengali.woff2")}") format("woff2");
  font-weight: 100 900;
  font-display: block;
}
@font-face {
  font-family: "Noto Sans Devanagari";
  src: url("${staticFile("fonts/noto-sans-devanagari.woff2")}") format("woff2");
  font-weight: 100 900;
  font-display: block;
}
`;

export const fontFor = (language: "bn" | "hi" | "en") => {
  if (language === "bn") return defaultTheme.bangla;
  if (language === "hi") return defaultTheme.devanagari;
  return defaultTheme.latin;
};

/**
 * Indic scripts carry more weight below the baseline than Latin does, so
 * captions need extra leading or the matras clip.
 */
export const lineHeightFor = (language: "bn" | "hi" | "en") =>
  language === "en" ? 1.35 : 1.55;
