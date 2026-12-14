import {z } from "zod";

/**
 * One video = one props object. Every scene's length is derived from real
 * narration audio, so retiming a video means changing one number per scene.
 */
export const SceneSchema = z.object({
  /** Folder name under public/vo/<video>/ for this scene's narration. */
  id: z.string(),
  /** Spoken line. Captions are built from this, split by the scene's timing. */
  narration: z.string(),
  /** Optional SFX file name under public/sfx, e.g. "whoosh-01.mp3". */
  sfx: z.string().optional(),
  /** Headline shown on screen for this scene. Keep it under ~6 words. */
  title: z.string(),
  /** Supporting line, small type. Optional. */
  subtitle: z.string().optional(),
  /**
   * Seconds this scene holds. Measure the narration file and round up to an
   * eighth of a second; the extra tail is breathing room.
   */
  seconds: z.number(),
});

export const VideoPropsSchema = z.object({
  /** Matches the folder under src/videos/. Used for artifact naming. */
  slug: z.string(),
  title: z.string(),
  language: z.enum(["bn", "hi", "en"]),
  /** "vertical" short or "horizontal" wide. */
  format: z.enum(["vertical", "horizontal"]).default("vertical"),
  /**
   * Short side of the frame. 1080p vertical is 1080x1920, 720p vertical is
   * 720x1280, and so on. Set it per video; nothing else needs to change.
   */
  resolution: z.enum(["480p", "720p", "1080p"]).default("1080p"),
  /** Frames per second. 30 is the default; 60 or 120 are allowed. */
  fps: z.number().int().min(24).max(120).default(30),
  /** Background music under public/music. Optional. */
  music: z.string().optional(),
  /** Music ducked to this gain while narration plays. */
  musicGain: z.number().default(0.12),
  scenes: z.array(SceneSchema).min(1),
});

export type SceneProps = z.infer<typeof SceneSchema>;
export type VideoProps = z.infer<typeof VideoPropsSchema>;

export const DEFAULT_FPS = 30;

export const fpsOf = (props: VideoProps) => props.fps ?? DEFAULT_FPS;

export const sceneFrames = (scene: SceneProps, fps: number) =>
  Math.max(1, Math.ceil(scene.seconds * fps));

export const totalFrames = (props: VideoProps, fps = fpsOf(props)) =>
  props.scenes.reduce((sum, scene) => sum + sceneFrames(scene, fps), 0);

/** Frame at which a scene starts, so audio and captions stay in sync. */
export const sceneStart = (props: VideoProps, index: number, fps = fpsOf(props)) =>
  props.scenes
    .slice(0, index)
    .reduce((sum, scene) => sum + sceneFrames(scene, fps), 0);

const SHORT_SIDE = { "480p": 480, "720p": 720, "1080p": 1080 } as const;

/**
 * Vertical frames are taller than they are wide, so the resolution names the
 * width there. Both sides are kept even, which h264 wants.
 */
export const dimensionsFor = (
  format: VideoProps["format"],
  resolution: VideoProps["resolution"],
) => {
  const short = SHORT_SIDE[resolution];
  const long = Math.round((short * 16) / 9 / 2) * 2;
  return format === "horizontal"
    ? { width: long, height: short }
    : { width: short, height: long };
};
