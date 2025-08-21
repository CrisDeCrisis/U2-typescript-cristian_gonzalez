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

class ElectricCar extends Car {
  batteryLife: number;

  constructor(make: string, batteryLife: number) {
    super(make);
    this.batteryLife = batteryLife;
  }

  charge(): string {
    return "The car is charging";
  }
}
