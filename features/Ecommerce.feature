
Feature: Ecommerce Validation   

  Scenario: Placing an order
    Given a login to the ecommerce application with "shabiali09@gmail.com" and "Shabi@li786"
    When Add a "ZARA COAT 3" to the cart
    Then Verify "ZARA COAT 3" is displayed to the cart
    When Enter valid details and Place the order
    Then Verify order is present in the OrderHistory