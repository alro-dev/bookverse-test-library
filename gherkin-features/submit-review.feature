Feature: Submit Review

Scenario: Add a review
  Given the user is logged in
  When they submit a review for book "1984"
  Then the review should be saved successfully
