class Laptop {
  constructor(brand, price) {
    this.brand = brand;
    this.price = price;
  }
}

const l2 = new Laptop("Dell", 70000);
console.log(l2.brand, l2.price);
