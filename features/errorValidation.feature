Feature: Greeting
    @errorValidation
    Scenario: Login failed test
        Given when user login to Ecommerce2 with "<username>" and "<password>"
        Then verify error message is displayed for invalid login attempt

        Examples:
            | username | password |
            | admin    | wrong123 |
            | test     | pass123  |
            | null     | 12345    |