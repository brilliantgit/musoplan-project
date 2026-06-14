# Testing Requirements Report – MusoPlan

**Project:** MusoPlan  
**Assessment Pack:** Assessment Pack 2  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation  
**Product Manager:** Rajiv Salgotra  
**Programming Language:** JavaScript (Node.js)  
**Primary Testing Tool:** Jest

# 1. Introduction

This report defines the testing requirements for the MusoPlan application.

MusoPlan is a command-line JavaScript application developed for Globex Corporation to manage musician troupes and calculate deployment costs.

The purpose of testing is to verify that the software satisfies user requirements, operates correctly, and complies with organisational standards.

# 2. Confirmed Software Requirements

The MusoPlan application must:

- Create musicians.
- Select musician type:
  - Guitarist
  - Bassist
  - Percussionist
  - Flautist
- Record musician name, years playing, and hourly rate.
- Create troupes.
- Record troupe name, genre, and minimum duration.
- Add musicians to troupes.
- Provide summary descriptions.
- Provide detailed descriptions.
- Calculate deployment costs.
- Read troupe names from a file.
- Write troupe descriptions to a file.

# 3. Software Development Life Cycle (SDLC)

Testing supports all phases of the Software Development Life Cycle.

## Requirements Phase

Requirements are reviewed and confirmed with stakeholders to ensure testing aligns with business needs.

## Design Phase

Test cases are planned based on application design, validation requirements, inputs, outputs, and object-oriented programming structures.

## Development Phase

Automated unit tests are developed alongside application code using Jest.

## Testing Phase

Manual and automated tests are executed to verify functionality.

## Deployment Phase

Final testing results are reviewed before software acceptance.

## Maintenance Phase

Testing will be repeated whenever changes or enhancements are introduced.

# 4. Testing Types Required

## Automated Unit Testing

Automated testing will be performed using Jest.

The following functionality will be tested:

- Musician creation
- Troupe creation
- Hourly rate calculations
- Deployment cost calculations
- Validation methods
- File handling functions

## Manual Unit Testing

Manual tests will verify individual features using clear step-by-step instructions.

## Manual System Testing

System testing will verify complete application workflows through the command-line interface.

## Invalid Input Testing

Invalid and malformed inputs will be tested.

Examples include:

- Name less than 3 characters
- Name greater than 30 characters
- Negative years playing
- Hourly rate of 50 or less
- Invalid instrument type
- Invalid genre
- More than five musicians in a troupe
- Invalid minimum duration values

# 5. Object-Oriented Features to be Tested

The following object-oriented programming concepts will be tested:

## Encapsulation

Testing that data and behaviours are correctly grouped within classes.

## Inheritance

Testing that specialised musician classes inherit from the Musician class.

## Aggregation

Testing that the Troupe class correctly contains Musician objects.

## Polymorphism

Testing that each musician type returns the correct instrument-specific interesting fact.

# 6. Data Validation Requirements

## Musician Validation

- Name between 3 and 30 characters
- Valid instrument type
- Non-negative years playing
- Hourly rate greater than 50

## Troupe Validation

- Name between 3 and 30 characters
- No more than five musicians
- Genre must be rock, jazz, or pop
- Minimum duration between 0.5 and 3 hours

# 7. Testing Tools

| Tool | Purpose |
|--------|---------|
| Jest | Automated unit testing |
| Node.js | Running the application |
| Git | Version control |
| Git Bash | Command execution |
| Console Output | Manual verification |
| Jest JUnit Reporter | XML reporting |

# 8. Testing Benefits

Testing provides the following benefits:

- Verifies user requirements.
- Identifies defects early.
- Improves software quality.
- Reduces operational risk.
- Supports maintainability.
- Provides evidence of software verification.

# 9. Testing Standards and Terms

| Term | Meaning |
|--------|---------|
| Unit Test | Test of a single function or class |
| System Test | Test of the complete application |
| Expected Outcome | Intended result |
| Actual Outcome | Observed result |
| Defect | Software error |
| Retesting | Testing after fixing a defect |
| Test Coverage | Percentage of functions tested |

# 10. Organisational Testing Compliance

| Requirement | Compliance Method |
|------------|------------------|
| Automated testing using Jest | Jest will be used |
| Clear manual instructions | Step-by-step tests will be documented |
| Over 75% function coverage | Coverage reports will be generated |
| Automated and manual testing | Both methods will be used |
| System testing | Full command-line workflows will be tested |
| Invalid input testing | Malformed inputs will be tested |
| SDLC discussion | Included in this report |
| JUnit XML reporting | Generated using Jest JUnit Reporter |

# 11. Version Control Compliance

Testing documentation will be managed using Git.

The following practices will be followed:

- Use Git as a distributed version control system.
- Use feature branches.
- Use imperative commit messages.
- Keep commit scope focused.
- Configure Git author information.
- Commit all testing documentation.

Example:

```bash
git checkout -b feature/ap2-activity-1-testing

git add .

git commit -m "Add testing requirements report"
```

# 12. Planned Test Areas

| Test Area | Example Requirement |
|------------|--------------------|
| Musician Creation | Create valid musicians |
| Musician Validation | Reject invalid data |
| Troupe Creation | Create valid troupes |
| Troupe Validation | Reject invalid data |
| Aggregation | Add musicians to troupes |
| Maximum Capacity | Prevent more than five musicians |
| Summary Description | Display correct troupe summary |
| Detailed Description | Display introductions |
| Cost Calculation | Calculate deployment cost |
| File Reading | Read troupe names |
| File Writing | Write troupe descriptions |

# 13. Design Techniques Supporting Testing

The MusoPlan design supports testing through:

- Modular class files
- Reusable functions
- Validation methods
- Object-oriented design
- File handling abstraction
- Clear separation of responsibilities

This allows functionality to be tested individually and as a complete system.

# 14. Conclusion

The MusoPlan testing requirements were reviewed and confirmed with the Product Manager.

Testing will include automated unit testing, manual unit testing, manual system testing, invalid input testing, coverage reporting, and JUnit XML reporting.

All testing activities will be conducted in accordance with Globex Corporation organisational requirements and committed to the repository using Git.
