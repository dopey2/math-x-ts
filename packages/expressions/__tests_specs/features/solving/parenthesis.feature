Feature: Step by step parenthesis
  Check step by step solution for the following expressions

  Scenario: Expression "2 * (3 + 4)"
    Given the expression "2 * (3 + 4)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (3 + 4)"
    Then step 1 should be "2 * 7"
    Then last step should be "14"

  Scenario: Expression "10 - (2 * 3)"
    Given the expression "10 - (2 * 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "10 - (2 * 3)"
    Then step 1 should be "10 - 6"
    Then last step should be "4"

  Scenario: Expression "10 - (2 * 3)"
    Given the expression "10 - (2 * 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "10 - (2 * 3)"
    Then step 1 should be "10 - 6"
    Then last step should be "4"

  Scenario: Expression "-10 - (2 * 3)"
    Given the expression "-10 - (2 * 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-10 - (2 * 3)"
    Then step 1 should be "-10 - 6"
    Then last step should be "-16"

  Scenario: Expression "-10 - (2 * 3) + 5"
    Given the expression "-10 - (2 * 3) + 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-10 - (2 * 3) + 5"
    Then step 1 should be "-10 - 6 + 5"
    Then step 2 should be "-16 + 5"
    Then last step should be "-11"

  Scenario: Expression "(2 + 3) * (4 + 5)"
    Given the expression "(2 + 3) * (4 + 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2 + 3) * (4 + 5)"
    Then step 1 should be "5 * 9"
    Then last step should be "45"

  Scenario: Expression "(2 * 3) + (4 * 5)"
    Given the expression "(2 * 3) + (4 * 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2 * 3) + (4 * 5)"
    Then step 1 should be "6 + 20"
    Then last step should be "26"

  Scenario: Expression "(2 * 3) - (4 * 5)"
    Given the expression "(2 * 3) - (4 * 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2 * 3) - (4 * 5)"
    Then step 1 should be "6 - 20"
    Then last step should be "-14"

  Scenario: Expression "(3 + (2 * 3)) * 2"
    Given the expression "(3 + (2 * 3)) * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(3 + (2 * 3)) * 2"
    Then step 1 should be "(3 + 6) * 2"
    Then step 2 should be "9 * 2"
    Then last step should be "18"

  Scenario: Expression "(3 + (2 * 3)) * 2 + 2"
    Given the expression "(3 + (2 * 3)) * 2 + 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(3 + (2 * 3)) * 2 + 2"
    Then step 1 should be "(3 + 6) * 2 + 2"
    Then step 2 should be "9 * 2 + 2"
    Then step 3 should be "18 + 2"
    Then last step should be "20"

  Scenario: Expression "(3 + (2 * 3)) * 2 - (4 + 5)"
    Given the expression "(3 + (2 * 3)) * 2 - (4 + 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(3 + (2 * 3)) * 2 - (4 + 5)"
    Then step 1 should be "(3 + 6) * 2 - 9"
    Then step 2 should be "9 * 2 - 9"
    Then step 3 should be "18 - 9"
    Then last step should be "9"

  Scenario: Expression "(3 + (2 * 3)) * 2 - (4 + 5) * 2"
    Given the expression "(3 + (2 * 3)) * 2 - (4 + 5) * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(3 + (2 * 3)) * 2 - (4 + 5) * 2"
    Then step 1 should be "(3 + 6) * 2 - 9 * 2"
    Then step 2 should be "9 * 2 - 18"
    Then step 3 should be "18 - 18"
    Then last step should be "0"

  Scenario: Expression "(1 + 1)"
    Given the expression "(1 + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(1 + 1)"
    Then last step should be "2"

  Scenario: Expression "(1 + 1) * (2 + 2) + (3 + 3)"
    Given the expression "(1 + 1) * (2 + 2) + (3 + 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(1 + 1) * (2 + 2) + (3 + 3)"
    Then step 1 should be "2 * 4 + 6"
    Then step 2 should be "8 + 6"
    Then last step should be "14"

  Scenario: Expression "2 - (3 - 5)" (a parenthesis gives a negative after a minus)
    Given the expression "2 - (3 - 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 - (3 - 5)"
    Then step 1 should be "2 - (-2)"
    Then step 2 should be "2 + 2"
    Then last step should be "4"

  Scenario: Expression "2 * (3 - 5)" (a parenthesis gives a negative after a product)
    Given the expression "2 * (3 - 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (3 - 5)"
    Then step 1 should be "2 * (-2)"
    Then last step should be "-4"

  Scenario: Expression "((1 + 2))" (redundant nested parenthesis)
    Given the expression "((1 + 2))"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "((1 + 2))"
    Then last step should be "3"

  Scenario: Expression "12 : (2 + 1)" (divisor in parenthesis)
    Given the expression "12 : (2 + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "12 : (2 + 1)"
    Then step 1 should be "12 : 3"
    Then last step should be "4"

  Scenario: Expression "(8 - 2) : (1 + 2)" (both sides of a division in parenthesis)
    Given the expression "(8 - 2) : (1 + 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(8 - 2) : (1 + 2)"
    Then step 1 should be "6 : 3"
    Then last step should be "2"

  Scenario: Expression "(2 + 3) * 4 - (1 + 1) ^ 2" (parenthesis, product and power)
    Given the expression "(2 + 3) * 4 - (1 + 1) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2 + 3) * 4 - (1 + 1) ^ {2}"
    Then step 1 should be "5 * 4 - 2 ^ {2}"
    Then step 2 should be "20 - 4"
    Then last step should be "16"
