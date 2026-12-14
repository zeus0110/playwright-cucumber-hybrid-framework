@regression
Feature: Home page navigation
  As a signed-in user
  I want to open Shopping from the home page
  So that I can browse the product catalog

  @home-shopping-navigation
  @sanity
  Scenario: Shopping tab is visible and points to the shopping page
    Given I am signed in
    Then the home page shows a Shopping tab
    And the Shopping tab points to the shopping page

  @home-shopping-navigation
  @sanity
  Scenario: Shopping tab opens the shopping page and product catalog
    Given I am signed in
    When I open Shopping from the home page
    Then the shopping page shows its product catalog

  @home-shopping-navigation
  Scenario: Browser back returns from Shopping to Home
    Given I am signed in
    When I open Shopping from the home page
    And I go back in browser history
    Then I return to the home page

  @home-shopping-navigation
  Scenario: Browser forward returns from Home to Shopping
    Given I am signed in
    When I open Shopping from the home page
    And I go back in browser history
    And I go forward in browser history
    Then the shopping page shows its product catalog
