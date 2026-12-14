@regression
Feature: Shopping page
  As a signed-in user
  I want to browse and filter products
  So that I can add products to my cart

  Background:
    Given I am signed in
    And I am on the shopping page

  Scenario: Product catalog displays products and add-to-cart actions
    Then the product catalog shows products with Add to Cart actions

  Scenario: Category filter narrows the product list
    When I filter the product list by category "Fruits"
    Then only products in the "Fruits" category are listed

  Scenario: Search and price filters narrow results
    When I search products for "Laptop"
    Then the product list shows 1 result named "Laptop"
    When I select the price range "Under $25"
    Then the product list has no results
    When I select the price range "Over $500"
    Then the product list shows 1 result named "Laptop"

  @sanity
  Scenario: Adding a product updates the cart count
    When I add Mango to the cart
    Then the cart count is 1
