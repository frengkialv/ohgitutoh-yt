import {useVideoConfig} from 'remotion';

// Tempo of the whole video. The narration files in public/narasi/kopi-luwak/ were
// time-stretched by this factor (ffmpeg atempo, pitch preserved), so every
// animation timing is scaled by the same factor to stay in sync with the voice.
export const SPEED = 1.5;

// "Frames per scene-second": all timings in the scenes are written as
// `seconds * fps`, so dividing fps by SPEED makes everything play SPEED× faster.
export const useSceneFps = () => useVideoConfig().fps / SPEED;

