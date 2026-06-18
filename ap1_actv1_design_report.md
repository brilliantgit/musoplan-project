# MusoPlan Design Report

**Project:** MusoPlan  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation  
**Programming Language:** JavaScript  

## 1. Introduction

MusoPlan is a software solution designed for Globex Corporation’s music management team. The purpose of the application is to help model and predict the success of elite musicians when they are deployed as a troupe. The program will assist users by calculating deployment costs, checking musician availability, and producing useful outputs for decision-making.

## 2. Class Descriptions

### 2.1 Musician Class

The `Musician` class will store general information about a musician.

#### Data

- Name
- Instrument or role
- Skill level
- Availability
- Performance fee

#### Behaviours

- Display musician details
- Check availability
- Update musician information

#### Inheritance

The `Musician` class will act as a parent class for more specific musician types, such as `EliteMusician`.

---

### 2.2 EliteMusician Class

The `EliteMusician` class will inherit from the `Musician` class. It will represent musicians who have elite status and may have additional costs or higher performance ratings.

#### Data

- Name
- Instrument or role
- Skill level
- Availability
- Performance fee
- Elite ranking
- Additional premium cost

#### Behaviours

- Display elite musician details
- Calculate adjusted performance cost
- Check if the musician is suitable for elite deployment

#### Inheritance

The `EliteMusician` class inherits from the `Musician` class.

---

### 2.3 Troupe Class

The `Troupe` class will represent a group of musicians selected for deployment.

#### Data

- Troupe name
- List of musicians
- Deployment location
- Budget

#### Behaviours

- Add musician to troupe
- Remove musician from troupe
- Display troupe members
- Calculate total troupe cost

#### Class Relationships

The `Troupe` class contains multiple `Musician` or `EliteMusician` objects. This is an example of object aggregation.

---

### 2.4 Deployment Class

The `Deployment` class will manage information about a planned musician deployment.

#### Data

- Deployment location
- Travel cost
- Accommodation cost
- Deployment date
- Troupe assigned

#### Behaviours

- Display deployment details
- Calculate deployment costs
- Check if deployment is within budget

#### Class Relationships

The `Deployment` class contains a `Troupe` object. This means a deployment is linked to a selected group of musicians.

---

### 2.5 CostCalculator Class

The `CostCalculator` class will be responsible for calculating costs.

#### Data

- Performance fees
- Travel costs
- Accommodation costs
- Additional elite musician costs

#### Behaviours

- Calculate individual musician cost
- Calculate total troupe cost
- Compare total cost against budget
- Return cost recommendation

#### Class Relationships

The `CostCalculator` class uses information from `Musician`, `EliteMusician`, `Troupe`, and `Deployment` objects.

## 3. Class Relationships

The MusoPlan application will use object-oriented programming relationships.

### Inheritance

The `EliteMusician` class inherits from the `Musician` class because elite musicians share general musician details but also have additional elite-specific information.

Example:

```js
class EliteMusician extends Musician {
}
Aggregation
The Troupe class contains multiple musician objects. This is object aggregation because a troupe is made up of musicians.
Example:
class Troupe {
  constructor(name) {
    this.name = name;
    this.musicians = [];
  }
}
4. Program Inputs
Users will input data through the program interface or command line prompts.
The required inputs include:
•	Musician name 
•	Instrument or role 
•	Skill level 
•	Availability 
•	Performance fee 
•	Travel cost 
•	Accommodation cost 
•	Deployment location 
•	Budget amount 
5. Program Outputs
The program will produce the following outputs:
•	Musician details 
•	List of available musicians 
•	Troupe member list 
•	Individual cost breakdown 
•	Total troupe deployment cost 
•	Budget comparison 
•	Recommendation message 
Example output:
Troupe Name: Elite Strings
Total Deployment Cost: $8,500
Budget: $10,000
Result: Deployment is within budget.
6. Sequence, Selection and Iteration
Sequence
The program will follow a logical order:
1.	Collect musician details 
2.	Create musician objects 
3.	Add musicians to a troupe 
4.	Enter deployment details 
5.	Calculate costs 
6.	Display results 
Selection
Selection will be used through conditional statements.
Example:
if (totalCost <= budget) {
  console.log("Deployment is within budget.");
} else {
  console.log("Deployment exceeds budget.");
}
Iteration
Loops will be used to process multiple musicians.
Example:
for (let musician of troupe.musicians) {
  console.log(musician.name);
}
7. Organisational Requirements
The project will follow Globex Corporation’s organisational requirements by:
•	Using version control 
•	Saving documentation in the project repository 
•	Writing clear and readable code 
•	Using meaningful file names 
•	Documenting requirements and decisions 
•	Maintaining accurate meeting minutes 
•	Following object-oriented programming principles 
8. Evaluation of Design
The proposed design meets the stated requirements because it includes:
•	Relevant classes 
•	Class inheritance 
•	Object aggregation 
•	Program inputs and outputs 
•	Loops for repeated actions 
•	Conditional logic for decision-making 
•	Clear documentation for future development 
The design is suitable for a small custom software project and supports the music management team’s need to estimate deployment costs and make informed decisions.
