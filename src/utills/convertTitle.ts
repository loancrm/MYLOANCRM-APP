 export function convertToTitle(text:any) {
  if (!text) return "";

  return text
    .replace(/([A-Z])/g, " $1")   // add space before capital letters
    .replace(/^./, (str:any) => str.toUpperCase()) // capitalize first letter
    .trim();
}