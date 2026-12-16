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
import {ChiliAlert} from "./videos/chili-alert/ChiliAlert";
import {video as chiliAlertVideo} from "./videos/chili-alert";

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
    id: chiliAlertVideo.remotionId,
    component: ChiliAlert,
    props: chiliAlertVideo.props,
    theme: chiliAlertVideo.theme,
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
