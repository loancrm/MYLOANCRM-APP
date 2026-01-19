export function generateRandomNumberString() {
  const prefix = "U-";
  const randomNumber = Math.floor(1000000 + Math.random() * 9000000);
  return prefix + randomNumber;
}
