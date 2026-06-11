const Guitarist = require("./musicians/Guitarist");
const Bassist = require("./musicians/Bassist");
const Percussionist = require("./musicians/Percussionist");
const Flautist = require("./musicians/Flautist");
const Troupe = require("./models/Troupe");

const {
  readFromFile,
  writeToFile
} = require("./utils/FileHandler");

console.log("Welcome to MusoPlan");

// Read troupe names from file
const troupeNames = readFromFile("./data/troupeNames.txt");
console.log("Available troupe names:");
console.log(troupeNames);

// Create musicians
const guitarist = new Guitarist("Jimmy", 5, 60);
const bassist = new Bassist("Kevin", 7, 55);
const percussionist = new Percussionist("Mike", 10, 70);
const flautist = new Flautist("Sarah", 4, 65);

// Create troupe
const troupe = new Troupe("ABC Rock Band", "rock", 2);

// Validate troupe
if (
  troupe.isValidName(troupe.name) &&
  troupe.isValidGenre(troupe.genre) &&
  troupe.isValidDuration(troupe.minimumDuration)
) {
  console.log("Troupe details are valid.");
} else {
  console.log("Troupe details are invalid.");
}

// Add musicians to troupe
troupe.addMusician(guitarist);
troupe.addMusician(bassist);
troupe.addMusician(percussionist);
troupe.addMusician(flautist);

// Demonstrate loop
let count = 0;

while (count < troupe.musicians.length) {
  console.log(`Musician ${count + 1} added successfully.`);
  count++;
}

// Display summary and detailed descriptions
console.log(troupe.summaryDescription());
console.log(troupe.detailedDescription());

// Calculate deployment cost
const deploymentHours = 3;

console.log(
  `Deployment Cost for ${deploymentHours} hours: $${troupe.calculateDeploymentCost(deploymentHours)}`
);

// Write troupe details to file
writeToFile(
  "./data/troupeOutput.txt",
  troupe.detailedDescription()
);

console.log("Troupe output has been written to ./data/troupeOutput.txt");