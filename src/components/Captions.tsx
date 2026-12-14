import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import type {VideoProps} from "../schema";
import type {Theme} from "../theme";

/**
 * Captions burned into the video, driven by the scene list rather than a
 * separate cue file so they cannot drift from the narration. Lines are kept
 * short; each scene's narration is one caption and gets the scene's full
 * duration.
 */
export const Captions: React.FC<{
  props: VideoProps;
  theme: Theme;
}> = ({props, theme}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Rebuild the same offsets the scene track uses.
  let offset = 0;
  let current = 0;
  for (let i = 0; i < props.scenes.length; i += 1) {
    const frames = Math.ceil(props.scenes[i].seconds * 30);
    if (frame >= offset && frame < offset + frames) {
      current = i;
      break;
    }
    offset += frames;
  }

  const text = props.scenes[current]?.narration ?? "";
  if (!text) return null;

  // Fade each caption in and out so it does not jar against the picture.
  const local = frame - offset;
  const sceneLen = Math.ceil(props.scenes[current].seconds * 30);
  const alpha = interpolate(
    local,
    [0, 8, sceneLen - 8, sceneLen],
    [0, 1, 1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: Math.round(durationInFrames > 0 ? 210 : 210),
      }}
    >
      <div
        style={{
          maxWidth: "78%",
          padding: "22px 34px",
          borderRadius: 18,
          background: `${theme.ink}dd`,
          color: theme.ground,
          fontSize: 40,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: "center",
          opacity: alpha,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
