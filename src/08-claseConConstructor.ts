class Car {
  make: string = "[make]";

  constructor(make: string) {
    this.make = make;
  }

  drive(): string {
    return `Driving a ${this.make}`;
  }
}

const car = new Car("Audi");

console.log(car.drive());
