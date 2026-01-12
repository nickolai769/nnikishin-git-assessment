# Project Setup and Error Handling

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

## Error Handling

The application uses a centralized error handling mechanism.

Handled cases:
- Missing username or password
- Weak password (less than 6 characters)
- Invalid credentials
- Unexpected runtime errors

Errors are returned with a human-readable message and a machine-readable error code.
This makes it easier to debug issues and integrate with other systems.

This setup demonstrates a clean and maintainable error handling pattern.

Node.js is required to run this aplication
