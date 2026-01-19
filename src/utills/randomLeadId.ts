export function generateRandomLeadId() {
  const randomNumber = Math.floor(Math.random() * 9000000) + 1000000;
  return `L-${randomNumber}`;
}