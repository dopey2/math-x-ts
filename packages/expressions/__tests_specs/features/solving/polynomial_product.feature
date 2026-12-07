Feature: Step by step products and powers of monomials
  A product of monomials is computed directly: "3x * 2x" gives "6x ^ {2}".
  A chain of products goes left to right, like "2 * 3 * 4".
  A power of a monomial is computed directly: "(2x) ^ {2}" gives "4x ^ {2}".


  Scenario: Expression "x * x" (x times x is x squared)
    Given the expression "x * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x * x"
    Then the simplified form should be "x ^ {2}"

  Scenario: Expression "3x * 2x" (product of two monomials)
    Given the expression "3x * 2x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x * 2x"
    Then the simplified form should be "6x ^ {2}"

  Scenario: Expression "2 * 3x" (a number times a monomial)
    Given the expression "2 * 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * 3x"
    Then the simplified form should be "6x"

  Scenario: Expression "3x * 2" (a monomial times a number)
    Given the expression "3x * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x * 2"
    Then the simplified form should be "6x"

  Scenario: Expression "x * x * x" (a chain of products, left to right)
    Given the expression "x * x * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x * x * x"
    Then step 1 should be "x ^ {2} * x"
    Then the simplified form should be "x ^ {3}"

  Scenario: Expression "x * 3 * x" (the coefficient goes first, then the product)
    Given the expression "x * 3 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x * x"
    Then the simplified form should be "3x ^ {2}"

  Scenario: Expression "x ^ 2 * x" (the exponents add)
    Given the expression "x ^ 2 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} * x"
    Then the simplified form should be "x ^ {3}"

  Scenario: Expression "x ^ 2 * x ^ 3" (the exponents add)
    Given the expression "x ^ 2 * x ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} * x ^ {3}"
    Then the simplified form should be "x ^ {5}"

  Scenario: Expression "2x ^ 2 * 3x" (coefficients multiply, exponents add)
    Given the expression "2x ^ 2 * 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x ^ {2} * 3x"
    Then the simplified form should be "6x ^ {3}"

  Scenario: Expression "-2x * 3x" (a negative times a positive)
    Given the expression "-2x * 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2x * 3x"
    Then the simplified form should be "-6x ^ {2}"

  Scenario: Expression "2x * -3x" (a positive times a negative)
    Given the expression "2x * -3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x * (-3x)"
    Then the simplified form should be "-6x ^ {2}"

  Scenario: Expression "-x * -x" (a negative times a negative)
    Given the expression "-x * -x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-x * (-x)"
    Then the simplified form should be "x ^ {2}"

  Scenario: Expression "(2x) ^ 2" (power of a monomial)
    Given the expression "(2x) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2x) ^ {2}"
    Then step 0 in tex should be "(2x)^{2}"
    Then the simplified form should be "4x ^ {2}"

  Scenario: Expression "(x ^ 2) ^ 3" (power of a power, the exponents multiply)
    Given the expression "(x ^ 2) ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x ^ {2}) ^ {3}"
    Then the simplified form should be "x ^ {6}"

  Scenario: Expression "(-x) ^ 2" (an even power of a negative is positive)
    Given the expression "(-x) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(-x) ^ {2}"
    Then the simplified form should be "x ^ {2}"

  Scenario: Expression "(-x) ^ 3" (an odd power of a negative is negative)
    Given the expression "(-x) ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(-x) ^ {3}"
    Then the simplified form should be "-x ^ {3}"

  Scenario: Expression "-x ^ 2" (the power binds tighter than the minus)
    Given the expression "-x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "-x ^ {2}"

  Scenario: Expression "x ^ 1" (power of one)
    Given the expression "x ^ 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {1}"
    Then the simplified form should be "x"

  Scenario: Expression "x ^ 0" (power of zero)
    Given the expression "x ^ 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {0}"
    Then last step should be "1"

  Scenario: Expression "x ^ {1 + 1}" (the exponent is solved first)
    Given the expression "x ^ {1 + 1}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {1 + 1}"
    Then the simplified form should be "x ^ {2}"

  Scenario: Expression "2 ^ 2 * x" (the coefficient is solved first)
    Given the expression "2 ^ 2 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {2} * x"
    Then the simplified form should be "4x"

  Scenario: Expression "6x : 2" (a monomial divided by a number)
    Given the expression "6x : 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6x : 2"
    Then the simplified form should be "3x"

  Scenario: Expression "6x ^ 2 : 3" (a power monomial divided by a number)
    Given the expression "6x ^ 2 : 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6x ^ {2} : 3"
    Then the simplified form should be "2x ^ {2}"

  Scenario: Expression "0 * x" (zero times x)
    Given the expression "0 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0x"
    Then last step should be "0"

  Scenario: Expression "x * 0" (x times zero)
    Given the expression "x * 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0x"
    Then last step should be "0"

  Scenario: Expression "1 * x" (one times x)
    Given the expression "1 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1x"
    Then the simplified form should be "x"

  Scenario: Expression "-1 * x" (minus one times x)
    Given the expression "-1 * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-1x"
    Then the simplified form should be "-x"

  Scenario: Expression "2x * 3x + 1" (a product inside a sum)
    Given the expression "2x * 3x + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x * 3x + 1"
    Then the simplified form should be "6x ^ {2} + 1"

  Scenario: Expression "2x * 3 + 4x" (the product gives a like term)
    Given the expression "2x * 3 + 4x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x * 3 + 4x"
    Then step 1 should be "6x + 4x"
    Then the simplified form should be "10x"

  Scenario: Expression "x * x + x" (the product gives a square)
    Given the expression "x * x + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x * x + x"
    Then the simplified form should be "x ^ {2} + x"

  Scenario: Expression "3x * 2x - x * x" (two independent products share a step)
    Given the expression "3x * 2x - x * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3x * 2x - x * x"
    Then step 1 should be "6x ^ {2} - x ^ {2}"
    Then the simplified form should be "5x ^ {2}"

  Scenario: Expression "x ^ 2 * x + x ^ 3" (the product gives a like term)
    Given the expression "x ^ 2 * x + x ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {2} * x + x ^ {3}"
    Then step 1 should be "x ^ {3} + x ^ {3}"
    Then the simplified form should be "2x ^ {3}"

  Scenario: Expression "2x * 3x * x" (a chain of monomials, left to right)
    Given the expression "2x * 3x * x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2x * 3x * x"
    Then step 1 should be "6x ^ {2} * x"
    Then the simplified form should be "6x ^ {3}"

  Scenario: Expression "6x : 3x" (a monomial divided by a like monomial gives a number)
    Given the expression "6x : 3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6x : 3x"
    Then last step should be "2"

  Scenario: Expression "x : x" (an unknown divided by itself is one)
    Given the expression "x : x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x : x"
    Then last step should be "1"

  Scenario: Expression "x ^ 3 : x" (the exponents subtract in a division)
    Given the expression "x ^ 3 : x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "x ^ {3} : x"
    Then the simplified form should be "x ^ {2}"

  Scenario: Expression "2 - 3x * 2" (a subtracted product moves first with its sign)
    Given the expression "2 - 3x * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-3x * 2 + 2"
    Then the simplified form should be "-6x + 2"

