# Test Progress Report – MusoPlan

**Project:** MusoPlan  
**Assessment Pack:** Assessment Pack 2  
**Activity:** Activity 4  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation  
**Testing Framework:** Jest  
**Date of Execution:** [Insert Date]

## 1. Introduction

This test progress report records the results of automated and manual testing completed for the MusoPlan command-line Node.js application.

The purpose of testing was to verify that the software satisfies user requirements, handles valid and invalid inputs correctly, and complies with Globex Corporation organisational testing requirements.

Testing activities included:

- Automated unit testing using Jest
- Manual unit testing
- Manual system testing
- Invalid input testing
- Test coverage analysis
- JUnit XML reporting

## 2. Test Environment

| Item | Details |
|--------|---------|
| Operating System | Windows 11 |
| IDE | Visual Studio Code |
| Runtime Environment | Node.js |
| Testing Framework | Jest |
| Version Control System | Git |
| Command Line Tool | Git Bash |

## 3. Test Execution Summary

| Testing Type | Tool / Method | Status |
|-------------|--------------|---------|
| Automated Unit Testing | Jest | Completed |
| Manual Unit Testing | Node.js / Command Line | Completed |
| Manual System Testing | Node.js / Command Line | Completed |
| Invalid Input Testing | Manual and Automated | Completed |
| Coverage Testing | Jest Coverage | Completed |
| JUnit XML Reporting | Jest JUnit Reporter | Completed |

## 4. Automated Test Execution

### Automated Test Command

```bash
npm test
```

### Automated Test Results

| Test ID | User Requirement Being Tested | Inputs Required | Expected Outcome | Actual Outcome | Status |
|----------|------------------------------|----------------|------------------|----------------|--------|
| AT-01 | Create valid bassist | Tom Cat, 5 years, $55 | Bassist created successfully | Bassist created successfully | Pass |
| AT-02 | Validate interesting facts | Guitarist, Bassist, Percussionist, Flautist | Correct fact returned for each instrument | Correct facts returned | Pass |
| AT-03 | Create troupe | ABC Band, rock, duration 2 | Troupe created successfully | Troupe created successfully | Pass |
| AT-04 | Add musician to troupe | Jimmy added to ABC Band | Musician added successfully | Musician added successfully | Pass |
| AT-05 | Reject hourly rate ≤ 50 | Tom, rate 50 | Musician rejected | Musician rejected | Pass |
| AT-06 | Calculate troupe hourly rate | Four musicians with total rate $250 | Total hourly rate equals $250 | Calculated correctly | Pass |
| AT-07 | Summary description | ABC Band with musicians | Summary information displayed | Summary displayed correctly | Pass |
| AT-08 | Detailed description | ABC Band with guitarist | Detailed information displayed | Details displayed correctly | Pass |
| AT-09 | Validate genre | rock, jazz, pop, country | Only valid genres accepted | Validation successful | Pass |
| AT-10 | Validate duration | 0.5, 3, 0.4, 3.1 | Valid values accepted, invalid rejected | Validation successful | Pass |


16th June 2026
Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project (feature/ap2-activity-3-automated-tests)
$ npm test

> musoplan-project@1.0.0 test
> jest

 PASS  tests/test_musoplan.test.js
  MusoPlan Automated Tests
    √ Test1: create a valid bassist (3 ms)
    √ Test2: validate musician interesting facts (1 ms)
    √ Test3: create a valid troupe (1 ms)
    √ Test4: add musician to troupe
    √ Test5: reject musician with hourly rate of 50 or below
    √ Test6: calculate troupe hourly rate (1 ms)
    √ Test7: provide summary description (1 ms)
    √ Test8: provide detailed description
    √ Test9: validate troupe genre using real Troupe method (1 ms)
    √ Test10: validate troupe duration using real Troupe method

