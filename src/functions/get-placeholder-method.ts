export function GetPlaceholderMethod(mode: string): string {
  switch (mode) {
    case "text":
      return "Input text here...";
    case "binary":
      return "Input binary here...";
    case "hexadecimal":
      return "Input hexadecimal here...";
    case "decimal":
      return "Input decimal here...";
    default:
      return "";
  }
}
