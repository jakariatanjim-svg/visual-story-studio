import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {SceneProps} from "../schema";
import type {Theme} from "../theme";

/**
 * A scene is one idea. The subject sits large in the frame; the title is the
 * only chrome and it enters with the idea. No step numbers, no corner tags.
 */
export const Scene: React.FC<{
  scene: SceneProps;
  theme: Theme;
  index: number;
  total: number;
}> = ({scene, theme, index}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps, width} = useVideoConfig();

  // Every size is relative to the frame so a 480p and a 1080p video look the
  // same, only sharper.
  const scale = width / 1080;

  // Motion never stops: the ground drifts the whole scene, so a held shot
  // still feels alive without anything entering or leaving.
  const drift = interpolate(frame, [0, durationInFrames], [0, -14], {
    extrapolateRight: "clamp",
  });

  // The title snaps in over the first half second, then holds. Tied to fps so
  // 60 and 120 fps keep the same wall-clock feel.
  const enterFrames = Math.round(fps * 0.45);
  const enter = interpolate(frame, [0, enterFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: theme.ground, overflow: "hidden"}}>
      <div
        style={{
          position: "absolute",
          inset: -40 * scale,
          background: `radial-gradient(circle at ${30 + index * 2}% ${40 + drift}%, ${theme.accent}22, transparent 62%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: 96 * scale,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          gap: 20 * scale,
        }}
      >
        <div
          style={{
            color: theme.ink,
            fontSize: 92 * scale,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: -1 * scale,
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24 * scale}px)`,
            maxWidth: "90%",
          }}
        >
          {scene.title}
        </div>
        {scene.subtitle ? (
          <div
            style={{
              color: theme.muted,
              fontSize: 40 * scale,
              fontWeight: 500,
              lineHeight: 1.35,
              opacity: enter * 0.9,
              maxWidth: "80%",
            }}
          >
            {scene.subtitle}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
