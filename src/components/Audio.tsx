import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {SceneProps} from "../schema";
import {sceneFrames} from "../schema";

/**
 * Narration track. Each scene's narration starts exactly where its scene
 * starts, which is why scene seconds are measured from the real audio file
 * rather than estimated.
 */
export const Narration: React.FC<{
  videoSlug: string;
  scenes: SceneProps[];
}> = ({videoSlug, scenes}) => {
  let offset = 0;
  return (
    <>
      {scenes.map((scene) => {
        const from = offset;
        offset += sceneFrames(scene);
        return (
          <Sequence key={`vo-${scene.id}`} from={from} durationInFrames={sceneFrames(scene)}>
            <Audio src={staticFile(`vo/${videoSlug}/${scene.id}.mp3`)} />
          </Sequence>
        );
      })}
    </>
  );
};

/**
 * Music bed. Ducked under the voice with a linear gain rather than a sidechain
 * so the render stays deterministic.
 */
export const Music: React.FC<{
  file: string;
  gain: number;
}> = ({file, gain}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 24], [0, gain], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 36, durationInFrames],
    [gain, 0],
    {extrapolateLeft: "clamp"},
  );
  const volume = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill>
      <Audio src={staticFile(`music/${file}`)} volume={volume} loop />
    </AbsoluteFill>
  );
};
