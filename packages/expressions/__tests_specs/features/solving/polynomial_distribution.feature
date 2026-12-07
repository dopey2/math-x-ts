Feature: Step by step distribution
  A factor times a parenthesis is distributed in one step: "a * (b + c)" gives "a * b + a * c",
  "a * (b - c)" gives "a * b - a * c". A double distribution is one step too:
  "(a + b) * (c + d)" gives "a * c + a * d + b * c + b * d", the sign of each product is the product
  of the signs in front of its terms. The factors are copied as they are: a negative number keeps
  its own sign and shows the sign rule later.
  Then the products are computed (sharing a step), then like terms are combined.
  Every step is printed normalized: "2 * x" prints "2x", "x * 3" prints "3x".
  When a step leaves terms out of order, the next step orders them before combining.
  A power of a sum is first written as a product.


  Scenario: Expression "3x * (2x + 2)" (a monomial times a sum)
    Given the expression "3x * (2x + 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x * (2x + 2)"
    Then step 1 should be "3x * 2x + 3x * 2"
    Then the simplified form should be "6x ^ {2} + 6x"

  Scenario: Expression "3x * (2 + 2x)" (the parenthesis is ordered first)
    Given the expression "3x * (2 + 2x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x * (2x + 2)"
    Then step 1 should be "3x * 2x + 3x * 2"
    Then the simplified form should be "6x ^ {2} + 6x"

  Scenario: Expression "2 * (x + 3)" (a number times a sum)
    Given the expression "2 * (x + 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (x + 3)"
    Then step 1 should be "2x + 2 * 3"
    Then the simplified form should be "2x + 6"

  Scenario: Expression "(x + 3) * 2" (a sum times a number)
    Given the expression "(x + 3) * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 3) * 2"
    Then step 1 should be "2x + 3 * 2"
    Then the simplified form should be "2x + 6"

  Scenario: Expression "2 * (x - 3)" (a number times a difference)
    Given the expression "2 * (x - 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (x - 3)"
    Then step 1 should be "2x - 2 * 3"
    Then the simplified form should be "2x - 6"

  Scenario: Expression "-2 * (x - 3)" (a negative factor shows the sign rule after the product)
    Given the expression "-2 * (x - 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2 * (x - 3)"
    Then step 1 should be "-2x - (-2) * 3"
    Then step 2 should be "-2x - (-6)"
    Then the simplified form should be "-2x + 6"

  Scenario: Expression "x * (x + 1)" (x times a sum)
    Given the expression "x * (x + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x * (x + 1)"
    Then step 1 should be "x * x + 1x"
    Then the simplified form should be "x ^ {2} + x"

  Scenario: Expression "x * (x ^ 2 - x)" (the exponents add in each product)
    Given the expression "x * (x ^ 2 - x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x * (x ^ {2} - x)"
    Then step 1 should be "x * x ^ {2} - x * x"
    Then the simplified form should be "x ^ {3} - x ^ {2}"

  Scenario: Expression "2 * (x + 1) + 3" (the constants combine after the distribution)
    Given the expression "2 * (x + 1) + 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (x + 1) + 3"
    Then step 1 should be "2x + 2 * 1 + 3"
    Then step 2 should be "2x + 2 + 3"
    Then the simplified form should be "2x + 5"

  Scenario: Expression "2 * (3x + 1) - 4x" (the distribution leaves terms out of order)
    Given the expression "2 * (3x + 1) - 4x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (3x + 1) - 4x"
    Then step 1 should be "2 * 3x + 2 * 1 - 4x"
    Then step 2 should be "6x + 2 - 4x"
    Then step 3 should be "6x - 4x + 2"
    Then the simplified form should be "2x + 2"

  Scenario: Expression "x * (x + 1) + x ^ 2" (the products leave like terms apart)
    Given the expression "x * (x + 1) + x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x * (x + 1) + x ^ {2}"
    Then step 1 should be "x * x + 1x + x ^ {2}"
    Then step 2 should be "x ^ {2} + x + x ^ {2}"
    Then step 3 should be "x ^ {2} + x ^ {2} + x"
    Then the simplified form should be "2x ^ {2} + x"

  Scenario: Expression "3 * (x + 2) - 2 * (x - 1)" (two distributions share a step, the subtracted one keeps its parenthesis)
    Given the expression "3 * (x + 2) - 2 * (x - 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 * (x + 2) - 2 * (x - 1)"
    Then step 1 should be "3x + 3 * 2 - (2x - 2 * 1)"
    Then step 2 should be "3x + 6 - (2x - 2)"
    Then step 3 should be "3x + 6 - 2x + 2"
    Then step 4 should be "3x - 2x + 6 + 2"
    Then the simplified form should be "x + 8"

  Scenario: Expression "-(x + 2)" (a minus in front of a parenthesis changes every sign)
    Given the expression "-(x + 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(x + 2)"
    Then the simplified form should be "-x - 2"

  Scenario: Expression "-(x - 3)" (a minus in front of a difference)
    Given the expression "-(x - 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(x - 3)"
    Then the simplified form should be "-x + 3"

  Scenario: Expression "5 - (x - 3)" (the subtracted parenthesis moves first, then is removed)
    Given the expression "5 - (x - 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(x - 3) + 5"
    Then step 1 should be "-x + 3 + 5"
    Then the simplified form should be "-x + 8"

  Scenario: Expression "x ^ 2 - (2x - 1)" (subtracting a parenthesis after a square)
    Given the expression "x ^ 2 - (2x - 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} - (2x - 1)"
    Then the simplified form should be "x ^ {2} - 2x + 1"

  Scenario: Expression "(x + 2) * (x + 3)" (double distribution)
    Given the expression "(x + 2) * (x + 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 2) * (x + 3)"
    Then step 1 should be "x * x + 3x + 2x + 2 * 3"
    Then step 2 should be "x ^ {2} + 3x + 2x + 6"
    Then the simplified form should be "x ^ {2} + 5x + 6"

  Scenario: Expression "(4x + 2) * (3 + 5x)" (double distribution after ordering the parenthesis)
    Given the expression "(4x + 2) * (3 + 5x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(4x + 2) * (5x + 3)"
    Then step 1 should be "4x * 5x + 4x * 3 + 2 * 5x + 2 * 3"
    Then step 2 should be "20x ^ {2} + 12x + 10x + 6"
    Then the simplified form should be "20x ^ {2} + 22x + 6"

  Scenario: Expression "(x - 2) * (x - 3)" (minus times minus gives plus)
    Given the expression "(x - 2) * (x - 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x - 2) * (x - 3)"
    Then step 1 should be "x * x - 3x - 2x + 2 * 3"
    Then step 2 should be "x ^ {2} - 3x - 2x + 6"
    Then the simplified form should be "x ^ {2} - 5x + 6"

  Scenario: Expression "(x - 1) * (x + 1)" (the x terms cancel out)
    Given the expression "(x - 1) * (x + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x - 1) * (x + 1)"
    Then step 1 should be "x * x + 1x - 1x - 1 * 1"
    Then step 2 should be "x ^ {2} + x - x - 1"
    Then the simplified form should be "x ^ {2} - 1"

  Scenario: Expression "(2x + 1) * (x - 3)" (coefficients and signs together)
    Given the expression "(2x + 1) * (x - 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2x + 1) * (x - 3)"
    Then step 1 should be "2x * x - 2x * 3 + 1x - 1 * 3"
    Then step 2 should be "2x ^ {2} - 6x + x - 3"
    Then the simplified form should be "2x ^ {2} - 5x - 3"

  Scenario: Expression "(x + 3) ^ 2" (a square of a sum is written as a product)
    Given the expression "(x + 3) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 3) ^ {2}"
    Then step 0 in tex should be "(x + 3)^{2}"
    Then step 1 should be "(x + 3) * (x + 3)"
    Then step 2 should be "x * x + 3x + 3x + 3 * 3"
    Then step 3 should be "x ^ {2} + 3x + 3x + 9"
    Then the simplified form should be "x ^ {2} + 6x + 9"

  Scenario: Expression "(x - 3) ^ 2" (a square of a difference)
    Given the expression "(x - 3) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x - 3) ^ {2}"
    Then step 1 should be "(x - 3) * (x - 3)"
    Then step 2 should be "x * x - 3x - 3x + 3 * 3"
    Then step 3 should be "x ^ {2} - 3x - 3x + 9"
    Then the simplified form should be "x ^ {2} - 6x + 9"

  Scenario: Expression "(2x + 1) ^ 2" (a square with a coefficient)
    Given the expression "(2x + 1) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2x + 1) ^ {2}"
    Then step 1 should be "(2x + 1) * (2x + 1)"
    Then step 2 should be "2x * 2x + 2x * 1 + 1 * 2x + 1 * 1"
    Then step 3 should be "4x ^ {2} + 2x + 2x + 1"
    Then the simplified form should be "4x ^ {2} + 4x + 1"

  Scenario: Expression "(x + 1) ^ 3" (a cube is written as a product, then distributed left to right)
    Given the expression "(x + 1) ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 1) ^ {3}"
    Then step 1 should be "(x + 1) * (x + 1) * (x + 1)"
    Then step 2 should be "(x * x + 1x + 1x + 1 * 1) * (x + 1)"
    Then step 3 should be "(x ^ {2} + x + x + 1) * (x + 1)"
    Then step 4 should be "(x ^ {2} + 2x + 1) * (x + 1)"
    Then step 5 should be "x ^ {2} * x + 1x ^ {2} + 2x * x + 2x * 1 + 1x + 1 * 1"
    Then step 6 should be "x ^ {3} + x ^ {2} + 2x ^ {2} + 2x + x + 1"
    Then the simplified form should be "x ^ {3} + 3x ^ {2} + 3x + 1"

  Scenario: Expression "(x + 1) ^ 0" (a sum to the power zero is one)
    Given the expression "(x + 1) ^ 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 1) ^ {0}"
    Then last step should be "1"

  Scenario: Expression "2 * (x + 1) * 3" (a distribution inside a chain keeps its parenthesis)
    Given the expression "2 * (x + 1) * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * (x + 1) * 3"
    Then step 1 should be "(2x + 2 * 1) * 3"
    Then step 2 should be "(2x + 2) * 3"
    Then step 3 should be "2x * 3 + 2 * 3"
    Then the simplified form should be "6x + 6"

  Scenario: Expression "(x + 1) * (x + 2) * 2" (a double distribution, then a number)
    Given the expression "(x + 1) * (x + 2) * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 1) * (x + 2) * 2"
    Then step 1 should be "(x * x + 2x + 1x + 1 * 2) * 2"
    Then step 2 should be "(x ^ {2} + 2x + x + 2) * 2"
    Then step 3 should be "(x ^ {2} + 3x + 2) * 2"
    Then step 4 should be "2x ^ {2} + 3x * 2 + 2 * 2"
    Then the simplified form should be "2x ^ {2} + 6x + 4"

  Scenario: Expression "(x + 1) * (x - 1) - x ^ 2" (every x term cancels out)
    Given the expression "(x + 1) * (x - 1) - x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 1) * (x - 1) - x ^ {2}"
    Then step 1 should be "x * x - 1x + 1x - 1 * 1 - x ^ {2}"
    Then step 2 should be "x ^ {2} - x + x - 1 - x ^ {2}"
    Then step 3 should be "x ^ {2} - x ^ {2} - x + x - 1"
    Then last step should be "-1"

