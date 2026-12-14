import React from "react";
import {Sequence} from "remotion";
import {sceneFrames, type VideoProps} from "../schema";
import type {Theme} from "../theme";
import {Scene} from "./Scene";

/**
 * Maps scene data onto timed sequences. Timing comes from the same `seconds`
 * values as the narration files, so picture and voice cannot drift apart.
 */
export const SceneTrack: React.FC<{
  props: VideoProps;
  fps: number;
  theme: Theme;
}> = ({props, fps, theme}) => {
  let offset = 0;
  return (
    <>
      {props.scenes.map((scene, index) => {
        const frames = sceneFrames(scene, fps);
        const from = offset;
        offset += frames;
        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={frames}
            name={`${String(index + 1).padStart(2, "0")} ${scene.title}`}
          >
            <Scene
              scene={scene}
              theme={theme}
              index={index}
              total={props.scenes.length}
            />
          </Sequence>
        );
      })}
    </>
  );
};
