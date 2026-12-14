import React, {useEffect, useState} from "react";
import {AbsoluteFill, continueRender, delayRender, staticFile} from "remotion";
import {buildFontFaces, fontFor, lineHeightFor} from "../theme";

/**
 * Loads the bundled fonts before the first frame paints. A render that starts
 * with fallback glyphs would ship broken Bangla or Hindi, so every composition
 * wraps itself in this.
 */
export const FontGate: React.FC<{
  language: "bn" | "hi" | "en";
  children: React.ReactNode;
}> = ({language, children}) => {
  const [handle] = useState(() => delayRender("Loading bundled fonts"));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = buildFontFaces(staticFile);
    document.head.appendChild(style);

    const families = ["Noto Sans", "Noto Sans Bengali", "Noto Sans Devanagari"];
    Promise.all(
      families.map((family) =>
        // Bold is what titles use, so load that weight specifically.
        document.fonts.load(`700 48px "${family}"`).catch(() => undefined),
      ),
    )
      .then(() => document.fonts.ready)
      .then(() => {
        setReady(true);
        continueRender(handle);
      })
      .catch(() => {
        // Never leave the render hanging; fall back to system fonts.
        setReady(true);
        continueRender(handle);
      });

    return () => {
      style.remove();
    };
  }, [handle]);

  if (!ready) return null;

  return (
    <AbsoluteFill
      style={{fontFamily: fontFor(language), lineHeight: lineHeightFor(language)}}
    >
      {children}
    </AbsoluteFill>
  );
};
