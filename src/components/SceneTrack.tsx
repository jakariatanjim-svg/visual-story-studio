import React from "react";
import {Sequence} from "remotion";
import type {SceneProps} from "../schema";
import {FPS, sceneFrames} from "../schema";
import type {Theme} from "../theme";
import {Scene} from "./Scene";

/**
 * Maps scene data onto timed sequences. Timing comes from the same `seconds`
 * values as the narration files, so picture and voice cannot drift apart.
 */
export const SceneTrack: React.FC<{
  scenes: SceneProps[];
  theme: Theme;
}> = ({scenes, theme}) => {
  let offset = 0;
  return (
    <>
      {scenes.map((scene, index) => {
        const frames = sceneFrames(scene);
        const from = offset;
        offset += frames;
        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={frames}
            name={`${String(index + 1).padStart(2, "0")} ${scene.title}`}
          >
            <Scene scene={scene} theme={theme} index={index} total={scenes.length} />
          </Sequence>
        );
      })}
    </>
  );
};

export const fps = FPS;
