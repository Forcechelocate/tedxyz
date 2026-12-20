// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Robot } from './index.js';
export declare const JELLY_BOTS: readonly Robot[];
export declare const PLUSH: readonly Robot[];
export declare const stitchedEyes: Record<Robot['eyes'], string>;
export declare function plushArt(robot: Robot, id: string, details: string, ink: string): string;
