import type {VideoProps} from "../../schema";
import type {Theme} from "../../theme";
import propsJson from "./props.json";
import themeJson from "./theme.json";

export const video: {
  props: VideoProps;
  theme: Partial<Theme>;
  remotionId: string;
} = {
  props: propsJson as VideoProps,
  theme: themeJson,
  remotionId: "ChiliAlert",
};
