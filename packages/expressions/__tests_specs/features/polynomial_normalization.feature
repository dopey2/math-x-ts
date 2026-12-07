Feature: Polynomial normalization
  An expression with the unknown x is printed with implicit products: a number times a power of x is
  written "2x", "3x ^ {2}" (3 times x squared), coefficient first.
  The terms of every sum, inside parentheses too, are ordered by decreasing power of x.
  Terms of the same power keep their order. A moved term keeps its sign.


  Scenario: Expression "x" (the unknown alone)
    Given the expression "x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x"

  Scenario: Expression "2x" (implicit product)
    Given the expression "2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2x"

  Scenario: Expression "2 * x" (an explicit product of a number and x is written implicitly)
    Given the expression "2 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2x"

  Scenario: Expression "x * 2" (the coefficient goes first)
    Given the expression "x * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2x"

  Scenario: Expression "x ^ 2" (power of x)
    Given the expression "x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x ^ {2}"

  Scenario: Expression "3x ^ 2" (the power applies to x only)
    Given the expression "3x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3x ^ {2}"

  Scenario: Expression "3 * x ^ 2" (an explicit product with a power of x is written implicitly)
    Given the expression "3 * x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3x ^ {2}"

  Scenario: Expression "x ^ 2 * 3" (the coefficient goes first before a power of x)
    Given the expression "x ^ 2 * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3x ^ {2}"

  Scenario: Expression "-x" (negative unknown)
    Given the expression "-x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-x"

  Scenario: Expression "-2x" (negative coefficient)
    Given the expression "-2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-2x"

  Scenario: Expression "1x" (a coefficient of one is kept at parse)
    Given the expression "1x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "1x"

  Scenario: Expression "x * x" (a product of two unknowns is not merged at parse)
    Given the expression "x * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x * x"

  Scenario: Expression "2 * 3x" (a number times a monomial stays explicit)
    Given the expression "2 * 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 * 3x"

  Scenario: Expression "2x * -3x" (a negative operand gets a parenthesis)
    Given the expression "2x * -3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2x * (-3x)"

  Scenario: Expression "x - -2" (subtracting a negative gets a parenthesis)
    Given the expression "x - -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x - (-2)"

  Scenario: Expression "2 + x" (the constant goes last)
    Given the expression "2 + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x + 2"

  Scenario: Expression "2 + 3x + x ^ 2" (ordered by decreasing power)
    Given the expression "2 + 3x + x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x ^ {2} + 3x + 2"

  Scenario: Expression "x + x ^ 3 + x ^ 2" (ordered by decreasing power, no constant)
    Given the expression "x + x ^ 3 + x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x ^ {3} + x ^ {2} + x"

  Scenario: Expression "x ^ 2 + 3x + 2" (already ordered)
    Given the expression "x ^ 2 + 3x + 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x ^ {2} + 3x + 2"

  Scenario: Expression "2 + x + x" (terms of the same power keep their order)
    Given the expression "2 + x + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x + x + 2"

  Scenario: Expression "2 + 3x + 3 + 2x" (like terms end up side by side)
    Given the expression "2 + 3x + 3 + 2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3x + 2x + 2 + 3"

  Scenario: Expression "5 - x" (a subtracted term keeps its sign when it moves first)
    Given the expression "5 - x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-x + 5"

  Scenario: Expression "1 - x ^ 2" (a subtracted power keeps its sign when it moves first)
    Given the expression "1 - x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-x ^ {2} + 1"

  Scenario: Expression "4 - 2x + x ^ 2" (signs travel with their terms)
    Given the expression "4 - 2x + x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x ^ {2} - 2x + 4"

  Scenario: Expression "3 - 2x - x ^ 2" (every term subtracted but the constant)
    Given the expression "3 - 2x - x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-x ^ {2} - 2x + 3"

  Scenario: Expression "1 + x * 3" (a product is ordered by its power)
    Given the expression "1 + x * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3x + 1"

  Scenario: Expression "x + x * x" (a product of two unknowns has power two)
    Given the expression "x + x * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "x * x + x"

  Scenario: Expression "3x * (2 + 2x)" (a sum inside a parenthesis is ordered too)
    Given the expression "3x * (2 + 2x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3x * (2x + 2)"

  Scenario: Expression "(4x + 2) * (3 + 5x)" (each parenthesis is ordered)
    Given the expression "(4x + 2) * (3 + 5x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "(4x + 2) * (5x + 3)"

  Scenario: Expression "2 - (1 + x)" (a parenthesis is ordered by the power it holds)
    Given the expression "2 - (1 + x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-(x + 1) + 2"

  Scenario: Expression "2 + 3 * 4" (an expression without x is not reordered)
    Given the expression "2 + 3 * 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 + 3 * 4"

  Scenario: Expression "2x+1" (no spaces)
    Given the expression "2x+1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2x + 1"

  Scenario: Expression "2 * -x" (a negative unknown after an operator gets a parenthesis)
    Given the expression "2 * -x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 * (-x)"

  Scenario: Expression "-(-x)" (a minus in front of a negative unknown)
    Given the expression "-(-x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-(-x)"

  Scenario: Expression "2 - 3x * 2" (a subtracted product keeps its sign when it moves first)
    Given the expression "2 - 3x * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-3x * 2 + 2"

  Scenario: Expression "1 - (x + 1) ^ 2" (a subtracted power of a parenthesis keeps its sign when it moves first)
    Given the expression "1 - (x + 1) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-(x + 1) ^ {2} + 1"

  Scenario: Expression "2y" (another letter is an unknown too)
    Given the expression "2y"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2y"

