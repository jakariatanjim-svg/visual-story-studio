import { z } from "zod";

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
  /** Background music under public/music. Optional. */
  music: z.string().optional(),
  /** Music ducked to this gain while narration plays. */
  musicGain: z.number().default(0.12),
  scenes: z.array(SceneSchema).min(1),
});

export type SceneProps = z.infer<typeof SceneSchema>;
export type VideoProps = z.infer<typeof VideoPropsSchema>;

export const FPS = 30;

export const sceneFrames = (scene: SceneProps) => Math.ceil(scene.seconds * FPS);

export const totalFrames = (props: VideoProps) =>
  props.scenes.reduce((sum, scene) => sum + sceneFrames(scene), 0);

/** Frame at which a scene starts, so audio and captions stay in sync. */
export const sceneStart = (props: VideoProps, index: number) =>
  props.scenes
    .slice(0, index)
    .reduce((sum, scene) => sum + sceneFrames(scene), 0);
