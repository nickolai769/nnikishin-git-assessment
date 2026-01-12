# Git Assessment Project

## Project Description

This project is a practical demonstration of professional Git workflows and best practices. It showcases real-world version control techniques including feature branching, rebasing, merging strategies, tagging, documentation, and collaboration workflows.

The goal of the project is to demonstrate a clean, maintainable Git history and a structured development process similar to what is used in modern software teams.

------

## Purpose

This repository was created as part of a Git assessment to demonstrate:

- Repository setup and configuration
- Feature branch development
- Commit best practices
- Merge strategies and rebasing
- Version tagging
- Documentation and collaboration standards

It serves as a reference implementation of a professional Git workflow.

------

## Project Structure

```
project/
├── README.md
├── src/
│   ├── main.js
│   └── utils.js
├── docs/
│   └── setup.md
└── .gitignore
```

------

## Installation and Setup

### Prerequisites

- Node.js 18 or higher
- Git
- GitHub account

### Clone the repository

```
git clone https://github.com/nickolai769/nnikishin-git-assessment.git
cd nnikishin-git-assessment
```

### Install dependencies

This project does not use external dependencies. Node.js is sufficient to run the application.

------

## Running the Application

```
node src/main.js
```

------

## Usage Examples

### Authentication Example

```
login("admin", "password123");
```

Returns:

```
{ token: "fake-jwt-token" }
```

------

### Validation Example

```
validateUserInput("admin", "admin@example.com", "password123");
```

Returns:

```
{ valid: true }
```

------

### Error Handling Example

```
safeExecute(() => login("admin", "wrongpass"));
```

Returns:

```
{
  success: false,
  message: "Invalid username or password",
  code: "AUTH_INVALID_CREDENTIALS"
}
```

------

## API Documentation

### Authentication

```
login(username, password)
```

Authenticates a user and returns a mock token.

------

### Validation

```
validateUserInput(username, email, password)
```

Validates user input fields.

------

### Error Handling

```
safeExecute(fn)
```

Safely executes a function and returns structured error output.

------

## Branching Strategy

The project follows a feature branch workflow:

- `main` is always stable and releasable
- Features are developed in short-lived branches
- Branches are rebased before merging
- Different merge strategies are demonstrated

------

## Versioning

Release versions are marked using annotated Git tags:

- `v1.0.0` — Initial authentication release
- `v1.1.0` — Validation and error handling added

------

## Contributing Guidelines

1. Fork the repository
2. Create a feature branch from `main`
3. Make small, focused commits
4. Use conventional commit messages: `type(scope): description`
5. Rebase your branch before submitting a pull request
6. Ensure code is documented and readable

Example commit message:

```
feat(auth): add login validation
```

------

## Code Review Process

- All changes must be submitted via pull request
- Pull requests must pass automated checks
- At least one approval is required before merging
- Squash or rebase merges are preferred

------

## License

This project is licensed under the MIT License.

```
Apache License
Version 2.0, January 2004
http://www.apache.org/licenses/

Copyright 2026 Nickolai Nikishin

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

```

------

## Author

Nickolai Nikishin
GitHub: https://github.com/nickolai769
