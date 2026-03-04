class Parent {
  constructor(name) {
    this.name = name;
  }

  display() {
    console.log("Parent:", this.name);
  }
}

class Child extends Parent {
  constructor(name, age) {
    super(name); // calls parent constructor
    this.age = age;
  }

  display() {
    super.display(); // calls parent method
    console.log("Age:", this.age);
  }
}

const ch = new Child("Vinay", 20);
ch.display();
