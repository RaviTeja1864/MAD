function Car(brand) {
  this.brand = brand;
}

Car.prototype.start = function () {
  console.log(this.brand + " car started");
};

const car1 = new Car("Tesla");
car1.start(); // Tesla car started
