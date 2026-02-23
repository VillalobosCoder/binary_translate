import type { ModeType } from "../types/mode-type";
import { binaryToText, decimalToText, hexToText, textToBinary, textToDecimal, textToHex } from "./conversions-methods";

export function Convert(
  text: string,
  fromMode: ModeType,
  toMode: ModeType,
): string {
  if (!text) return "";

  try {
    let plainText = text.trim();

    switch (fromMode) {
      case "binary":
        plainText = binaryToText(text);
        break;
      case "decimal":
        plainText = decimalToText(text);
        break;
      case "hexadecimal":
        plainText = hexToText(text);
        break;
      case "text":
        plainText = text;
        break;
    }

    switch (toMode) {
      case "text":
        return plainText;
      case "binary":
        return textToBinary(plainText);
      case "decimal":
        return textToDecimal(plainText);
      case "hexadecimal":
        return textToHex(plainText);
    }
  } catch (e) {
    return "Hubo un error en la conversión.";
  }
}
