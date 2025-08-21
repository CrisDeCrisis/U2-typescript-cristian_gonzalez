enum Color {
  "Red",
  "Green",
  "Blue",
}

function pintar(color: Color): string {
  return `Use color ${color}`;
}

console.log(pintar(2));
