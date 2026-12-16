import React from "react";
import {Composition} from "remotion";
import {
  VideoPropsSchema,
  dimensionsFor,
  fpsOf,
  totalFrames,
  type VideoProps,
} from "./schema";
import {Video} from "./components/Video";
import type {Theme} from "./theme";
import {video as templateVideo} from "./videos/_template";
import {NarutoHandSigns} from "./videos/naruto-hand-signs/NarutoHandSigns";
import {video as narutoHandSignsVideo} from "./videos/naruto-hand-signs";

type VideoComponent = React.FC<{
  props: VideoProps;
  theme?: Partial<Theme>;
}>;

type Entry = {
  id: string;
  component: VideoComponent;
  props: VideoProps;
  theme: Partial<Theme>;
};

/**
 * Every video is registered here, one import and one entry per video. The id
 * is what the render workflow passes to `remotion render`.
 *
 * Resolution and fps come from each video's own props, so changing them never
 * requires rewriting the animation.
 */
const entries: Entry[] = [
  {
    id: templateVideo.remotionId,
    component: Video,
    props: templateVideo.props,
    theme: templateVideo.theme,
  },
  {
    id: narutoHandSignsVideo.remotionId,
    component: NarutoHandSigns,
    props: narutoHandSignsVideo.props,
    theme: narutoHandSignsVideo.theme,
  },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {entries.map((entry) => {
        const parsed = VideoPropsSchema.parse(entry.props);
        const {width, height} = dimensionsFor(parsed.format, parsed.resolution);
        return (
          <Composition
            key={entry.id}
            id={entry.id}
            component={entry.component}
            durationInFrames={Math.max(1, totalFrames(parsed, fpsOf(parsed)))}
            fps={fpsOf(parsed)}
            width={width}
            height={height}
            defaultProps={{props: parsed, theme: entry.theme}}
          />
        );
      })}
    </>
  );
};
