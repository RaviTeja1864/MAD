let student = {
  name: "Vinay",
  age: 20,
  display: function () {
    console.log("Student Name:", this.name);
  }
};

student.display();
