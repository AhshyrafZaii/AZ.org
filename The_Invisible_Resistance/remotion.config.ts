// Remotion CLI configuration. The single authoritative timeline is the
// <Composition id="InvisibleResistance"> registered in src/Root.tsx.
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setCrf(16);
Config.setPixelFormat('yuv420p');
// Software WebGL inside headless Chromium (no GPU in the render container).
Config.setChromiumOpenGlRenderer('swangle');
Config.setConcurrency(3);
