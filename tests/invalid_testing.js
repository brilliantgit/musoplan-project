const Guitarist = require("../musicians/Guitarist");
const Bassist = require("../musicians/Bassist");
const Troupe = require("../models/Troupe");

console.log("IT-01: Name shorter than 3 characters");

const shortName = "ab";
console.log(shortName.length >= 3 ? "Accepted" : "Rejected");

console.log("\nIT-02: Name longer than 30 characters");

const longName = "abcdefghijklmnopqrstuvwxyzabcdef";
console.log(longName.length <= 30 ? "Accepted" : "Rejected");

console.log("\nIT-03: Negative years playing");

const yearsPlaying = -1;
console.log(yearsPlaying >= 0 ? "Accepted" : "Rejected");

console.log("\nIT-04: Hourly rate = 50");

const troupe = new Troupe("ABC Band", "rock", 2);
const guitarist = new Guitarist("Tom", 3, 50);

console.log(troupe.addMusician(guitarist) ? "Accepted" : "Rejected");

console.log("\nIT-05: Invalid genre");

console.log(
  troupe.isValidGenre("country") ? "Accepted" : "Rejected"
);

console.log("\nIT-06: Sixth musician");

const testTroupe = new Troupe("ABC Band", "rock", 2);

testTroupe.addMusician(new Guitarist("A", 5, 60));
testTroupe.addMusician(new Bassist("B", 5, 60));
testTroupe.addMusician(new Guitarist("C", 5, 60));
testTroupe.addMusician(new Bassist("D", 5, 60));
testTroupe.addMusician(new Guitarist("E", 5, 60));

const sixthResult =
  testTroupe.addMusician(new Bassist("F", 5, 60));

console.log(sixthResult ? "Accepted" : "Rejected");