Feature: Step by step like terms
  Like terms (same power of x) are combined directly: "2x + 3x" gives "5x".
  Each group of like terms combines its first two terms at a time, left to right, like "1 + 2 + 3 + 4".
  Groups of different powers are independent, so they share a step.
  A group that cancels out disappears, a coefficient of one is not written.


  Scenario: Expression "x + x" (two unknowns)
    Given the expression "x + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + x"
    Then the simplified form should be "2x"

  Scenario: Expression "2 + x + x" (the constant goes last, then like terms combine)
    Given the expression "2 + x + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + x + 2"
    Then the simplified form should be "2x + 2"

  Scenario: Expression "2x + 3x" (sum of like terms)
    Given the expression "2x + 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x + 3x"
    Then step 0 in tex should be "2x + 3x"
    Then the simplified form should be "5x"

  Scenario: Expression "2 * x + 3 * x" (explicit products give the same steps)
    Given the expression "2 * x + 3 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x + 3x"
    Then the simplified form should be "5x"

  Scenario: Expression "5x - 2x" (difference of like terms)
    Given the expression "5x - 2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "5x - 2x"
    Then the simplified form should be "3x"

  Scenario: Expression "2x - 5x" (the difference is negative)
    Given the expression "2x - 5x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x - 5x"
    Then the simplified form should be "-3x"

  Scenario: Expression "3x - 4x" (a coefficient of minus one is not written)
    Given the expression "3x - 4x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x - 4x"
    Then the simplified form should be "-x"

  Scenario: Expression "x - x" (like terms cancel out)
    Given the expression "x - x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x - x"
    Then last step should be "0"

  Scenario: Expression "-2x + 2x" (like terms cancel out from a negative)
    Given the expression "-2x + 2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2x + 2x"
    Then last step should be "0"

  Scenario: Expression "-x - x" (both terms negative)
    Given the expression "-x - x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-x - x"
    Then the simplified form should be "-2x"

  Scenario: Expression "x + x + x" (three like terms, left to right)
    Given the expression "x + x + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + x + x"
    Then step 1 should be "2x + x"
    Then the simplified form should be "3x"

  Scenario: Expression "2 + 3x + 3 + 2x" (the x terms and the constants combine in the same step)
    Given the expression "2 + 3x + 3 + 2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x + 2x + 2 + 3"
    Then the simplified form should be "5x + 5"

  Scenario: Expression "x + 1 + x + 2 + x" (two groups, the longer one needs one more step)
    Given the expression "x + 1 + x + 2 + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + x + x + 1 + 2"
    Then step 1 should be "2x + x + 3"
    Then the simplified form should be "3x + 3"

  Scenario: Expression "x ^ 2 + x ^ 2" (like squares)
    Given the expression "x ^ 2 + x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} + x ^ {2}"
    Then step 0 in tex should be "x^{2} + x^{2}"
    Then the simplified form should be "2x ^ {2}"

  Scenario: Expression "3x ^ 2 - x ^ 2" (difference of like squares)
    Given the expression "3x ^ 2 - x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x ^ {2} - x ^ {2}"
    Then the simplified form should be "2x ^ {2}"

  Scenario: Expression "x ^ 2 + 2x + 3x ^ 2 + x" (two groups of different powers)
    Given the expression "x ^ 2 + 2x + 3x ^ 2 + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} + 3x ^ {2} + 2x + x"
    Then the simplified form should be "4x ^ {2} + 3x"

  Scenario: Expression "2x ^ 3 + x - x ^ 3 + 4 - 3x" (three groups, signs travel with their terms)
    Given the expression "2x ^ 3 + x - x ^ 3 + 4 - 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x ^ {3} - x ^ {3} + x - 3x + 4"
    Then the simplified form should be "x ^ {3} - 2x + 4"

  Scenario: Expression "5 - x - 2x" (the negative x terms move first)
    Given the expression "5 - x - 2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-x - 2x + 5"
    Then the simplified form should be "-3x + 5"

  Scenario: Expression "3x - 3x + 2" (a group that cancels out disappears)
    Given the expression "3x - 3x + 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x - 3x + 2"
    Then last step should be "2"

  Scenario: Expression "x + 2 - x" (the x terms are brought together, then cancel out)
    Given the expression "x + 2 - x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x - x + 2"
    Then last step should be "2"

  Scenario: Expression "x ^ 2 + 3x - 3x + 1" (a cancelled group in the middle disappears)
    Given the expression "x ^ 2 + 3x - 3x + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} + 3x - 3x + 1"
    Then the simplified form should be "x ^ {2} + 1"

  Scenario: Expression "x - -x" (subtracting a negative shows the sign rule)
    Given the expression "x - -x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x - (-x)"
    Then step 1 should be "x + x"
    Then the simplified form should be "2x"

  Scenario: Expression "x + -2x" (adding a negative shows the sign rule)
    Given the expression "x + -2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + (-2x)"
    Then step 1 should be "x - 2x"
    Then the simplified form should be "-x"

  Scenario: Expression "1x" (a coefficient of one is not written)
    Given the expression "1x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1x"
    Then the simplified form should be "x"

  Scenario: Expression "0x + 3" (zero times x is zero)
    Given the expression "0x + 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0x + 3"
    Then step 1 should be "0 + 3"
    Then last step should be "3"

  Scenario: Expression "2x + 3 * 4" (the numbers still solve next to an unknown)
    Given the expression "2x + 3 * 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x + 3 * 4"
    Then the simplified form should be "2x + 12"

  Scenario: Expression "(x + x) + 1" (like terms inside a parenthesis)
    Given the expression "(x + x) + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + x) + 1"
    Then the simplified form should be "2x + 1"

  Scenario: Expression "x - x + x - x" (two pairs cancel out, left to right)
    Given the expression "x - x + x - x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x - x + x - x"
    Then step 1 should be "x - x"
    Then last step should be "0"

  Scenario: Expression "2x - -3" (subtracting a negative number shows the sign rule)
    Given the expression "2x - -3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x - (-3)"
    Then the simplified form should be "2x + 3"

  Scenario: Expression "2y + 3y" (another letter is an unknown too)
    Given the expression "2y + 3y"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2y + 3y"
    Then the simplified form should be "5y"

  Scenario: Expression "x + {4} / {2}" (a fraction next to an unknown is still simplified)
    Given the expression "x + {4} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + {4} / {2}"
    Then the simplified form should be "x + 2"

  Scenario: Expression "x + (x + 1)" (an added parenthesis is removed)
    Given the expression "x + (x + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x + (x + 1)"
    Then step 1 should be "x + x + 1"
    Then the simplified form should be "2x + 1"

  Scenario: Expression "x - (x + 1)" (a subtracted parenthesis changes every sign, the x terms cancel out)
    Given the expression "x - (x + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x - (x + 1)"
    Then step 1 should be "x - x - 1"
    Then last step should be "-1"

  Scenario: Expression "(2x + 3) - (x - 1)" (two parentheses are removed in the same step)
    Given the expression "(2x + 3) - (x - 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2x + 3) - (x - 1)"
    Then step 1 should be "2x + 3 - x + 1"
    Then step 2 should be "2x - x + 3 + 1"
    Then the simplified form should be "x + 4"

  Scenario: Expression "-(x + 2) + x" (the signs change, then the terms are ordered and cancel out)
    Given the expression "-(x + 2) + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(x + 2) + x"
    Then step 1 should be "-x - 2 + x"
    Then step 2 should be "-x + x - 2"
    Then last step should be "-2"

