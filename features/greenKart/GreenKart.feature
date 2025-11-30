Feature: GreenKart Shopping Cart

    In order to learn how to use Serenity/JS with Cucumber and Playwright
    As a Curious Developer
    I'd like to see an example of shopping cart functionality

    Background:
        Given User starts with the GreenKart

    Scenario Outline: Search products
        When the user type "<product>" in the field search products
        Then the user should see "<product>" in the results
        Examples:
            | product    |
            | Brocolli   |
            | Cucumber   |
            | Carrot     |
            | Beans      |
            | Tomato     |

    
    Scenario: Search for a non-existing product
        When the user type a product does not exist "Currants" in the field search products
        Then the user should see the text "Sorry, no products matched your search!" in the results

    Scenario Outline: Modify product quantity and validate number of products
        When the user type "<product>" in the field search products
        And the user increases the quantity to "<quantity>"
        Then in the quantity field the user should see "<quantity>" products
        Examples:
            | product   | quantity |
            | Brocolli  | 3        |
            | Cucumber  | 5        |
            | Carrot    | 2        |

    Scenario Outline: Add product to the cart and validate
        When the user select one "<product>" to add to the cart
        Then the "<product>" should be displayed in the cart icon
        Examples:
            | product   |
            | Tomato    |
            | Pumpkin   |
            | Mango     | 

    @BuyProducts
    Scenario Outline: Buy a product
        When the user type "<product>" in the field search products
        And the user increases the quantity to "<quantity>"
        And the user select product to add to the cart
        And the "<product>" should be displayed in the cart icon
        And the user proceeds to checkout
        And the user should see the product "<product>" with quantity "<quantity>" in the checkout page
        And the user selects "<country>" and terms and conditions
        Then the user should see the order confirmation message  "<message>"
        Examples:
            | product      | quantity | country    | message                                                                                        |
            | Pumpkin      |    4     | Colombia   | Thank you, your order has been placed successfully You'll be redirected to Home page shortly!! |  
            | Raspberry    |    2     | Australia  | Thank you, your order has been placed successfully You'll be redirected to Home page shortly!! |
            | Water Melon  |    5     | India      | Thank you, your order has been placed successfully You'll be redirected to Home page shortly!! |