# Project Setup and Data Validation

## Prerequisites
- Node.js 18 or higher
- Git

## Installation
1. Clone the repository
2. Navigate into the project directory

Example:
git clone <repository-url>
cd nnikishin-git-assessment

## Running the Application
Start the application using Node.js:

node src/main.js

## Data Validation

The application validates user input before processing.

Validation rules:
- Username is required
- Email must be in a valid format
- Password must be at least 6 characters long

If validation fails, an error message is printed.
If validation succeeds, the application continues processing the data.

This validation layer helps prevent invalid data from entering the system.
