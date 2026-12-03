# COMP.SE.200 Software Testing – CI & Unit Testing Assignment

[![Coverage Status](https://coveralls.io/repos/github/Jumpesuh/COMP.SE.200-2026-2027-1-TAU-CI-Assignment/badge.svg?branch=main)](https://coveralls.io/github/Jumpesuh/COMP.SE.200-2026-2027-1-TAU-CI-Assignment?branch=main)

Unit testing suite and Continuous Integration (CI) pipeline for a JavaScript utility library, created for the **COMP.SE.200 Software Testing** course at Tampere University.

## Prerequisites & Dependencies

* **Node.js** (v20 or newer recommended)
* **npm**

### Dev Dependencies
* **Mocha** (`^11.0.0`) – Test runner framework
* **Chai** (`^5.0.0`) – BDD/TDD assertion library
* **c8** (`^10.0.0`) – Code coverage tool using Node's built-in V8 coverage

## Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/Jumpesuh/COMP.SE.200-2026-2027-1-TAU-CI-Assignment.git](https://github.com/Jumpesuh/COMP.SE.200-2026-2027-1-TAU-CI-Assignment.git)
   cd COMP.SE.200-2026-2027-1-TAU-CI-Assignment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running Tests & Coverage

* Run unit tests:
  ```bash
  npm test
  ```

* Run unit tests with code coverage report:
  ```bash
  npm run coverage
  ```

## Tested Functions

Based on our Phase 1 Risk and Frequency-of-Use Prioritization Matrix, unit testing focuses on the following 10 utility functions (excluding `src/.internal`):

* `reduce.js`
* `toNumber.js`
* `filter.js`
* `add.js`
* `chunk.js`
* `isEmpty.js`
* `eq.js`
* `words.js`
* `upperFirst.js` (includes both Phase 1 planned tests and AI-assisted tests)
* `defaultTo.js` (includes both Phase 1 planned tests and AI-assisted tests)

## CI/CD Pipeline

Every push and pull request to `main` triggers a GitHub Actions workflow (`.github/workflows/ci.yml`) that installs dependencies, runs the Mocha test suite with `c8` coverage, and uploads the `lcov.info` coverage report to Coveralls.
