Feature: Step by step base operations
  Check step by step solution for the following expressions

  Scenario: Expression "1 + 1"
    Given the expression "1 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 + 1"
    Then last step should be "2"

  Scenario: Expression "2 - 1"
    Given the expression "2 - 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 - 1"
    Then last step should be "1"

  Scenario: Expression "2 * 2"
    Given the expression "2 * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * 2"
    Then last step should be "4"

  Scenario: Expression "4 : 2"
    Given the expression "4 : 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "4 : 2"
    Then last step should be "2"

  Scenario: Expression "1 + 2 * 3"
    Given the expression "1 + 2 * 3"
    When the expression is parsed
    Then step 0 should be "1 + 2 * 3"
    Then step 1 should be "1 + 6"
    Then last step should be "7"

  Scenario: Expression "1 + 4 : 2"
    Given the expression "1 + 4 : 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 + 4 : 2"
    Then step 1 should be "1 + 2"
    Then last step should be "3"

  Scenario: Expression "9 : 4" (an uneven division gives a fraction)
    Given the expression "9 : 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "9 : 4"
    Then last step should be "{9} / {4}"

  Scenario: Expression "7 : 3" (an uneven division gives a fraction)
    Given the expression "7 : 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "7 : 3"
    Then last step should be "{7} / {3}"

  Scenario: Expression "6 : 4" (the fraction is then reduced)
    Given the expression "6 : 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : 4"
    Then step 1 should be "{6} / {4}"
    Then step 2 should be "{6 : 2} / {4 : 2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "9 : -4" (the sign goes in the numerator)
    Given the expression "9 : -4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "9 : (-4)"
    Then last step should be "{-9} / {4}"

  Scenario: Expression "9 : 4 * 4" (the fraction keeps the result exact)
    Given the expression "9 : 4 * 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "9 : 4 * 4"
    Then step 1 should be "{9} / {4} * 4"
    Then step 2 should be "{9 * 4} / {4}"
    Then step 3 should be "{36} / {4}"
    Then last step should be "9"

  Scenario: Expression "8 : 4" (an even division stays a number)
    Given the expression "8 : 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "8 : 4"
    Then last step should be "2"
