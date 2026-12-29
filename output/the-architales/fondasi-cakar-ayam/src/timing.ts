import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import { createTiming } from "./kit/timing";

export const { at, sceneClock, sceneKeys, pop, ramp, stride } = createTiming(spec, words);
