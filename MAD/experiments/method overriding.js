class Parent {
  show() {
    console.log("Parent method");
  }
}

class Child extends Parent {
  show() {
    console.log("Child method");
  }
}

const obj = new Child();
obj.show(); // Child method
