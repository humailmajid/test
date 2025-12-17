Feature: Ecomerce Order Placement
  @Regression
  Scenario: Place an order successfully
    Given when user login with "<username>" and "<password>"
    When user adds product "<productName>" to the cart
    Then fill the details to proceeds the order
    When user proceeds to checkout and places the order
    Then verify order is successfully placed and order id is generated



    Examples:
      | username              | password        | productName     |
      | humailmajid@gmail.com | xcz7A9.2TtFTQZa | ZARA COAT 3     |
      | humailmajid@gmail.com | xcz7A9.2TtFTQZa | ADIDAS ORIGINAL |
      | humailmajid@gmail.com | xcz7A9.2TtFTQZa | IPHONE 13 PRO   |

  @errorValidation
  Scenario: Login failed test
    Given when user login to Ecommerce2 with "<username>" and "<password>"
    Then verify error message is displayed for invalid login attempt

    Examples:
      | username | password |
      | admin    | wrong123 |
      | test     | pass123  |
      | null     | 12345    |