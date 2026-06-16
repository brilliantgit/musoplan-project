
const Bassist = require("../musicians/Bassist");
const Guitarist = require("../musicians/Guitarist");
const Percussionist = require("../musicians/Percussionist");
const Flautist = require("../musicians/Flautist");
const Troupe = require("../models/Troupe");

const {
  readFromFile,
  writeToFile
} = require("../utils/FileHandler");

console.log("=================================");
console.log("MT-01 Create Musician");
console.log("=================================");

const bassist = new Bassist("Tom Cat", 5, 55);
console.log(bassist);

console.log("\n=================================");
console.log("MT-02 Create Troupe");
console.log("=================================");

const troupe = new Troupe("ABC Band", "rock", 2);
console.log(troupe);

console.log("\n=================================");
console.log("MT-03 Add Musician to Troupe");
console.log("=================================");

troupe.addMusician(bassist);
console.log("Number of musicians:", troupe.musicians.length);

console.log("\n=================================");
console.log("MT-04 Summary Description");
console.log("=================================");

console.log(troupe.summaryDescription());

console.log("\n=================================");
console.log("MT-05 Detailed Description");
console.log("=================================");

console.log(troupe.detailedDescription());

console.log("\n=================================");
console.log("MT-06 Calculate Deployment Cost");
console.log("=================================");

const guitarist = new Guitarist("Jimmy", 5, 60);

const testTroupe = new Troupe("Deployment Test", "rock", 2);

testTroupe.addMusician(guitarist);
testTroupe.addMusician(bassist);

console.log(
  "Deployment Cost (3 hours):",
  testTroupe.calculateDeploymentCost(3)
);

console.log("\n=================================");
console.log("MT-07 Read Troupe Names File");
console.log("=================================");

const troupeNames = readFromFile("../data/troupeNames.txt");
console.log(troupeNames);

console.log("\n=================================");
console.log("MT-08 Write Troupe Output File");
console.log("=================================");

writeToFile(
  "../data/troupeOutput.txt",
  testTroupe.detailedDescription()
);

console.log("troupeOutput.txt created successfully");

