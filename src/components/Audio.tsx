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
import {sceneFrames, type VideoProps} from "../schema";

/**
 * Narration track. Each scene's narration starts exactly where its scene
 * starts, which is why scene seconds are measured from the real audio file
 * rather than estimated.
 */
export const Narration: React.FC<{
  videoSlug: string;
  props: VideoProps;
  fps: number;
}> = ({videoSlug, props, fps}) => {
  let offset = 0;
  return (
    <>
      {props.scenes.map((scene) => {
        const from = offset;
        const frames = sceneFrames(scene, fps);
        offset += frames;
        return (
          <Sequence key={`vo-${scene.id}`} from={from} durationInFrames={frames}>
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
  const {durationInFrames, fps} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, Math.round(fps * 0.8)], [0, gain], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - Math.round(fps * 1.2), durationInFrames],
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
