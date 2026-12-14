import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {sceneFrames, type VideoProps} from "../schema";
import {lineHeightFor, type Theme} from "../theme";

/**
 * Captions burned into the video, driven by the scene list rather than a
 * separate cue file so they cannot drift from the narration. One caption per
 * scene, holding for that scene's whole length.
 */
export const Captions: React.FC<{
  props: VideoProps;
  theme: Theme;
}> = ({props, theme}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const scale = width / 1080;

  // Rebuild the same offsets the scene track uses, with the video's own fps.
  let offset = 0;
  let current = 0;
  for (let i = 0; i < props.scenes.length; i += 1) {
    const frames = sceneFrames(props.scenes[i], fps);
    if (frame >= offset && frame < offset + frames) {
      current = i;
      break;
    }
    offset += frames;
  }

  const scene = props.scenes[current];
  if (!scene || !scene.narration) return null;

  const sceneLen = sceneFrames(scene, fps);
  const local = frame - offset;
  const fade = Math.round(fps * 0.25);
  const alpha = interpolate(
    local,
    [0, fade, Math.max(fade + 1, sceneLen - fade), sceneLen],
    [0, 1, 1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  // Keep captions clear of the bottom edge on both aspect ratios.
  const bottom = Math.round(height * 0.11);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: bottom,
      }}
    >
      <div
        style={{
          maxWidth: "78%",
          padding: `${22 * scale}px ${34 * scale}px`,
          borderRadius: 18 * scale,
          background: `${theme.ink}dd`,
          color: theme.ground,
          fontSize: 40 * scale,
          fontWeight: 600,
          lineHeight: lineHeightFor(props.language),
          textAlign: "center",
          opacity: alpha,
        }}
      >
        {scene.narration}
      </div>
    </AbsoluteFill>
  );
};
