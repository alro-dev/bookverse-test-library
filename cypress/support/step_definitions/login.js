import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

let response;
let credentials;

Given(/^the user has valid credentials$/, () => {
  credentials = { username: 'admin', password: '123' };
});

Given(/^the user has invalid credentials$/, () => {
  credentials = { username: 'admin', password: 'wrongpass' };
});

When(/^they send a POST request to \/api\/login$/, () => {
  cy.request({
    method: 'POST',
    url: 'http://localhost:3000/api/login',
    body: credentials,
    failOnStatusCode: false // pozwala przechwycić błędy (np. 401)
  }).then((res) => {
    response = res;
  });
});

Then(/^they should receive a 200 status and a token$/, () => {
  expect(response.status).to.eq(200);
  expect(response.body.token).to.exist;
});

Then(/^they should receive a 401 status and an error message$/, () => {
  expect(response.status).to.eq(401);
  expect(response.body.error).to.exist;
});
