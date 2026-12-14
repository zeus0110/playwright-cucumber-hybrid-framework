@regression
Feature: Sign-in
  As a visitor
  I want to sign in securely
  So that I can access the automation playground

  Background:
    Given I open the sign-in page

  Scenario: Sign-in form displays its core controls
    Then the sign-in page shows the expected fields and credential hint

  Scenario: Empty credentials are rejected
    When I submit the sign-in form without credentials
    Then I remain on the sign-in page and see a credential error

  Scenario: Incorrect credentials are rejected
    When I sign in with invalid credentials
    Then I remain on the sign-in page and see a credential error

  @sanity
  Scenario: Valid demo credentials open the home page
    When I sign in with the displayed demo credentials
    Then I reach the home page

  Scenario: Signing out returns to the sign-in page
    Given I am signed in
    When I sign out
    Then I return to the sign-in page
