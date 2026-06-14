# MusoPlan Project Presentation

**Project:** MusoPlan  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation

# Slide 1 – Project Overview

## Project Name

MusoPlan

## Purpose

MusoPlan is a JavaScript command-line application developed to help Globex Corporation manage musician troupes and calculate troupe costs by organising musicians into groups and determining their total hourly rates.

## Technology Used

- JavaScript (Node.js)
- Git Version Control System
- Visual Studio Code (VS Code)
- Git Bash

# Slide 2 – User Requirements

The software satisfies the following user requirements:

- Create musicians
- Create troupes
- Add musicians to troupes
- Display summary descriptions
- Display detailed descriptions
- Calculate total troupe hourly rates
- Read troupe names from a file
- Write troupe details to an output file
- Operate through a command-line interface

# Slide 3 – Object-Oriented Programming Concepts

## Encapsulation

Data and behaviours are grouped together within classes.

Examples:

- Musician
- Guitarist
- Bassist
- Percussionist
- Flautist
- Troupe

## Abstraction

Complex operations are hidden behind simple methods.

Examples:

- `addMusician()`
- `calculateHourlyRate()`
- `summaryDescription()`
- `detailedDescription()`

Users can use these methods without needing to understand the internal implementation.

## Inheritance

Specialised musician classes inherit from the Musician class.

Examples:

- Guitarist extends Musician
- Bassist extends Musician
- Percussionist extends Musician
- Flautist extends Musician

## Polymorphism

Each musician type provides its own implementation of the `describeInterestingFact()` method.

# Slide 4 – Class Relationships

## Inheritance Structure

```text
Musician
│
├── Guitarist
├── Bassist
├── Percussionist
└── Flautist
```

## Aggregation

The `Troupe` class contains multiple Musician objects.

A troupe is made up of musicians, while musicians can still exist independently of the troupe.

# Slide 5 – Testing Performed

The following testing activities were completed:

- Musician creation testing
- Troupe creation testing
- Musician addition testing
- Hourly rate calculation testing
- Summary description testing
- Validation testing
- File reading testing
- File writing testing

## Debugging Tool Used

`console.log()`

This tool was used to verify values, outputs, and program behaviour.

# Slide 6 – Defects and Fixes

## Defect 1

### Issue

Understanding the relationship between working files, staging, and commits.

### Fix

Used `git status` and `git log` regularly to verify changes and repository history.

## Defect 2

### Issue

Initial confusion when working with branches and merges.

### Fix

Practised branch creation, commits, and merge operations until successful.

## Defect 3

### Issue

Validation requirements were not initially clear.

### Fix

Added validation checks before musicians could be added to a troupe.

# Slide 7 – Version Control System Usage

## Git Features Used

- Branches
- Staging
- Commits
- Merges
- Push operations
- Pull operations
- Pull requests
- Commit history

## Organisational Requirements Followed

- Repository started with `README.md`
- Feature branches used during development
- Commit messages written in imperative mood
- Git configured with author details
- Documentation committed to repository

# Slide 8 – Response to VCS Feedback

## Feedback Received

- Include more detail about how Git behaviour was verified.
- Explain how remote commits were retrieved and merged.
- Expand discussion of organisational requirements.

## Response

- Added verification steps for branches, staging, commits, merges, and commit logs.
- Added explanation of remote pull operations and merge verification.
- Expanded the compliance section to demonstrate alignment with organisational requirements.

# Slide 9 – User Acceptance

The MusoPlan application was demonstrated against the agreed requirements.

The following functionality was successfully demonstrated:

- Musician creation
- Troupe creation
- Aggregation of musicians
- Hourly rate calculations
- File handling
- Testing evidence
- Git version control processes

**User acceptance was requested and obtained.**

# Slide 10 – Final Sign-Off

## Project Deliverables Completed

- Meeting Minutes
- Design Report
- VCS Research Report
- JavaScript Application
- README Documentation
- Unit Tests
- Testing Report
- VCS Use Report
- Presentation Minutes

The MusoPlan project has been completed and submitted for final approval.
