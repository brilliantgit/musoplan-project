# Meeting Minutes – MusoPlan Requirements Meeting

**Project:** MusoPlan  
**Organisation:** Globex Corporation  
**Date:** [Insert Date]  
**Time:** [Insert Time]  
**Location:** [Insert Location / Online]  

## Attendees

| Name | Role |
|---|---|
| Johnson Akanbi | Programmer |
| Rajiv Salgotra | Music Team Management Officer |

## Purpose of Meeting

The purpose of the meeting was to gather and clarify the software requirements for MusoPlan, a program designed to help the music management team model and predict the success of Globex Corporation’s elite musicians when deployed as a troupe.

## Agenda Items Discussed

### 1. Purpose of MusoPlan

Rajiv explained that MusoPlan should assist the music management team to estimate and compare the cost of deploying musicians as a troupe. The program should support decision-making by calculating costs and helping identify suitable musicians for deployment.

### 2. Important Data Structures

The following data will need to be stored and processed:

- Musician details
- Instrument or role
- Skill level
- Availability
- Deployment cost
- Travel cost
- Accommodation cost
- Performance fee
- Troupe details
- Total estimated deployment cost

### 3. Relevant Class Hierarchies

The main classes identified were:

- `Musician`
- `EliteMusician`
- `Troupe`
- `Deployment`
- `CostCalculator`

It was agreed that `EliteMusician` may inherit from `Musician`.

### 4. Behavioural Loops

The program should use loops to:

- Add multiple musicians
- Display a list of available musicians
- Calculate costs for each musician in a troupe
- Continue allowing users to enter data until they choose to stop

### 5. Conditional Behaviour

The program should use conditions to:

- Check whether a musician is available
- Apply higher costs for elite musicians
- Check whether the total cost is within budget
- Display different messages depending on cost or availability
- Validate user input

### 6. Program Inputs

The user should be able to input:

- Musician name
- Instrument or role
- Skill level
- Availability status
- Performance fee
- Travel cost
- Accommodation cost
- Budget amount

### 7. Program Outputs

The program should output:

- List of musicians
- Selected troupe members
- Individual musician costs
- Total troupe deployment cost
- Budget comparison
- Recommendation on whether the troupe is suitable for deployment

## Decisions Made

- JavaScript will be used as the programming language.
- The program will follow object-oriented programming principles.
- Git will be used for version control.
- Meeting minutes and reports will be saved in markdown format.
- The program design will include classes, inheritance, aggregation, loops, and conditional logic.

## Action Items

| Action | Responsible Person | Due Date |
|---|---|---|
| Prepare meeting minutes | Johnson Akanbi | [Insert Date] |
| Prepare design report | Johnson Akanbi | [Insert Date] |
| Research version control systems | Johnson Akanbi | [Insert Date] |
| Initialise project repository | Johnson Akanbi | [Insert Date] |

## Meeting Outcome

The requirements for MusoPlan were clarified. The software will be designed to help the music management team estimate deployment costs and assess the suitability of musicians for troupe deployment.
