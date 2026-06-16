const Guitarist = require("../musicians/Guitarist");
const Troupe = require("../models/Troupe");

console.log("=================================");
console.log("D-01 Hourly Rate Validation");
console.log("=================================");

const troupe1 = new Troupe("ABC Band", "rock", 2);
const guitarist1 = new Guitarist("Tom", 3, 50);

const result1 = troupe1.addMusician(guitarist1);

console.log(result1 ? "Defect still exists" : "Defect fixed");

console.log("\n=================================");
console.log("D-02 Genre Validation");
console.log("=================================");

const troupe2 = new Troupe("ABC Band", "country", 2);

console.log(
  troupe2.isValidGenre("country")
    ? "Defect still exists"
    : "Defect fixed"
);

console.log("\n=================================");
console.log("D-03 Name Length Validation");
console.log("=================================");

const shortName = "ab";
const longName = "abcdefghijklmnopqrstuvwxyzabcdef";

const troupe3 = new Troupe("ABC Band", "rock", 2);

console.log(
  troupe3.isValidName(shortName)
    ? "Defect still exists"
    : "Defect fixed"
);

console.log(
  troupe3.isValidName(longName)
    ? "Defect still exists"
    : "Defect fixed"
);