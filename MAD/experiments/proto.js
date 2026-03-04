const person = {
  greet() {
    console.log("Hello from person");
  }
};

const student = {
  name: "Vinay"
};

// linking prototype
student.__proto__ = person;

student.greet(); // Hello from person
