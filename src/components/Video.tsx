import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {VideoPropsSchema, type VideoProps} from "../schema";
import {FontGate} from "./FontGate";
import {SceneTrack} from "./SceneTrack";
import {Music, Narration} from "./Audio";
import {Captions} from "./Captions";
import {defaultTheme, type Theme} from "../theme";

const isDark = (hex: string) => {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
};

/**
 * The single composition component. Every video reuses it; differences live
 * entirely in the props JSON, which keeps renders predictable and makes a new
 * video a data change rather than a code change.
 */
export const Video: React.FC<{
  props: VideoProps;
  theme?: Partial<Theme>;
}> = ({props, theme}) => {
  const parsed = VideoPropsSchema.parse(props);
  const resolved: Theme = {...defaultTheme, ...theme};

  return (
    <FontGate language={parsed.language}>
      <AbsoluteFill style={{backgroundColor: resolved.ground}}>
        <SceneTrack scenes={parsed.scenes} theme={resolved} />
        <Narration videoSlug={parsed.slug} scenes={parsed.scenes} />
        {parsed.music ? (
          <Music file={parsed.music} gain={parsed.musicGain} />
        ) : null}
        <Captions props={parsed} theme={resolved} />
      </AbsoluteFill>
    </FontGate>
  );
};

export const themeIsDark = (theme: Theme) => isDark(theme.ground);
