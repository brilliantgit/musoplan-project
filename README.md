# MusoPlan

## Description

MusoPlan is a command-line Node.js application developed for Globex Corporation. The application manages musician troupes, calculates deployment costs, reads troupe names from a file, and writes troupe details to an output file.

## Features

- Create musicians
- Create troupes
- Add musicians to troupes
- Calculate troupe hourly rates
- Calculate deployment costs
- Display summary descriptions
- Display detailed descriptions
- Read troupe names from a file
- Write troupe details to an output file
- Demonstrate Object-Oriented Programming (OOP)
- Demonstrate inheritance, aggregation, and polymorphism
- Include automated testing with Jest

## Setup Instructions

1. Install Node.js.
2. Open the project folder in VS Code or Git Bash.
3. Install project dependencies:

```bash
npm install
```

## Operating Instructions

Make sure you are inside the project folder:

```bash
cd musoplan-project
```

Run the application:

```bash
node main.js
```

The application will display troupe information and create the following output file:

```text
data/troupeOutput.txt
```

## Testing Instructions

Run automated tests using:

```bash
npm test
```

Alternatively, run Jest directly:

```bash
npx jest
```

You should see output similar to:

```text
PASS tests/troupe.test.js
```

## Project Structure

```text
musoplan-project/
│
├── main.js
├── package.json
├── README.md
├── musicians/
│   ├── Musician.js
│   ├── Guitarist.js
│   ├── Bassist.js
│   ├── Percussionist.js
│   └── Flautist.js
├── models/
│   └── Troupe.js
├── utils/
│   └── FileHandler.js
├── data/
│   ├── troupeNames.txt
│   └── troupeOutput.txt
└── tests/
    └── test_musoplan.js
```

## Programming Concepts Demonstrated

- Classes
- Objects
- Encapsulation
- Inheritance
- Aggregation
- Polymorphism
- Arrays
- Conditional Statements
- Loops
- File Handling
- Modular Design
- Unit Testing
- Git Version Control

## Git Workflow Used

Check repository status:

```bash
git status
```

Stage files:

```bash
git add .
```

Commit changes:

```bash
git commit -m "Develop MusoPlan application"
```

Create a development branch:

```bash
git checkout -b development
```

Merge development branch into main:

```bash
git checkout main
git merge development
```
## Project Purpose

The purpose of MusoPlan is to clearly demonstrate Object-Oriented Programming concepts and software testing practices using Node.js.

## Author

Johnson Akanbi

## Organisation

Globex Corporation