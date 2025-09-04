@vegetable
Feature: Buy vegetables from GreenKart

  Scenario: Buy vegetables and verify in cart
    Given I open the GreenKart website
    And I see the homepage with the correct title
    When I add the following vegetables to the cart:
      | Vegetable       |
      | Brocolli - 1 Kg |
      | Beetroot - 1 Kg |
      | Tomato - 1 Kg   |
    And I open the cart
    Then I should see the following vegetables in the cart:
      | Vegetable       |
      | Brocolli - 1 Kg |
      | Beetroot - 1 Kg |
      | Tomato - 1 Kg   |
    When I proceed to checkout