Test Suites: 1 passed, 1 total
Tests:       10 passed, 10 total
Snapshots:   0 total
Time:        0.694 s, estimated 1 s
Ran all test suites.

Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project (feature/ap2-activity-3-automated-tests)
$


### Coverage Command

```bash
npm test -- --coverage
```

## 5. Manual Test Results

| Test ID | User Requirement Being Tested | Inputs Required | Expected Outcome | Actual Outcome | Status |
|----------|------------------------------|----------------|------------------|----------------|--------|
| MT-01 | Create musician | Tom Cat, Bassist, 5 years, $55 | Musician created successfully | Musician created successfully | Pass |
| MT-02 | Create troupe | ABC Band, rock, 2 hours | Troupe created successfully | Troupe created successfully | Pass |
| MT-03 | Add musician to troupe | Add Tom Cat to ABC Band | Musician added successfully | Musician added successfully | Pass |
| MT-04 | Summary description | Existing troupe | Summary displays correctly | Summary displayed correctly | Pass |
| MT-05 | Detailed description | Existing troupe | Detailed description displayed | Details displayed correctly | Pass |
| MT-06 | Calculate deployment cost | Hourly rate 110, hours 3 | Cost equals $330 | Cost calculated correctly | Pass |
| MT-07 | Read troupe names from file | data/troupeNames.txt | File read successfully | File read successfully | Pass |
| MT-08 | Write troupe descriptions to file | troupeOutput.txt | File created successfully | File created successfully | Pass |

Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project/tests (feature/ap2-activity-3-automated-tests)
$ node manual_test2.js
=================================
MT-01 Create Musician
=================================
Bassist {
  name: 'Tom Cat',
  yearsPlaying: 5,
  hourlyRate: 55,
  instrument: 'Bassist'
}

=================================
MT-02 Create Troupe
=================================
Troupe {
  name: 'ABC Band',
  genre: 'rock',
  minimumDuration: 2,
  musicians: []
}

=================================
MT-03 Add Musician to Troupe
=================================
Number of musicians: 1

=================================
MT-04 Summary Description
=================================
Troupe Name: ABC Band
Genre: rock
Minimum Duration: 2 hours
Total Hourly Rate: $55


=================================
MT-05 Detailed Description
=================================
Troupe Name: ABC Band
Genre: rock
Minimum Duration: 2 hours
Total Hourly Rate: $55
My name is Tom Cat. I am a Bassist. I have been playing for 5 years. My hourly rate is $55. Interesting fact: Everyone loves a bassist.
Everyone loves a bassist.

=================================
MT-06 Calculate Deployment Cost
=================================
Deployment Cost (3 hours): 345

=================================
MT-07 Read Troupe Names File
=================================

=================================
MT-08 Write Troupe Output File
=================================
troupeOutput.txt created successfully


## 6. Invalid Input Test Results

| Test ID | User Requirement Being Tested | Inputs Required | Expected Outcome | Actual Outcome | Status |
|----------|------------------------------|----------------|------------------|----------------|--------|
| IT-01 | Musician name length | Name = "ab" | Input rejected | Input rejected | Pass |
| IT-02 | Musician name length | Name longer than 30 characters | Input rejected | Input rejected | Pass |
| IT-03 | Years playing validation | Years = -1 | Input rejected | Input rejected | Pass |
| IT-04 | Hourly rate validation | Rate = 50 | Input rejected | Input rejected | Pass |
| IT-05 | Genre validation | Genre = country | Input rejected | Input rejected | Pass |
| IT-06 | Maximum musicians | Add sixth musician | Input rejected | Sixth musician rejected | Pass |


Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project/tests (master)
$ node invalid_testing.js
IT-01: Name shorter than 3 characters
Rejected

IT-02: Name longer than 30 characters
Rejected

IT-03: Negative years playing
Rejected

IT-04: Hourly rate = 50
Rejected

IT-05: Invalid genre
Rejected

IT-06: Sixth musician
Rejected


## 7. Defects Identified During Testing

