export type P = number[];
export type Ctx = { sport: string; t: number; it: number; wave: number; lean: number; beat: number; tight?: boolean; push: (s: number) => void; glow: (g: number) => void };
export const N: number; export const M: number;
export const SIGN: Record<string, { time: number; run: (p: number | null, c: Ctx) => (P[] | null)[] }>;
export const MOVE: Record<string, { time: number; sign?: boolean; run: (p: number, c: Ctx) => (P[] | null)[] }>;
export const FACE: Record<string, (c: Ctx) => (P[] | null)[]>;
export const REST: Record<string, (c: Ctx) => (P[] | null)[]>;
export function stroke(p: P[]): string; export function dot(x: number, y: number): P[];
