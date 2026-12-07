  Feature: Step by step exponent
  Check step by step solution for the following expressions


  Scenario: Expression "3 ^ 2"
    Given the expression "3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 ^ {2}"
    Then last step should be "9"

  Scenario: Expression "3 ^ 0"
    Given the expression "3 ^ 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 ^ {0}"
    Then last step should be "1"

  Scenario: Expression "3 ^ {2}"
    Given the expression "3 ^ {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 ^ {2}"
    Then last step should be "9"

  Scenario: Expression "2 ^ {2 + 2}"
    Given the expression "2 ^ {2 + 2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {2 + 2}"
    Then step 1 should be "2 ^ {4}"
    Then last step should be "16"

  Scenario: Expression "4 * 3 ^ 2"
    Given the expression "4 * 3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "4 * 3 ^ {2}"
    Then step 1 should be "4 * 9"
    Then last step should be "36"

  Scenario: Expression "(4 * 3) ^ 2"
    Given the expression "(4 * 3) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(4 * 3) ^ {2}"
    Then step 1 should be "12 ^ {2}"
    Then last step should be "144"

  Scenario: Expression "(4 * 3)^ 2"
    Given the expression "(1 + 3) ^ 2 * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(1 + 3) ^ {2} * 3"
    Then step 1 should be "4 ^ {2} * 3"
    Then step 2 should be "16 * 3"
    Then last step should be "48"

  Scenario: Expression "(1 + 3) ^ {2 * 3}"
    Given the expression "(1 + 3) ^ {2 * 3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(1 + 3) ^ {2 * 3}"
    Then step 1 should be "4 ^ {6}"
    Then last step should be "4096"

  Scenario: Expression "{-3} ^ 2" (negative base)
    Given the expression "{-3} ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{-3} ^ {2}"
    Then step 0 in tex should be "(-3)^{2}"
    Then last step should be "9"

  Scenario: Expression "(-3) ^ 2" (negative base in parenthesis)
    Given the expression "(-3) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(-3) ^ {2}"
    Then step 0 in tex should be "(-3)^{2}"
    Then last step should be "9"

  Scenario: Expression "{-2} ^ 3 + 1" (negative base inside an expression)
    Given the expression "{-2} ^ 3 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{-2} ^ {3} + 1"
    Then step 0 in tex should be "(-2)^{3} + 1"
    Then step 1 should be "-8 + 1"
    Then last step should be "-7"

  Scenario: Expression "2 ^ -1" (negative exponent)
    Given the expression "2 ^ -1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {-1}"
    Then step 0 in tex should be "2^{-1}"
    Then last step should be "0.5"

  Scenario: Expression "2 ^ -{1}" (negative exponent in brackets)
    Given the expression "2 ^ -{1}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {-1}"
    Then last step should be "0.5"

  Scenario: Expression "2 ^ -1 + 1" (negative exponent inside an expression)
    Given the expression "2 ^ -1 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {-1} + 1"
    Then step 1 should be "0.5 + 1"
    Then last step should be "1.5"

  Scenario: Expression "{-2} ^ -1" (negative base and negative exponent)
    Given the expression "{-2} ^ -1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{-2} ^ {-1}"
    Then step 0 in tex should be "(-2)^{-1}"
    Then last step should be "-0.5"

  Scenario: Expression "2 * 3 ^ 2 + 1" (power, product, sum)
    Given the expression "2 * 3 ^ 2 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * 3 ^ {2} + 1"
    Then step 1 should be "2 * 9 + 1"
    Then step 2 should be "18 + 1"
    Then last step should be "19"

  Scenario: Expression "2 ^ 3 + 3 ^ 2" (two independent powers share a step)
    Given the expression "2 ^ 3 + 3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {3} + 3 ^ {2}"
    Then step 1 should be "8 + 9"
    Then last step should be "17"

  Scenario: Expression "2 ^ 1" (power of one)
    Given the expression "2 ^ 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {1}"
    Then last step should be "2"

  Scenario: Expression "0 ^ 3" (zero base)
    Given the expression "0 ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0 ^ {3}"
    Then last step should be "0"

  Scenario: Expression "{-1} ^ 0" (negative base, zero exponent)
    Given the expression "{-1} ^ 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{-1} ^ {0}"
    Then last step should be "1"

  Scenario: Expression "(2 ^ 2) ^ 3" (power of a power in parenthesis)
    Given the expression "(2 ^ 2) ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2 ^ {2}) ^ {3}"
    Then step 1 should be "4 ^ {3}"
    Then last step should be "64"

  Scenario: Expression "2 ^ {2 ^ 2}" (power in the exponent)
    Given the expression "2 ^ {2 ^ 2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {2 ^ {2}}"
    Then step 1 should be "2 ^ {4}"
    Then last step should be "16"

  Scenario: Expression "2 ^ {-1 + 2}" (negative number inside the exponent)
    Given the expression "2 ^ {-1 + 2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {-1 + 2}"
    Then step 1 should be "2 ^ {1}"
    Then last step should be "2"

  Scenario: Expression "({2} / {3}) ^ 2" (a power of a fraction applies to both parts)
    Given the expression "({2} / {3}) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "({2} / {3}) ^ {2}"
    Then step 0 in tex should be "(\frac{2}{3})^{2}"
    Then step 1 should be "{2 ^ {2}} / {3 ^ {2}}"
    Then last step should be "{4} / {9}"

  Scenario: Expression "({2} / {3}) ^ 0" (a fraction to the power zero is one)
    Given the expression "({2} / {3}) ^ 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "({2} / {3}) ^ {0}"
    Then last step should be "1"

  Scenario: Expression "{2} / {3} ^ 2" (a power binds tighter than the fraction bar)
    Given the expression "{2} / {3} ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{2} / {3 ^ {2}}"
    Then last step should be "{2} / {9}"

  Scenario: Expression "2 ^ 3 ^ 2" (a power groups from the right)
    Given the expression "2 ^ 3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {3 ^ {2}}"
    Then step 1 should be "2 ^ {9}"
    Then last step should be "512"

  Scenario: Expression "(3 - 5) ^ 2" (a parenthesis gives a negative base, it must stay)
    Given the expression "(3 - 5) ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(3 - 5) ^ {2}"
    Then step 1 should be "(-2) ^ {2}"
    Then last step should be "4"
