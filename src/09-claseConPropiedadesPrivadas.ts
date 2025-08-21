class Car {
  private make: string = "[make]";

  constructor(make: string) {
    this.make = make;
  }

  getMake(): string {
    return this.make;
  }

  drive(): string {
    return `Driving a ${this.make}`;
  }
}

const car = new Car("Audi");

console.log(car.getMake());
