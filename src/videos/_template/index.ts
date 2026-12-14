import type {VideoProps} from "../../schema";
import propsJson from "./props.json";
import themeJson from "./theme.json";
import type {Theme} from "../../theme";

/**
 * A video folder is just data plus a small descriptor. Registration happens in
 * src/Root.tsx; keeping the descriptor here means the Root file only grows by
 * one import per video.
 */
export const video: {
  props: VideoProps;
  theme: Partial<Theme>;
  remotionId: string;
} = {
  props: propsJson as VideoProps,
  theme: themeJson,
  remotionId: "Template",
};
