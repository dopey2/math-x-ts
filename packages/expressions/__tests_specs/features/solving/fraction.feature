Feature: Step by step fractions
  Check step by step solution for the following fractions

  Scenario: Expression "6 / 3"
    Given the expression "6 / 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{6} / {3}"
    Then last step should be "2"

  Scenario: Expression "(3 + 5) / (1 + 1)"
    Given the expression "(3 + 5) / (1 + 1)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{(3 + 5)} / {(1 + 1)}"
    Then step 1 should be "{8} / {2}"
    Then last step should be "4"

  Scenario: Expression "4 / 2 + 6"
    Given the expression "4 / 2 + 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {2} + 6"
    Then step 1 should be "2 + 6"
    Then last step should be "8"

  Scenario: Expression "4 / 3 + 6"
    Given the expression "4 / 3 + 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {3} + 6"
    Then step 1 should be "{4} / {3} + {6} / {1}"
    Then step 2 should be "{4} / {3} + {6 * 3} / {1 * 3}"
    Then step 3 should be "{4} / {3} + {18} / {3}"
    Then step 4 should be "{4 + 18} / {3}"
    Then last step should be "{22} / {3}"

  Scenario: Expression "4 / 3 + 5 / 3"
    Given the expression "4 / 3 + 5 / 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {3} + {5} / {3}"
    Then step 1 should be "{4 + 5} / {3}"
    Then step 2 should be "{9} / {3}"
    Then last step should be "3"

  Scenario: Expression "8 / 5 + 10 / 6"
    Given the expression "8 / 5 + 10 / 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{8} / {5} + {10} / {6}"
    Then step 1 should be "{8 * 6} / {5 * 6} + {10 * 5} / {6 * 5}"
    Then step 2 should be "{48} / {30} + {50} / {30}"
    Then step 3 should be "{48 + 50} / {30}"
    Then step 4 should be "{98} / {30}"
    Then step 5 should be "{98 : 2} / {30 : 2}"
    Then last step should be "{49} / {15}"

  Scenario: Expression "8 / 4 + 10 / 6"
    Given the expression "8 / 4 + 10 / 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{8} / {4} + {10} / {6}"
    Then step 1 should be "{8 * 3} / {4 * 3} + {10 * 2} / {6 * 2}"
    Then step 2 should be "{24} / {12} + {20} / {12}"
    Then step 3 should be "{24 + 20} / {12}"
    Then step 4 should be "{44} / {12}"
    Then step 5 should be "{44 : 4} / {12 : 4}"
    Then last step should be "{11} / {3}"

  Scenario: Expression "10 / {3 + 4} + {8} / 5"
    Given the expression "10 / {3 + 4} + {8} / 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{10} / {3 + 4} + {8} / {5}"
    Then step 1 should be "{10} / {7} + {8} / {5}"
    Then step 2 should be "{10 * 5} / {7 * 5} + {8 * 7} / {5 * 7}"
    Then step 3 should be "{50} / {35} + {56} / {35}"
    Then step 4 should be "{50 + 56} / {35}"
    Then last step should be "{106} / {35}"

  Scenario: Expression "4 / 2 - 6"
    Given the expression "4 / 2 - 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {2} - 6"
    Then step 1 should be "2 - 6"
    Then last step should be "-4"

  Scenario: Expression "4 / 3 - 6"
    Given the expression "4 / 3 - 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {3} - 6"
    Then step 1 should be "{4} / {3} - {6} / {1}"
    Then step 2 should be "{4} / {3} - {6 * 3} / {1 * 3}"
    Then step 3 should be "{4} / {3} - {18} / {3}"
    Then step 4 should be "{4 - 18} / {3}"
    Then last step should be "{-14} / {3}"

  Scenario: Expression "4 / 3 - 5 / 3"
    Given the expression "4 / 3 - 5 / 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {3} - {5} / {3}"
    Then step 1 should be "{4 - 5} / {3}"
    Then last step should be "{-1} / {3}"

  Scenario: Expression "8 / 5 - 10 / 6"
    Given the expression "8 / 5 - 10 / 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{8} / {5} - {10} / {6}"
    Then step 1 should be "{8 * 6} / {5 * 6} - {10 * 5} / {6 * 5}"
    Then step 2 should be "{48} / {30} - {50} / {30}"
    Then step 3 should be "{48 - 50} / {30}"
    Then step 4 should be "{-2} / {30}"
    Then step 5 should be "{-2 : 2} / {30 : 2}"
    Then last step should be "{-1} / {15}"

  Scenario: Expression "8 / 4 - 10 / 6"
    Given the expression "8 / 4 - 10 / 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{8} / {4} - {10} / {6}"
    Then step 1 should be "{8 * 3} / {4 * 3} - {10 * 2} / {6 * 2}"
    Then step 2 should be "{24} / {12} - {20} / {12}"
    Then step 3 should be "{24 - 20} / {12}"
    Then step 4 should be "{4} / {12}"
    Then step 5 should be "{4 : 4} / {12 : 4}"
    Then last step should be "{1} / {3}"

  Scenario: Expression "10 / {3 + 4} - {8} / 5"
    Given the expression "10 / {3 + 4} - {8} / 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{10} / {3 + 4} - {8} / {5}"
    Then step 1 should be "{10} / {7} - {8} / {5}"
    Then step 2 should be "{10 * 5} / {7 * 5} - {8 * 7} / {5 * 7}"
    Then step 3 should be "{50} / {35} - {56} / {35}"
    Then step 4 should be "{50 - 56} / {35}"
    Then last step should be "{-6} / {35}"

  Scenario: Expression "10 / 5 * 3 / 2"
    Given the expression "10 / 5 * 3 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{10} / {5} * {3} / {2}"
    Then step 1 should be "{10 * 3} / {5 * 2}"
    Then step 2 should be "{30} / {10}"
    Then last step should be "3"

  Scenario: Expression "{5 + 10} / {2 + 2} + 3"
    Given the expression "{5 + 10} / {2 + 2} + 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5 + 10} / {2 + 2} + 3"
    Then step 1 should be "{15} / {4} + 3"
    Then step 2 should be "{15} / {4} + {3} / {1}"
    Then step 3 should be "{15} / {4} + {3 * 4} / {1 * 4}"
    Then step 4 should be "{15} / {4} + {12} / {4}"
    Then step 5 should be "{15 + 12} / {4}"
    Then last step should be "{27} / {4}"

  Scenario: Expression "{5 + 10} / {2 + 3} + 3"
    Given the expression "{5 + 10} / {2 + 3} + 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5 + 10} / {2 + 3} + 3"
    Then step 1 should be "{15} / {5} + 3"
    Then step 2 should be "3 + 3"
    Then last step should be "6"

  Scenario: Expression "{5 + 10} / {2 + 3} - 2"
    Given the expression "{5 + 10} / {2 + 3} - 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5 + 10} / {2 + 3} - 2"
    Then step 1 should be "{15} / {5} - 2"
    Then step 2 should be "3 - 2"
    Then last step should be "1"

  Scenario: Expression "{5 + 10} / {2 + 2} : 3"
    Given the expression "{5 + 10} / {2 + 2} : 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5 + 10} / {2 + 2} : 3"
    Then step 1 should be "{15} / {4} : 3"
    Then step 2 should be "{15} / {4} * {1} / {3}"
    Then step 3 should be "{15 * 1} / {4 * 3}"
    Then step 4 should be "{15} / {12}"
    Then step 5 should be "{15 : 3} / {12 : 3}"
    Then last step should be "{5} / {4}"

  Scenario: Expression "2 / 6 + 2 / 2"
    Given the expression "2 / 6 + 2 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{2} / {6} + {2} / {2}"
    Then step 1 should be "{2} / {6} + {2 * 3} / {2 * 3}"
    Then step 2 should be "{2} / {6} + {6} / {6}"
    Then step 3 should be "{2 + 6} / {6}"
    Then step 4 should be "{8} / {6}"
    Then step 5 should be "{8 : 2} / {6 : 2}"
    Then last step should be "{4} / {3}"

  Scenario: Expression "1 / 6 + 1 / 6"
    Given the expression "1 / 6 + 1 / 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {6} + {1} / {6}"
    Then step 1 should be "{1 + 1} / {6}"
    Then step 2 should be "{2} / {6}"
    Then step 3 should be "{2 : 2} / {6 : 2}"
    Then last step should be "{1} / {3}"

  Scenario: Expression "4 / 6"
    Given the expression "4 / 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {6}"
    Then step 1 should be "{4 : 2} / {6 : 2}"
    Then last step should be "{2} / {3}"

  Scenario: Expression "2 / 3" is already irreducible
    Given the expression "2 / 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then last step should be "{2} / {3}"

  Scenario: Expression "8 - {6 / 4}" (reduce the fraction before the common denominator)
    Given the expression "8 - {6 / 4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "8 - {6} / {4}"
    Then step 1 should be "8 - {6 : 2} / {4 : 2}"
    Then step 2 should be "8 - {3} / {2}"
    Then step 3 should be "{8} / {1} - {3} / {2}"
    Then step 4 should be "{8 * 2} / {1 * 2} - {3} / {2}"
    Then step 5 should be "{16} / {2} - {3} / {2}"
    Then step 6 should be "{16 - 3} / {2}"
    Then last step should be "{13} / {2}"

  Scenario: Expression "8 + {6 / 4}" (reduce the fraction before the common denominator)
    Given the expression "8 + {6 / 4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "8 + {6} / {4}"
    Then step 1 should be "8 + {6 : 2} / {4 : 2}"
    Then step 2 should be "8 + {3} / {2}"
    Then step 3 should be "{8} / {1} + {3} / {2}"
    Then step 4 should be "{8 * 2} / {1 * 2} + {3} / {2}"
    Then step 5 should be "{16} / {2} + {3} / {2}"
    Then step 6 should be "{16 + 3} / {2}"
    Then last step should be "{19} / {2}"

  Scenario: Expression "6 / 4 - 1" (reduce the fraction before the common denominator)
    Given the expression "6 / 4 - 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{6} / {4} - 1"
    Then step 1 should be "{6 : 2} / {4 : 2} - 1"
    Then step 2 should be "{3} / {2} - 1"
    Then step 3 should be "{3} / {2} - {1} / {1}"
    Then step 4 should be "{3} / {2} - {1 * 2} / {1 * 2}"
    Then step 5 should be "{3} / {2} - {2} / {2}"
    Then step 6 should be "{3 - 2} / {2}"
    Then last step should be "{1} / {2}"

  Scenario: Expression "{5} / {1}" (denominator one)
    Given the expression "{5} / {1}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5} / {1}"
    Then last step should be "5"

  Scenario: Expression "{4} / {4}" (the fraction is one)
    Given the expression "{4} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{4} / {4}"
    Then last step should be "1"

  Scenario: Expression "{2 - 5} / {6}" (the numerator becomes negative)
    Given the expression "{2 - 5} / {6}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{2 - 5} / {6}"
    Then step 1 should be "{-3} / {6}"
    Then step 2 should be "{-3 : 3} / {6 : 3}"
    Then last step should be "{-1} / {2}"

  Scenario: Expression "{3} / {2 - 4}" (the denominator becomes negative)
    Given the expression "{3} / {2 - 4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{3} / {2 - 4}"
    Then step 1 should be "{3} / {-2}"
    Then last step should be "{-3} / {2}"

  Scenario: Expression "{6} / {2 ^ 2}" (power in the denominator)
    Given the expression "{6} / {2 ^ 2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{6} / {2 ^ {2}}"
    Then step 1 should be "{6} / {4}"
    Then step 2 should be "{6 : 2} / {4 : 2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "{3} / {4} - {3} / {4}" (the difference is zero)
    Given the expression "{3} / {4} - {3} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{3} / {4} - {3} / {4}"
    Then step 1 should be "{3 - 3} / {4}"
    Then step 2 should be "{0} / {4}"
    Then last step should be "0"

  Scenario: Expression "1 - {5} / {2}" (number minus a bigger fraction)
    Given the expression "1 - {5} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 - {5} / {2}"
    Then step 1 should be "{1} / {1} - {5} / {2}"
    Then step 2 should be "{1 * 2} / {1 * 2} - {5} / {2}"
    Then step 3 should be "{2} / {2} - {5} / {2}"
    Then step 4 should be "{2 - 5} / {2}"
    Then last step should be "{-3} / {2}"

  Scenario: Expression "{1} / {2} + {-1} / {3}" (adding a negative fraction)
    Given the expression "{1} / {2} + {-1} / {3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2} + {-1} / {3}"
    Then step 1 should be "{1 * 3} / {2 * 3} + {-1 * 2} / {3 * 2}"
    Then step 2 should be "{3} / {6} + {-2} / {6}"
    Then step 3 should be "{3 + (-2)} / {6}"
    Then step 4 should be "{3 - 2} / {6}"
    Then last step should be "{1} / {6}"

  Scenario: Expression "{1} / {2} + {1} / {3} + {1} / {6}" (three fractions, left to right)
    Given the expression "{1} / {2} + {1} / {3} + {1} / {6}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2} + {1} / {3} + {1} / {6}"
    Then step 1 should be "{1 * 3} / {2 * 3} + {1 * 2} / {3 * 2} + {1} / {6}"
    Then step 2 should be "{3} / {6} + {2} / {6} + {1} / {6}"
    Then step 3 should be "{3 + 2} / {6} + {1} / {6}"
    Then step 4 should be "{5} / {6} + {1} / {6}"
    Then step 5 should be "{5 + 1} / {6}"
    Then step 6 should be "{6} / {6}"
    Then last step should be "1"

  Scenario: Expression "{2} / {3} * {3} / {4}" (product of fractions, then reduced)
    Given the expression "{2} / {3} * {3} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{2} / {3} * {3} / {4}"
    Then step 1 should be "{2 * 3} / {3 * 4}"
    Then step 2 should be "{6} / {12}"
    Then step 3 should be "{6 : 6} / {12 : 6}"
    Then last step should be "{1} / {2}"

  Scenario: Expression "{3} / {2} * {4} / {3}" (product of fractions gives a whole number)
    Given the expression "{3} / {2} * {4} / {3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{3} / {2} * {4} / {3}"
    Then step 1 should be "{3 * 4} / {2 * 3}"
    Then step 2 should be "{12} / {6}"
    Then last step should be "2"

  Scenario: Expression "{1} / {2} * {-3} / {4}" (product with a negative fraction)
    Given the expression "{1} / {2} * {-3} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2} * {-3} / {4}"
    Then step 1 should be "{1 * (-3)} / {2 * 4}"
    Then last step should be "{-3} / {8}"

  Scenario: Expression "{1} / {-3} + {1} / {4}" (the sign moves to the numerator before the common denominator)
    Given the expression "{1} / {-3} + {1} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {-3} + {1} / {4}"
    Then step 1 should be "{-1} / {3} + {1} / {4}"
    Then step 2 should be "{-1 * 4} / {3 * 4} + {1 * 3} / {4 * 3}"
    Then step 3 should be "{-4} / {12} + {3} / {12}"
    Then step 4 should be "{-4 + 3} / {12}"
    Then last step should be "{-1} / {12}"

  Scenario: Expression "{1} / {2} + {1} / {-2}" (same denominator once the sign has moved)
    Given the expression "{1} / {2} + {1} / {-2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2} + {1} / {-2}"
    Then step 1 should be "{1} / {2} + {-1} / {2}"
    Then step 2 should be "{1 + (-1)} / {2}"
    Then step 3 should be "{1 - 1} / {2}"
    Then step 4 should be "{0} / {2}"
    Then last step should be "0"

  Scenario: Expression "{1} / {2} + -1" (fraction plus a negative number shows the sign rule first)
    Given the expression "{1} / {2} + -1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2} + (-1)"
    Then step 1 should be "{1} / {2} - 1"
    Then step 2 should be "{1} / {2} - {1} / {1}"
    Then step 3 should be "{1} / {2} - {1 * 2} / {1 * 2}"
    Then step 4 should be "{1} / {2} - {2} / {2}"
    Then step 5 should be "{1 - 2} / {2}"
    Then last step should be "{-1} / {2}"

  Scenario: Expression "1 - {1} / {2} - {1} / {3}" (a number and two fractions, left to right)
    Given the expression "1 - {1} / {2} - {1} / {3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 - {1} / {2} - {1} / {3}"
    Then step 1 should be "{1} / {1} - {1} / {2} - {1} / {3}"
    Then step 2 should be "{1 * 2} / {1 * 2} - {1} / {2} - {1} / {3}"
    Then step 3 should be "{2} / {2} - {1} / {2} - {1} / {3}"
    Then step 4 should be "{2 - 1} / {2} - {1} / {3}"
    Then step 5 should be "{1} / {2} - {1} / {3}"
    Then step 6 should be "{1 * 3} / {2 * 3} - {1 * 2} / {3 * 2}"
    Then step 7 should be "{3} / {6} - {2} / {6}"
    Then step 8 should be "{3 - 2} / {6}"
    Then last step should be "{1} / {6}"

  Scenario: Expression "{1} / {2} + {1} / {2}" (fractions in TeX)
    Given the expression "{1} / {2} + {1} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2} + {1} / {2}"
    Then step 0 in tex should be "\frac{1}{2} + \frac{1}{2}"
    Then step 1 should be "{1 + 1} / {2}"
    Then step 1 in tex should be "\frac{1 + 1}{2}"
    Then step 2 should be "{2} / {2}"
    Then last step should be "1"

  Scenario: Expression "2 * ({1} / {2} + {1} / {2})" (a parenthesis goes away once it holds a single fraction)
    Given the expression "2 * ({1} / {2} + {1} / {2})"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * ({1} / {2} + {1} / {2})"
    Then step 1 should be "2 * {1 + 1} / {2}"
    Then step 2 should be "2 * {2} / {2}"
    Then step 3 should be "2 * 1"
    Then last step should be "2"
