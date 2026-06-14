AP1  Activity 4
# Activity 4 Testing Report – MusoPlan

**Project:** MusoPlan  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation  
**Testing Type:** Manual Unit Testing  
**Programming Language:** JavaScript

# 1. Purpose of Testing

The purpose of this testing report is to verify that MusoPlan satisfies user requirements and operates correctly according to the application specifications.

These tests are manual unit tests and have been documented clearly so that another person can follow the same steps and verify the results independently.

# 2. Debugging Tool Used

The debugging tool used during development and testing was `console.log()` in Node.js.

This tool was used to:

- Inspect variable values
- Confirm object creation
- Verify calculations
- Validate program flow
- Confirm method outputs

### Example

```javascript
console.log(troupe.summaryDescription());
console.log(troupe.calculateHourlyRate());
```

# 3. Test Cases

| Test No. | User Requirement Being Tested | Inputs Required | Expected Outcome | Actual Outcome | Modifications Required |
|-----------|------------------------------|-----------------|------------------|----------------|-----------------------|
| 1 | Create a musician and display details | Create Guitarist: Jimmy, 5 years playing, hourly rate $60 | Program displays guitarist details and interesting fact | Program displayed correct musician details | None |
| 2 | Add musician to troupe | Create troupe ABC and add Jimmy | Troupe contains one musician | Troupe contained one musician | None |
| 3 | Calculate total troupe hourly rate | Add four musicians with hourly rates of 60, 55, 65 and 70 | Total hourly rate equals $250 | Program calculated $250 correctly | None |
| 4 | Generate troupe summary description | Create troupe ABC with four musicians | Program displays troupe summary information | Program displayed correct summary information | None |
| 5 | Prevent musician with hourly rate of $50 or less from being added | Create Guitarist Tom with hourly rate $50 | Musician is not added to troupe | Musician was not added | None |
# 4. Manual Test Instructions

## Test Case 1 – Create Musician

### Steps

1. Open the MusoPlan project folder in VS Code.
2. Open `main.js`.
3. Add the following code:

```javascript
const guitarist = new Guitarist("Jimmy", 5, 60);

console.log(guitarist.introduce());
console.log(guitarist.describeInterestingFact());
```

4. Open the terminal.
5. Run:

```bash
node main.js
```

### Verification

Confirm that the output contains:

- Jimmy
- Guitarist
- 5 years playing
- Hourly rate of $60
- Guitarist interesting fact

## Test Case 2 – Add Musician to Troupe

### Steps

1. Create a troupe:

```javascript
const troupe = new Troupe("ABC", "rock", 2);
```

2. Add the guitarist:

```javascript
troupe.addMusician(guitarist);

console.log(troupe.musicians.length);
```

3. Run:

```bash
node main.js
```

### Verification

Confirm the output is:

```text
1
```

## Test Case 3 – Calculate Hourly Rate

### Steps

1. Create four musicians:

```javascript
const guitarist = new Guitarist("Jimmy", 5, 60);
const bassist = new Bassist("Kevin", 7, 55);
const flautist = new Flautist("Sarah", 4, 65);
const percussionist = new Percussionist("Mike", 10, 70);
```

2. Add all musicians to the troupe.

3. Run:

```javascript
console.log(troupe.calculateHourlyRate());
```

4. Execute:

```bash
node main.js
```

### Verification

Confirm the output is:

```text
250
```

## Test Case 4 – Generate Summary Description

### Steps

1. Create a troupe containing four musicians.
2. Run:

```javascript
console.log(troupe.summaryDescription());
```

3. Execute:

```bash
node main.js
```

### Verification

Confirm the output includes:

- Troupe Name: ABC
- Genre: rock
- Minimum Duration: 2 hours
- Total Hourly Rate: $250

## Test Case 5 – Reject Invalid Musician Hourly Rate

### Steps

1. Create the following musician:

```javascript
const guitarist = new Guitarist("Tom", 3, 50);
```

2. Attempt to add the musician:

```javascript
const result = troupe.addMusician(guitarist);

console.log(result);
console.log(troupe.musicians.length);
```

3. Run:

```bash
node main.js
```

### Verification

Confirm the output contains:

```text
false
```

and

```text
0
```

This confirms that musicians with an hourly rate of $50 or less are not added to the troupe.


# 5. Defects Identified

No defects were identified during testing.

All tested functionality operated according to the expected outcomes and satisfied the specified user requirements.

# 6. Conclusion

The manual unit tests confirmed that MusoPlan successfully:

- Creates musician objects
- Creates troupe objects
- Adds musicians to troupes
- Calculates total troupe hourly rates
- Produces summary descriptions
- Validates musician hourly rates
- Meets the identified user requirements

The application operated correctly during testing and no modifications were required as a result of the tests performed.

# 7. Git Commands Used

Create a feature branch:

```bash
git checkout -b feature/activity-4-testing
```

Add the testing report:

```bash
git add activity4_testing_report.md
```

Commit the report:

```bash
git commit -m "Add Activity 4 testing report"
```

Verify repository status:

```bash
git status
```

View commit history:

```bash
git log --oneline
```

