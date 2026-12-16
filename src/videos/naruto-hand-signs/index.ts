import type {VideoProps} from "../../schema";
import propsJson from "./props.json";
import themeJson from "./theme.json";
import type {Theme} from "../../theme";

export const video: {
  props: VideoProps;
  theme: Partial<Theme>;
  remotionId: string;
} = {
  props: propsJson as VideoProps,
  theme: themeJson,
  remotionId: "NarutoHandSigns",
};
