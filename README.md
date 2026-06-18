# Playwright API Testing Framework

## Overview

This project demonstrates API Automation Testing using Playwright and JavaScript. The framework covers CRUD operations (Create, Read, Update, Delete) and validates API responses using assertions.

## Technologies Used

* Playwright
* JavaScript
* Node.js
* REST API Testing
* JSONPlaceholder API

---

## Project Structure

playwright-api-testing/

├── tests/

│   ├── getUsers.spec.js

│   ├── createUser.spec.js

│   ├── updateUser.spec.js

│   ├── patchUser.spec.js

│   └── deleteUser.spec.js

├── playwright.config.js

├── package.json

└── README.md

---

## API Operations Covered

### GET Request

* Fetch resource data
* Validate response status code
* Validate response body

### POST Request

* Create a new resource
* Validate response status code (201)
* Validate created data

### PUT Request

* Update an existing resource
* Validate updated response

### PATCH Request

* Partially update resource data
* Validate modified fields

### DELETE Request

* Delete a resource
* Validate successful deletion

---

## Installation

Clone the repository:

git clone https://github.com/amrit-singh-dev/playwright-api-testing.git

Navigate to the project folder:

cd playwright-api-testing

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install

---

## Running Tests

Run all tests:

npx playwright test

Run a specific test:

npx playwright test tests/getUsers.spec.js

---

## Generate HTML Report

Run tests:

npx playwright test

Open report:

npx playwright show-report

---

## Test Scenarios

✓ GET API Validation

✓ POST API Validation

✓ PUT API Validation

✓ PATCH API Validation

✓ DELETE API Validation

✓ Response Status Validation

✓ Response Body Validation

---

## Skills Demonstrated

* API Automation Testing
* Playwright Framework
* JavaScript
* REST API Testing
* Assertions
* CRUD Operations
* Test Execution
* Reporting

---

## Author

Amrit Singh

GitHub: https://github.com/amrit-singh-dev

LinkedIn: https://www.linkedin.com/in/amrit-singh-97741736a
