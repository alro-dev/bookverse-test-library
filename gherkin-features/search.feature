Feature: Book Search

Scenario: Search by title
  Given the user is on the search page
  When they search for "The Hobbit"
  Then they should see "The Hobbit" in results