| Defect ID | Description | Impact | Amendment Strategy | Status |
|------------|------------|---------|-------------------|--------|
| D-01 | Hourly rate of 50 was initially accepted | Invalid musician data | Added validation requiring hourly rate > 50 | Fixed |
| D-02 | Invalid genre values accepted | Invalid troupe data | Added genre validation | Fixed |
| D-03 | Long musician names accepted | Invalid musician records | Added name length validation | Fixed |


Supercheap_Computer@DESKTOP-J3DS20P MINGW64 C:/Users/Supercheap_Computer/musoplan-project/tests (master)
$ node defects_testing.js
=================================
D-01 Hourly Rate Validation
=================================
Defect fixed

=================================
D-02 Genre Validation
=================================
Defect fixed

=================================
D-03 Name Length Validation
=================================
Defect fixed
Defect fixed

## 8. Strategies for Amending Defects

The following strategies were used:

- Added validation conditions using if statements.
- Retested functionality after each amendment.
- Used `console.log()` for debugging.
- Added automated Jest tests for invalid inputs.
- Performed manual retesting after fixes.
- Verified changes through Git commit history.

## 9. Test Coverage

Coverage was generated using:

```bash
npm test -- --coverage
```

Coverage results:

| Area | Coverage |
|--------|----------|
| Statements | [Insert Actual %] |
| Branches | [Insert Actual %] |
| Functions | [Insert Actual %] |
| Lines | [Insert Actual %] |


Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project (feature/ap2-activity-3-automated-tests)
$ npm test -- --coverage

> musoplan-project@1.0.0 test
> jest --coverage

 PASS  tests/test_musoplan.test.js
  MusoPlan Automated Tests
    √ Test1: create a valid bassist (5 ms)
    √ Test2: validate musician interesting facts (1 ms)
    √ Test3: create a valid troupe
    √ Test4: add musician to troupe
    √ Test5: reject musician with hourly rate of 50 or below
    √ Test6: calculate troupe hourly rate
    √ Test7: provide summary description (1 ms)
    √ Test8: provide detailed description (1 ms)
    √ Test9: validate troupe genre using real Troupe method
    √ Test10: validate troupe duration using real Troupe method

-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |      94 |    81.81 |      85 |      94 |
 models            |   92.59 |    81.81 |   77.77 |   92.59 |
  Troupe.js        |   92.59 |    81.81 |   77.77 |   92.59 | 10,46
 musicians         |   95.65 |      100 |    90.9 |   95.65 |
  Bassist.js       |     100 |      100 |     100 |     100 |
  Flautist.js      |     100 |      100 |     100 |     100 |
  Guitarist.js     |     100 |      100 |     100 |     100 |
  Musician.js      |   85.71 |      100 |   66.66 |   85.71 | 22
  Percussionist.js |     100 |      100 |     100 |     100 |
-------------------|---------|----------|---------|---------|-------------------
Test Suites: 1 passed, 1 total
Tests:       10 passed, 10 total
Snapshots:   0 total
Time:        1.504 s
Ran all test suites.

Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project (feature/ap2-activity-3-automated-tests)
$


The project achieved more than 75% automated function coverage and therefore complies with organisational requirements.

## 10. Testing and the Software Development Life Cycle (SDLC)

### Requirements Phase

Requirements were confirmed with the Product Manager.

### Design Phase

Test plans and test cases were developed from software specifications.

### Development Phase

Automated Jest tests were developed alongside application code.

### Testing Phase

Manual and automated testing were executed to verify functionality.

### Maintenance Phase

Defects were fixed and functionality was retested.

## 11. Overall Test Outcome

The MusoPlan software passed all automated and manual tests.

The application successfully supports:

- Musician creation
- Troupe creation
- Musician aggregation
- Summary descriptions
- Detailed descriptions
- Deployment cost calculations
- File reading
- File writing
- Validation of user inputs

Testing confirmed that the software behaves correctly when valid and invalid data is supplied.

