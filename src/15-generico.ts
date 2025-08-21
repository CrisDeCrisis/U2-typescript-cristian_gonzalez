function identity<T>(value: T): T {
  return value;
}

console.log(identity<string>("Cristian"));
console.log(identity<number>(123));
console.log(identity<boolean>(true));
