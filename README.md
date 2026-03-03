## What is this?
Rest API test automation framework for Todoist project main actions (CRUD)

## Tech Stack

**Libraries:** chai, mocha, supertest, get-nested-value, mochawesome

**Requirements:** Node (min version 14)


## Installation

Install with npm

```bash
  npm install
```
    
## Running Tests

To run tests, run the following command

```bash
  npm run $testSetName $env
```
$testSetName - mandatory param, test set name. List of the supported test sets:
 - todoist
 - todoist-negative

$env - environment 

## Known issues
Test case names and test steps are printed two times in terminal output,
possible due to using mocha-multi-reporters for Discord notification of test results

#### Execution report can be found at /mochawesome-report/mochawesome.html