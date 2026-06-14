# MusoPlan Test Plan

**Project:** MusoPlan  
**Assessment Pack:** Assessment Pack 2  
**Activity:** Activity 2  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation  
**Programming Language:** JavaScript (Node.js)  
**Testing Tool:** Jest

# 1. Introduction

This test plan defines the testing approach for the MusoPlan application.

MusoPlan is a command-line Node.js application used to create musicians, create troupes, add musicians to troupes, calculate deployment costs, provide troupe descriptions, and perform file input/output operations.

The purpose of testing is to verify that the software satisfies user requirements, operates correctly, handles invalid inputs appropriately, and complies with Globex Corporation organisational requirements.

# 2. Scope of Testing

The scope of testing includes:

- Create musicians
- Create troupes
- Add musicians to troupes
- Generate summary descriptions
- Generate detailed descriptions
- Calculate deployment costs
- Read troupe names from a file
- Write troupe descriptions to a file
- Validate user input
- Handle invalid and malformed data

Testing will include:

- Base cases
- Boundary value cases
- Edge cases
- Negative test cases

# 3. Types of Testing Required

## 3.1 Automated Unit Testing

Automated unit testing will be performed using Jest.

Areas to be tested include:

- Musician creation
- Troupe creation
- Interesting fact methods
- Hourly rate calculations
- Deployment cost calculations
- Validation methods
- File handling functions

## 3.2 Manual Unit Testing

Manual testing will verify individual functions and features using step-by-step procedures.

## 3.3 Manual System Testing

System testing will verify complete workflows from the command-line application.

## 3.4 Invalid Input Testing

Invalid and malformed inputs will be tested to verify that the software handles errors correctly.

## 3.5 File Handling Testing

File operations will be tested to ensure troupe names can be read from files and troupe descriptions can be written to files.

# 4. Software Required for Testing

| Software | Purpose |
|-----------|----------|
| Node.js | Run the MusoPlan application |
| npm | Manage project packages |
| Jest | Automated testing |
| VS Code | Source code and test editing |
| Git | Version control |
| Git Bash | Command execution |
| Jest JUnit Reporter | Generate XML test reports |

# 5. Data Structures Required During Testing

| Data Structure | Purpose |
|---------------|----------|
| String | Musician names, troupe names, genres, instruments |
| Number | Years playing, hourly rate, duration, deployment hours |
| Boolean | Validation results |
| Array | Store musicians within a troupe |
| Object | Musician and troupe instances |
| Text File | Store troupe names and output descriptions |

## Example Data Structures

```javascript
const musicians = [];

const troupeNames = [
  "ABC Band",
  "Jazz Stars",
  "Rock Team"
];

const musician = {
  name: "Tom Cat",
  instrument: "Bassist",
  yearsPlaying: 5,
  hourlyRate: 55
};
```

# 6. Test Case Design Techniques

The following test case design techniques will be applied.

## 6.1 Equivalence Partitioning

Inputs are divided into valid and invalid groups.

Example:

- Hourly rate greater than 50 = valid
- Hourly rate less than or equal to 50 = invalid

## 6.2 Boundary Value Analysis

Testing values at the limits of valid ranges.

Examples:

- Name length: 2, 3, 30, 31 characters
- Minimum duration: 0.4, 0.5, 3.0, 3.1 hours

## 6.3 Negative Testing

Testing invalid and malformed inputs.

Examples:

- Invalid genre
- Invalid instrument
- Negative years playing

## 6.4 Base Case Testing

Testing normal expected usage with valid values.

Example:

- Create a valid musician
- Create a valid troupe

# 7. Industry Best Practices Applied

The test plan follows industry-standard testing practices:

- Traceability between requirements and test cases
- Clear and repeatable test instructions
- Testing of valid and invalid inputs
- Automated and manual testing
- Coverage reporting
- Defect identification and retesting
- Documentation of expected outcomes

# 8. Test Cases

## Test Case TC-01 – Create Musician (Valid Input)

**User Requirement Being Tested:** Create a musician

**Preconditions:**

- Application is available and running.

**Input Values:**

- Name: Tom Cat
- Instrument: Bassist
- Years Playing: 5
- Hourly Rate: 55

**Design Technique:**

- Base Case Testing
- Equivalence Partitioning

**Expected Outcome:**

- Musician is created successfully.
- Musician details are displayed.

**Postcondition:**

- Musician object exists in the program.

### Execution Steps

1. Run the application.
2. Create a musician.
3. Enter the values provided.
4. Confirm that the musician details are displayed successfully.

---

## Test Case TC-02 – Invalid Hourly Rate

**User Requirement Being Tested:** Hourly rate must be greater than 50.

**Input Values:**

- Name: Sam Ray
- Instrument: Guitarist
- Years Playing: 4
- Hourly Rate: 50

**Design Technique:**

- Boundary Value Analysis
- Negative Testing

**Expected Outcome:**

- Software rejects the musician.
- Error message is displayed.

**Postcondition:**

- Musician is not created.

