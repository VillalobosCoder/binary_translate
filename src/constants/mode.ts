import type { ModeType } from "../types/mode-type";

export const MODES: { value: ModeType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'binary', label: 'Binary' },
  { value: 'decimal', label: 'Decimal' },
  { value: 'hexadecimal', label: 'Hexadecimal' },
];