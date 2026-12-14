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

type Entry = {
  id: string;
  props: VideoProps;
  theme: Partial<Theme>;
};

/**
 * Every video is registered here, one import and one entry per video. The id
 * is what the render workflow passes to `remotion render`.
 *
 * Resolution and fps come from the video's own props, so asking for a 720p or
 * 120 fps cut of a video is a props change, not a code change.
 */
const entries: Entry[] = [
  {
    id: templateVideo.remotionId,
    props: templateVideo.props,
    theme: templateVideo.theme,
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
            component={Video}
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
