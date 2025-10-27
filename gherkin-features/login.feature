Feature: Login API

Scenario: Successful login
  Given the user has valid credentials
  When they send a POST request to /api/login
  Then they should receive a 200 status and a token

Scenario: Failed login
  Given the user has invalid credentials
  When they send a POST request to /api/login
  Then they should receive a 401 status and an error message