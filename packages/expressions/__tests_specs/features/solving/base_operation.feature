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

  Scenario: Expression "1 + 2 + 3 + 4" (a chain of additions, left to right)
    Given the expression "1 + 2 + 3 + 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 + 2 + 3 + 4"
    Then step 1 should be "3 + 3 + 4"
    Then step 2 should be "6 + 4"
    Then last step should be "10"

  Scenario: Expression "10 - 3 - 2" (subtraction is left to right)
    Given the expression "10 - 3 - 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "10 - 3 - 2"
    Then step 1 should be "7 - 2"
    Then last step should be "5"

  Scenario: Expression "8 : 4 : 2" (division is left to right)
    Given the expression "8 : 4 : 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "8 : 4 : 2"
    Then step 1 should be "2 : 2"
    Then last step should be "1"

  Scenario: Expression "12 : 3 * 2" (division then multiplication, left to right)
    Given the expression "12 : 3 * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "12 : 3 * 2"
    Then step 1 should be "4 * 2"
    Then last step should be "8"

  Scenario: Expression "2 * 3 * 4" (a chain of products)
    Given the expression "2 * 3 * 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * 3 * 4"
    Then step 1 should be "6 * 4"
    Then last step should be "24"

  Scenario: Expression "2 * 3 + 4 * 5" (two independent products share a step)
    Given the expression "2 * 3 + 4 * 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * 3 + 4 * 5"
    Then step 1 should be "6 + 20"
    Then last step should be "26"

  Scenario: Expression "10 - 2 * 3 + 1" (product inside a chain)
    Given the expression "10 - 2 * 3 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "10 - 2 * 3 + 1"
    Then step 1 should be "10 - 6 + 1"
    Then step 2 should be "4 + 1"
    Then last step should be "5"

  Scenario: Expression "5 - 5" (the result is zero)
    Given the expression "5 - 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "5 - 5"
    Then last step should be "0"

  Scenario: Expression "0 - 5" (subtracting from zero)
    Given the expression "0 - 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0 - 5"
    Then last step should be "-5"

  Scenario: Expression "5 * 0" (product by zero)
    Given the expression "5 * 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "5 * 0"
    Then last step should be "0"

  Scenario: Expression "0 : 5" (zero divided by a number)
    Given the expression "0 : 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0 : 5"
    Then last step should be "0"

  Scenario: Expression "1 + 1 : 2" (an uneven division inside a sum)
    Given the expression "1 + 1 : 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 + 1 : 2"
    Then step 1 should be "1 + {1} / {2}"
    Then step 2 should be "{1} / {1} + {1} / {2}"
    Then step 3 should be "{1 * 2} / {1 * 2} + {1} / {2}"
    Then step 4 should be "{2} / {2} + {1} / {2}"
    Then step 5 should be "{2 + 1} / {2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "7.5 : 2" (a decimal divided by a number stays a decimal)
    Given the expression "7.5 : 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "7.5 : 2"
    Then last step should be "3.75"

  Scenario: Expression "0.5 + 1" (a decimal plus a number)
    Given the expression "0.5 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0.5 + 1"
    Then last step should be "1.5"

  Scenario: Expression "1.5 * 2" (a decimal times a number gives a whole number)
    Given the expression "1.5 * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1.5 * 2"
    Then last step should be "3"