### Execution Steps

1. Create a musician.
2. Enter hourly rate of 50.
3. Confirm that the software rejects the input.

---

## Test Case TC-03 – Create Troupe (Valid Input)

**User Requirement Being Tested:** Create a troupe.

**Input Values:**

- Name: ABC Band
- Genre: Rock
- Minimum Duration: 2

**Design Technique:**

- Base Case Testing

**Expected Outcome:**

- Troupe is created successfully.

### Execution Steps

1. Create a troupe.
2. Enter valid values.
3. Confirm that the troupe is created successfully.

---

## Test Case TC-04 – Invalid Genre

**User Requirement Being Tested:** Genre must be Rock, Jazz, or Pop.

**Input Values:**

- Name: Country Crew
- Genre: Country
- Minimum Duration: 2

**Design Technique:**

- Negative Testing
- Equivalence Partitioning

**Expected Outcome:**

- Error message displayed.
- Troupe is not created.

### Execution Steps

1. Create a troupe.
2. Enter "Country" as the genre.
3. Confirm that the software rejects the input.

---

## Test Case TC-05 – Add Musician to Troupe

**User Requirement Being Tested:** Add musician to troupe.

**Input Values:**

- Musician: Tom Cat
- Troupe: ABC Band

**Design Technique:**

- Base Case Testing

**Expected Outcome:**

- Musician is added successfully.

### Execution Steps

1. Create musician.
2. Create troupe.
3. Add musician to troupe.
4. Confirm success.

---

## Test Case TC-06 – Maximum Musicians in Troupe

**User Requirement Being Tested:** Troupe must contain no more than five musicians.

**Input Values:**

- Add a sixth musician to an existing troupe.

**Design Technique:**

- Boundary Value Analysis
- Negative Testing

**Expected Outcome:**

- Software rejects the sixth musician.

### Execution Steps

1. Create troupe.
2. Add five musicians.
3. Attempt to add a sixth musician.
4. Confirm error message is displayed.

---

## Test Case TC-07 – Summary Description

**User Requirement Being Tested:** Generate summary description.

**Input Values:**

- Troupe containing musicians.

**Design Technique:**

- Base Case Testing

**Expected Outcome:**

Summary includes:

- Troupe name
- Genre
- Minimum duration
- Hourly rate
- Instrument counts

---

## Test Case TC-08 – Detailed Description

**User Requirement Being Tested:** Generate detailed description.

**Input Values:**

- Existing troupe with musicians.

**Design Technique:**

- Base Case Testing

**Expected Outcome:**

Detailed description includes:

- Troupe summary
- Musician introductions
- Instrument facts

---

## Test Case TC-09 – Calculate Deployment Cost

**User Requirement Being Tested:** Calculate deployment cost.

**Input Values:**

- Hourly Rate: 110
- Hours: 3

**Design Technique:**

- Base Case Testing

**Expected Outcome:**

```text
Deployment Cost: $330
```

---

## Test Case TC-10 – Read Troupe Names from File

**User Requirement Being Tested:** Read troupe names from file.

**Input Values:**

```text
ABC Band
Jazz Stars
Pop Crew
```

**Expected Outcome:**

- Troupe names loaded successfully.

---

## Test Case TC-11 – Write Troupe Descriptions to File

**User Requirement Being Tested:** Write detailed troupe descriptions.

**Input Values:**

```text
troupeOutput.txt
```

**Expected Outcome:**

- Output file created successfully.
- Troupe descriptions written correctly.

# 9. Test Coverage Requirement

Globex Corporation requires more than 75% automated test coverage.

The following functionality will be covered by Jest tests:

- Musician constructor
- Musician introduction method
- Interesting fact methods
- Troupe constructor
- Add musician method
- Hourly rate calculation
- Deployment cost calculation
- File handling functions where practical

Coverage can be checked using:

```bash
npm test -- --coverage
```

# 10. Test Execution Responsibilities

| Role | Responsibility |
|--------|---------------|
| Johnson Akanbi | Prepare and execute tests |
| Rajiv Salgotra | Review test outcomes |
| Globex Corporation | Confirm organisational compliance |

# 11. Risks and Assumptions

| Risk | Mitigation |
|--------|-----------|
| Invalid user input | Validation testing |
| Missing files | File handling tests |
| Incorrect calculations | Calculation testing |
| Command-line errors | Manual system testing |
| Test coverage below 75% | Additional Jest tests |

# 12. Conclusion

This test plan defines the testing approach for MusoPlan.

The plan includes automated unit testing, manual unit testing, manual system testing, invalid input testing, file handling testing, and coverage reporting.

Multiple test case design techniques have been applied, including equivalence partitioning, boundary value analysis, negative testing, and base case testing.

The test plan complies with Globex Corporation organisational requirements and industry-standard software testing practices.

# 13. Git Commands

```bash
git checkout -b feature/ap2-activity-2-test-plan

git add tests/musoplan_test_plan.md

git commit -m "Add MusoPlan test plan"
```
