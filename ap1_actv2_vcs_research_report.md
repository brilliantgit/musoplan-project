# VCS Research Report – MusoPlan Project

**Project:** MusoPlan  
**Prepared by:** Johnson Akanbi  
**Organisation:** Globex Corporation  
**Programming Language:** JavaScript  

## 1. Introduction

Version Control Systems (VCS) are important tools used in software development to manage and track changes made to source code and project files. A VCS helps developers work efficiently, maintain file history, recover previous versions of files, and collaborate with team members. For the MusoPlan project, research was conducted into different version control systems before selecting the most suitable option for the organisational requirements.

## 2. Different Version Control Systems Investigated

The following version control systems were investigated:

### Git

Git is a distributed version control system created to manage software projects efficiently. Git allows developers to work locally while maintaining a complete history of changes. Git supports branching, merging, collaboration, and remote repositories such as GitHub and GitLab.

### Subversion (SVN)

Subversion is a centralised version control system where files are stored on a central server. Developers must connect to the server to access version history and updates. SVN is commonly used in environments requiring central control.

### Mercurial

Mercurial is another distributed version control system similar to Git. It provides version tracking and supports branching and merging. Mercurial is known for its simplicity and performance.

## 3. Benefits of Different VCS

### Benefits of Git

- Distributed version control
- Fast performance
- Supports offline work
- Strong branching and merging features
- Industry standard for software development
- Works with GitHub and GitLab
- Large community support

### Benefits of SVN

- Centralised management
- Easier for smaller teams to understand
- Strong access control from central server

### Benefits of Mercurial

- Simple command structure
- Good performance
- Distributed version control support

## 4. Chosen Version Control System

Git was selected as the version control system for the MusoPlan project.

Git was chosen because it is the industry standard distributed version control system and supports efficient collaboration, tracking of file history, and branch management. Git also integrates well with JavaScript development projects and supports both local and remote repositories.

## 5. How Git Fits Organisational Requirements

Git satisfies the organisational requirements because it:

- Tracks all file changes and project history
- Supports repository backup and recovery
- Allows multiple versions of files to be managed safely
- Supports branching workflows
- Encourages collaboration and documentation
- Integrates with DevOps tools and cloud repositories
- Supports industry-standard development practices

Git also supports organisational requirements for maintaining accurate documentation and version history throughout the software development life cycle.

## 6. Installation Process

### Pre-installation Factors

Before installing Git, the following factors were considered:

- Operating system compatibility
- Internet access for downloading Git
- Administrative permissions
- Available storage space
- Existing software conflicts

### Installation Steps

1. Downloaded Git from the official Git website.
2. Ran the installer.
3. Selected default installation settings.
4. Enabled Git Bash terminal support.
5. Completed installation and verified using:

```bash
git --version

## Issues Encountered

### Issue 1

One issue encountered was understanding the difference between Git Bash, Command Prompt, and PowerShell. Git Bash was selected because it provides Unix-like commands commonly used in software development.

### Issue 2
Another issue was learning how Git tracks staged and committed files.

7. Possible Installation Disruptions
The installation of Git may cause temporary disruptions such as:
•	System restart requirements 
•	Temporary interruption during installation 
•	PATH environment variable changes 
•	Potential conflicts with existing command-line tools 
To minimise disruption, installation should be completed outside critical working hours.
8. Configuration Process
After installation, Git was configured to identify the author of commits.
The following commands were used:
git config --global user.name "Johnson Akanbi"
git config --global user.email "johnsonakanbi@gmail.com"
The configuration was verified using:
git config --list
This ensures that all commits are properly labelled with the correct author information in line with organisational requirements.
9. Repository and Branch Workflow Best Practices
The following best practices were identified:
•	Use meaningful commit messages 
•	Commit changes regularly 
•	Use branches for new features 
•	Keep documentation inside the repository 
•	Push changes to remote repositories regularly 
•	Avoid committing unnecessary files 
10. Conclusion
Research was conducted into Git, SVN, and Mercurial as possible version control systems for the MusoPlan project. Git was selected because it provides distributed version control, strong branching features, and industry-standard workflows suitable for software development and organisational requirements. Git supports collaboration, file tracking, and repository management, making it an effective solution for the MusoPlan project.

