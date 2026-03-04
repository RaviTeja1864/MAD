let data = [
  "Vinay",
  10,
  true,
  { tech: "JS" },
  function () {
    console.log("Hello");
  }
];

console.log(data[0]);       
console.log(data[3].tech);  

data[4]();
