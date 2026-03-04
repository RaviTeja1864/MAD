class Vehicle {
  move() {
    console.log("Vehicle moves");
  }
}

class Bike extends Vehicle {
  type() {
    console.log("Bike");
  }
}

class Car extends Vehicle {
  type() {
    console.log("Car");
  }
}

const b = new Bike();
const c = new Car();

b.move();
c.move();
