import React from "react";
import {Composition} from "remotion";
import {VideoPropsSchema, FPS, totalFrames, type VideoProps} from "./schema";
import {Video} from "./components/Video";
import type {Theme} from "./theme";
import {video as templateVideo} from "./videos/_template";

type Entry = {
  id: string;
  props: VideoProps;
  theme: Partial<Theme>;
};

/**
 * Every video is registered here, one import and one entry per video. The
 * id is what the render workflow passes to `remotion render`.
 */
const entries: Entry[] = [
  {
    id: templateVideo.remotionId,
    props: templateVideo.props,
    theme: templateVideo.theme,
  },
];

const dimensions = (format: VideoProps["format"]) =>
  format === "horizontal"
    ? {width: 1920, height: 1080}
    : {width: 1080, height: 1920};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {entries.map((entry) => {
        const parsed = VideoPropsSchema.parse(entry.props);
        const {width, height} = dimensions(parsed.format);
        return (
          <Composition
            key={entry.id}
            id={entry.id}
            component={Video}
            durationInFrames={Math.max(30, totalFrames(parsed))}
            fps={FPS}
            width={width}
            height={height}
            defaultProps={{props: parsed, theme: entry.theme}}
            schema={undefined}
          />
        );
      })}
    </>
  );
};
