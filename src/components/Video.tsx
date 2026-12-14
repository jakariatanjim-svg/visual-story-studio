import React from "react";
import {AbsoluteFill} from "remotion";
import {VideoPropsSchema, fpsOf, type VideoProps} from "../schema";
import {FontGate} from "./FontGate";
import {SceneTrack} from "./SceneTrack";
import {Music, Narration} from "./Audio";
import {Captions} from "./Captions";
import {defaultTheme, type Theme} from "../theme";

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
  const fps = fpsOf(parsed);

  return (
    <FontGate language={parsed.language}>
      <AbsoluteFill style={{backgroundColor: resolved.ground}}>
        <SceneTrack props={parsed} fps={fps} theme={resolved} />
        <Narration videoSlug={parsed.slug} props={parsed} fps={fps} />
        {parsed.music ? <Music file={parsed.music} gain={parsed.musicGain} /> : null}
        <Captions props={parsed} theme={resolved} />
      </AbsoluteFill>
    </FontGate>
  );
};