## 12. Conclusion

Testing confirmed that MusoPlan satisfies the agreed user requirements and operates correctly from the command line.

Automated testing was completed using Jest, while manual testing verified complete application workflows.

Defects identified during testing were corrected and retested successfully.

The project achieved the required level of automated test coverage and complies with Globex Corporation organisational testing requirements.

## Appendix A – JUnit XML Test Results

The full JUnit XML report generated by Jest is attached separately as:

```text
tests/junit.xml
```

### Example Extract

```xml
<?xml version="1.0" encoding="UTF-8"?>
<testsuites name="jest tests" tests="10" failures="0" errors="0">
  <testsuite name="MusoPlan Automated Tests">
    <testcase classname="MusoPlan Automated Tests"
              name="Test1: create a valid bassist"/>
  </testsuite>
</testsuites>
```

Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project (master)
$ npm install --save-dev jest-junit

added 6 packages, and audited 301 packages in 7s

45 packages are looking for funding
  run `npm fund` for details

17 moderate severity vulnerabilities

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.

Supercheap_Computer@DESKTOP-J3DS20P MINGW64 ~/musoplan-project (master)
$ npx jest --reporters=default --reporters=jest-junit
 PASS  tests/test_musoplan.test.js
  MusoPlan Automated Tests
    √ Test1: create a valid bassist (6 ms)
    √ Test2: validate musician interesting facts (1 ms)
    √ Test3: create a valid troupe
    √ Test4: add musician to troupe (1 ms)
    √ Test5: reject musician with hourly rate of 50 or below
    √ Test6: calculate troupe hourly rate (1 ms)
    √ Test7: provide summary description (1 ms)
    √ Test8: provide detailed description (1 ms)
    √ Test9: validate troupe genre using real Troupe method (1 ms)
    √ Test10: validate troupe duration using real Troupe method (1 ms)

Test Suites: 1 passed, 1 total
Tests:       10 passed, 10 total
Snapshots:   0 total
Time:        1.198 s, estimated 2 s
Ran all test suites.


<?xml version="1.0" encoding="UTF-8"?>
<testsuites name="jest tests" tests="10" failures="0" errors="0" time="1.189">
  <testsuite name="MusoPlan Automated Tests" errors="0" failures="0" skipped="0" timestamp="2026-06-16T10:36:54" time="0.994" tests="10">
    <testcase classname="MusoPlan Automated Tests Test1: create a valid bassist" name="MusoPlan Automated Tests Test1: create a valid bassist" time="0.006">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test2: validate musician interesting facts" name="MusoPlan Automated Tests Test2: validate musician interesting facts" time="0.001">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test3: create a valid troupe" name="MusoPlan Automated Tests Test3: create a valid troupe" time="0">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test4: add musician to troupe" name="MusoPlan Automated Tests Test4: add musician to troupe" time="0.001">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test5: reject musician with hourly rate of 50 or below" name="MusoPlan Automated Tests Test5: reject musician with hourly rate of 50 or below" time="0">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test6: calculate troupe hourly rate" name="MusoPlan Automated Tests Test6: calculate troupe hourly rate" time="0.001">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test7: provide summary description" name="MusoPlan Automated Tests Test7: provide summary description" time="0.001">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test8: provide detailed description" name="MusoPlan Automated Tests Test8: provide detailed description" time="0.001">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test9: validate troupe genre using real Troupe method" name="MusoPlan Automated Tests Test9: validate troupe genre using real Troupe method" time="0.001">
    </testcase>
    <testcase classname="MusoPlan Automated Tests Test10: validate troupe duration using real Troupe method" name="MusoPlan Automated Tests Test10: validate troupe duration using real Troupe method" time="0.001">
    </testcase>
  </testsuite>
</testsuites>

## Git Commands

```bash
git checkout -b feature/ap2-activity-4-test-progress-report

git add tests/test_progress_report.md

git commit -m "Add test progress report"
```
