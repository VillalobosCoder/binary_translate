export function textToBinary(text: string): string {
  return text
    .split("")
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");
}

export function binaryToText(binary: string): string {
  return binary
    .replace(/\s+/g, " ")
    .split(" ")
    .map((bin) => String.fromCharCode(parseInt(bin, 2)))
    .join("");
}

export function textToDecimal(text: string): string {
  return text
    .split("")
    .map((char) => char.charCodeAt(0).toString(10))
    .join(" ");
}

export function decimalToText(decimal: string): string {
  return decimal
    .replace(/\s+/g, " ")
    .split(" ")
    .map((dec) => String.fromCharCode(parseInt(dec, 10)))
    .join("");
}

export function textToHex(text: string): string {
  return text
    .split("")
    .map((char) =>
      char.charCodeAt(0).toString(16).padStart(2, "0").toUpperCase(),
    )
    .join(" ");
}

export function hexToText(hex: string): string {
  return hex
    .replace(/\s+/g, " ")
    .split(" ")
    .map((hex) => String.fromCharCode(parseInt(hex, 16)))
    .join("");
}
