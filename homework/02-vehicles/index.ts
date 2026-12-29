// Task 2: vehicles
// A child class changes how one method works.
//
// - Car and Bike extend Vehicle.
// - Car.faster() adds 30 to speed.
// - Bike keeps the parent faster(). Its info() returns the parent text plus " (bike)".
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Opel: 60 km/h
// Trek: 10 km/h (bike)

class Vehicle {
  constructor(public brand: string, protected speed: number = 0) {}

  faster(): void {
    this.speed += 10;
  }

  info(): string {
    return `${this.brand}: ${this.speed} km/h`;
  }
}

// Write the classes Car and Bike here.
class Car extends Vehicle {
  
  override faster(): void {
    this.speed += 30;
  }
}

class Bike extends Vehicle {

  override info(): string {
    return super.info() + " (bike)";
  }
}

const car = new Car("Opel");
const bike = new Bike("Trek");

car.faster();
car.faster();
bike.faster();

console.log(car.info());
console.log(bike.info());
