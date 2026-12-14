import { Config } from "@remotion/cli/config";

// h264 at high CRF keeps a 1080p short well under 100 MB while staying crisp
// enough for YouTube after its own re-encode.
Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setCrf(18);
Config.setOverwriteOutput(true);
Config.setConcurrency(2);
