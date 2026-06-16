# Activity 5 Meeting Minutes – MusoPlan Testing Review

**Project:** MusoPlan  
**Assessment Pack:** Assessment Pack 2  
**Activity:** Activity 5  
**Organisation:** Globex Corporation  
**Date:** [Insert Date]  
**Location:** [Insert Location / Online]

# Attendees

| Name | Role |
|--------|--------|
| Johnson Akanbi | Programmer |
| Rajiv Salgotra | Product Manager |

# Purpose of Meeting

The purpose of the meeting was to review the MusoPlan Test Progress Report, discuss how testing fits into the Software Development Life Cycle (SDLC), review the relationship between test cases and software requirements, discuss defects identified during testing, and confirm compliance with organisational testing and version control requirements.

# Topics Discussed

## 1. Test Plan and the SDLC

Johnson explained how testing was incorporated throughout the Software Development Life Cycle.

| SDLC Phase | Testing Activity |
|------------|------------------|
| Requirements Phase | Testing requirements identified and confirmed with the Product Manager |
| Design Phase | Test cases designed from software requirements and validation rules |
| Development Phase | Automated Jest tests developed alongside application code |
| Testing Phase | Automated and manual testing executed |
| Review Phase | Defects reviewed, corrected, and retested |

Rajiv confirmed that the testing approach aligned with organisational testing requirements and supported quality assurance throughout the SDLC.

---

## 2. Relationship Between Test Cases and User Requirements

Johnson demonstrated how the test cases directly relate to the requirements identified during Activity 1.

| User Requirement | Related Test Case |
|------------------|------------------|
| Create musician | AT-01, MT-01 |
| Validate instrument facts | AT-02 |
| Create troupe | AT-03, MT-02 |
| Add musician to troupe | AT-04, MT-03 |
| Reject invalid hourly rate | AT-05, IT-04 |
| Calculate troupe hourly rate | AT-06 |
| Generate summary description | AT-07, MT-04 |
| Generate detailed description | AT-08, MT-05 |
| Validate troupe genre | AT-09, IT-05 |
| Validate troupe duration | AT-10 |
| Calculate deployment cost | MT-06 |
| Read troupe names from file | MT-07 |
| Write troupe descriptions to file | MT-08 |

Rajiv confirmed that the test cases adequately covered the required software functionality.

---

## 3. Review of Test Progress Report

The Test Progress Report was reviewed in detail.

The following areas were discussed:

- Automated testing results
- Manual testing results
- Invalid input testing
- Defects identified
- Defect resolution strategies
- Test coverage results
- JUnit XML reporting

Rajiv confirmed that the documented results accurately reflected the testing activities performed.

---

## 4. Defects Identified During Testing

The following defects identified during testing were reviewed:

| Defect ID | Description |
|------------|------------|
| D-01 | Hourly rate of 50 was initially accepted |
| D-02 | Invalid genre values such as "country" were accepted |
| D-03 | Musician names longer than 30 characters were accepted |

The potential impact of each defect on software quality and user experience was discussed.

---

## 5. Strategies for Managing Defects

Johnson explained the strategies used to manage and correct defects.

These included:

- Adding validation using conditional statements
- Updating methods to reject invalid inputs
- Retesting functionality after fixes
- Creating additional Jest test cases
- Using `console.log()` during debugging
- Reviewing Git commit history to verify fixes

Rajiv confirmed that the defect management process followed appropriate software development practices.

---

## 6. Test Coverage Review

Johnson confirmed that automated testing achieved more than 75% coverage as required by organisational testing policies.

Coverage areas included:

- Musician creation
- Musician validation
- Instrument fact methods
- Troupe creation
- Genre validation
- Duration validation
- Hourly rate calculations
- Summary descriptions
- Detailed descriptions

Rajiv confirmed that the level of coverage was appropriate for the project.

---

## 7. Version Control Compliance

Johnson confirmed that all testing work was completed using feature branches in accordance with organisational version control requirements.

Activities completed included:

- Creating dedicated feature branches
- Using clear commit messages in imperative mood
- Maintaining logical commit scope
- Merging testing branches into the main branch
- Recording author name and email in Git configuration

Example commands reviewed:

```bash
git checkout main

git merge feature/ap2-activity-1-testing-requirements

git merge feature/ap2-activity-2-test-plan

git merge feature/ap2-activity-3-automated-tests

git merge feature/ap2-activity-4-test-progress-report
```

Rajiv confirmed that the version control workflow complied with organisational requirements.

# Meeting Outcome

The MusoPlan Test Progress Report was reviewed and discussed successfully.

Rajiv Salgotra confirmed that:

- The testing process aligned with the Software Development Life Cycle (SDLC)
- Test cases adequately covered the user requirements identified in Activity 1
- Defects were identified, managed, corrected, and retested appropriately
- Automated and manual testing requirements were satisfied
- Organisational testing and version control requirements were met

The Test Progress Report was accepted and the testing phase was approved as complete.

# Action Items

| Action | Responsible Person |
|----------|------------------|
| Merge remaining testing branches into main | Johnson Akanbi |
| Prepare final repository zip | Johnson Akanbi |
| Submit repository zip to LMS | Johnson Akanbi |

# Meeting Closed

The meeting concluded successfully.

The Product Manager accepted the testing documentation and confirmed that the testing activities were complete.

# Git Commands

## Merge Testing Branches into Main

```bash
git checkout main

git merge feature/ap2-activity-1-testing-requirements

git merge feature/ap2-activity-2-test-plan

git merge feature/ap2-activity-3-automated-tests

git merge feature/ap2-activity-4-test-progress-report
```

## Add Activity 5 Minutes

```bash
git add tests/ ap2_actv5_meeting_minutes.md
```

## Commit Activity 5

```bash
git commit -m "Add Activity 5 meeting minutes"
```

## Verify Repository Status

```bash
git status

git branch

git log --oneline
```
