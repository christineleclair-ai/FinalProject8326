const cypress = require('cypress');

async function runAutomation() {
  try {
    const results = await cypress.run({
      //Specify which cyperss spec file to run + in what browser
      spec: 'cypress/e2e/spec.cy.js',
      browser: 'chrome',
      // headless mode, does not open UI 
      headed: false,
    });

    //Responses if tests pass or fail 
    if (results.failures) {
      console.error('Test execution failed:', results.message);
      process.exit(1);
    } else {
      console.log('clecl0292@alongquinlive.ca - getAll to show all product - 200 - PASSED');
      process.exit(0);
    }
  } catch (error) {
    console.error('An unexpected error occurred:', error.message);
    process.exit(1);
  }
}

//runs automation 
runAutomation();