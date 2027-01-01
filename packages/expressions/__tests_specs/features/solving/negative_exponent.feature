Feature: Minus in front of a power
  An exponent binds tighter than a minus: -3 ^ 2 means -(3 ^ 2) = -9, wherever it appears.
  The parser makes it explicit by normalizing -3 ^ 2 to -(3 ^ 2).
  A negative base is written {-3} ^ 2 or (-3) ^ 2, see exponent.feature.


  Scenario: Expression "-3 ^ 2"
    Given the expression "-3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(3 ^ {2})"
    Then step 0 in tex should be "-(3^{2})"
    Then step 1 should be "-(9)"
    Then last step should be "-9"

  Scenario: Expression "2 * -3 ^ 2" (after an operator)
    Given the expression "2 * -3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * -(3 ^ {2})"
    Then step 0 in tex should be "2 \times -(3^{2})"
    Then step 1 should be "2 * -(9)"
    Then step 2 should be "2 * (-9)"
    Then last step should be "-18"

  Scenario: Expression "1 - -3 ^ 2" (after a minus)
    Given the expression "1 - -3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 - -(3 ^ {2})"
    Then step 1 should be "1 - -(9)"
    Then step 2 should be "1 - (-9)"
    Then step 3 should be "1 + 9"
    Then last step should be "10"

  Scenario: Expression "-3 ^ {1 + 1}" (exponent is a group)
    Given the expression "-3 ^ {1 + 1}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(3 ^ {1 + 1})"
    Then step 1 should be "-(3 ^ {2})"
    Then step 2 should be "-(9)"
    Then last step should be "-9"

  Scenario: Negating a power with a negative exponent after multiplication
    Given the expression "2 * -2 ^ -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * -(2 ^ {-2})"
    Then the expression should evaluate to -0.5

  Scenario: Negating a power with a negative exponent after subtraction
    Given the expression "1 - -2 ^ -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 - -(2 ^ {-2})"
    Then the expression should evaluate to 1.25

  Scenario: Negating a power with a negative group exponent containing subtraction
    Given the expression "2 * -2 ^ -(3 - 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * -(2 ^ {-(3 - 1)})"
    Then the expression should evaluate to -0.5

  Scenario: Negating a power with a double-negated exponent
    Given the expression "2 * -2 ^ --2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * -(2 ^ {(-(-2))})"
    Then the expression should evaluate to -8

  Scenario: An explicitly negative base in the same product
    Given the expression "2 * (-2) ^ -2"
    Then the expression should evaluate to 0.5

  Scenario: Expression "-2 ^ 3 + 1" (inside an expression)
    Given the expression "-2 ^ 3 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(2 ^ {3}) + 1"
    Then step 1 should be "-(8) + 1"
    Then step 2 should be "-8 + 1"
    Then last step should be "-7"
