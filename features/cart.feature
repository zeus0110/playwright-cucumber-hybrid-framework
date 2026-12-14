@regression
Feature: Shopping cart
  As a signed-in user
  I want to review and manage my cart
  So that I can complete or clear my order

  Background:
    Given I am signed in
    And I have added Mango to my cart

  Scenario: Cart shows the product, quantity, and total
    Then the cart shows Mango with quantity one and the correct total

  Scenario: Clear Cart removes all items
    When I clear my cart
    Then the cart is empty

  Scenario: Back to Shopping returns to the product catalog
    When I return to shopping from the cart
    Then I reach the shopping page from the cart

  @sanity
  Scenario: Placing an order displays confirmation
    When I place the order
    Then the order confirmation is displayed
