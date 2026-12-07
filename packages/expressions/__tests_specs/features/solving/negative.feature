Feature: Step by step negative numbers
  Check step by step solution for the following expressions


  Scenario: Expression "-5"
    Given the expression "-5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then last step should be "-5"

  Scenario: Expression "--5"
    Given the expression "--5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-5)"
    Then last step should be "5"

  Scenario: Expression "---5"
    Given the expression "---5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-(-5))"
    Then step 1 should be "-(5)"
    Then last step should be "-5"

  Scenario: Expression "-(-(-(-(5))))"
    Given the expression "-(-(-(-(5))))"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-(-(-(5))))"
    Then step 1 should be "-(-(-(-5)))"
    Then step 2 should be "-(-(5))"
    Then step 3 should be "-(-5)"
    Then last step should be "5"

  Scenario: Expression "-(-(-(-(-5))))"
    Given the expression "-(-(-(-(-5))))"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-(-(-(-5))))"
    Then step 1 should be "-(-(-(5)))"
    Then step 2 should be "-(-(-5))"
    Then step 3 should be "-(5)"
    Then last step should be "-5"

  Scenario: Expression "3 + -2"
    Given the expression "3 + -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 + (-2)"
    Then step 1 should be "3 - 2"
    Then last step should be "1"

  Scenario: Expression "3 - -2"
    Given the expression "3 - -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 - (-2)"
    Then step 1 should be "3 + 2"
    Then last step should be "5"

  Scenario: Expression "3 * -2"
    Given the expression "3 * -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 * (-2)"
    Then last step should be "-6"

  Scenario: Expression "4 : -2"
    Given the expression "4 : -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "4 : (-2)"
    Then last step should be "-2"

  Scenario: Expression "-(2 + 3)"
    Given the expression "-(2 + 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(2 + 3)"
    Then step 1 should be "-(5)"
    Then last step should be "-5"

  Scenario: Expression "-(-(3 + 3))"
    Given the expression "-(-(3 + 3))"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-(3 + 3))"
    Then step 1 should be "-(-(6))"
    Then step 2 should be "-(-6)"
    Then last step should be "6"

  Scenario: Expression "-(-(-5 + 3))"
    Given the expression "-(-(-5 + 3))"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-(-5 + 3))"
    Then step 1 should be "-(-(-2))"
    Then step 2 should be "-(2)"
    Then last step should be "-2"

  Scenario: Expression "-(-(5 - 9))"
    Given the expression "-(-(5 - 9))"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-(5 - 9))"
    Then step 1 should be "-(-(-4))"
    Then step 2 should be "-(4)"
    Then last step should be "-4"

  Scenario: Expression "-(12 + 3) - (12 - 7)"
    Given the expression "-(12 + 3) - (12 - 7)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(12 + 3) - (12 - 7)"
    Then step 1 should be "-(15) - 5"
    Then step 2 should be "-15 - 5"
    Then last step should be "-20"

  Scenario: Expression "{-5}"
    Given the expression "{-5}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then last step should be "-5"

  Scenario: Expression "{-{-5}}"
    Given the expression "{-{-5}}"
    When the expression is parsed
    Then step 0 should be "--5"
    Then last step should be "5"

  Scenario: Expression "{-{-{-5}}}"
    Given the expression "{-{-{-5}}}"
    When the expression is parsed
    Then step 0 should be "---5"
    Then last step should be "-5"

  Scenario: Expression "-{3} / {2}" (negative irreducible fraction)
    Given the expression "-{3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-{3} / {2}"
    Then last step should be "{-3} / {2}"

  Scenario: Expression "-6 / 4" (negative fraction that reduces to a fraction)
    Given the expression "-6 / 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-{6} / {4}"
    Then step 1 should be "-{6 : 2} / {4 : 2}"
    Then last step should be "{-3} / {2}"

  Scenario: Expression "-3 * {3} / {2}" (negative of a fraction times a constant)
    Given the expression "-3 * {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-3 * {3} / {2}"
    Then step 1 should be "-{3 * 3} / {2}"
    Then last step should be "{-9} / {2}"

  Scenario: Expression "-{4} / {2}" (negative fraction that reduces to a whole number)
    Given the expression "-{4} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-{4} / {2}"
    Then last step should be "-2"

  Scenario: Expression "2 - -3 / 2" (negative numerator after an operator)
    Given the expression "2 - -3 / 2"
    When the expression is parsed
    Then step 0 should be "2 - {-3} / {2}"
    Then step 1 should be "{2} / {1} - {-3} / {2}"
    Then step 2 should be "{2 * 2} / {1 * 2} - {-3} / {2}"
    Then step 3 should be "{4} / {2} - {-3} / {2}"
    Then step 4 should be "{4 - (-3)} / {2}"
    Then step 5 should be "{4 + 3} / {2}"
    Then last step should be "{7} / {2}"

  Scenario: Expression "5 * -{3} / {2}" (negative group numerator after an operator)
    Given the expression "5 * -{3} / {2}"
    When the expression is parsed
    Then step 0 should be "5 * {-3} / {2}"
    Then step 1 should be "{-3 * 5} / {2}"
    Then last step should be "{-15} / {2}"

  Scenario: Expression "2 * -(2 + 3)" (minus in front of parenthesis after an operator)
    Given the expression "2 * -(2 + 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * -(2 + 3)"
    Then step 1 should be "2 * -(5)"
    Then step 2 should be "2 * (-5)"
    Then last step should be "-10"

  Scenario: Expression "1 - -(2 + 3)" (minus in front of parenthesis after an operator)
    Given the expression "1 - -(2 + 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 - -(2 + 3)"
    Then step 1 should be "1 - -(5)"
    Then step 2 should be "1 - (-5)"
    Then step 3 should be "1 + 5"
    Then last step should be "6"

  Scenario: Expression "2 + -(3)" (minus in front of parenthesis after an operator)
    Given the expression "2 + -(3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 + -(3)"
    Then step 1 should be "2 + (-3)"
    Then step 2 should be "2 - 3"
    Then last step should be "-1"

  Scenario: Expression "2 * -(3 ^ 2)" (minus in front of a power in parenthesis)
    Given the expression "2 * -(3 ^ 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * -(3 ^ {2})"
    Then step 1 should be "2 * -(9)"
    Then step 2 should be "2 * (-9)"
    Then last step should be "-18"

  Scenario: Expression "{1} / {-16}" (the sign moves from the denominator to the numerator)
    Given the expression "{1} / {-16}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {-16}"
    Then last step should be "{-1} / {16}"

  Scenario: Expression "{-3} / {-2}" (a negative divided by a negative has no sign)
    Given the expression "{-3} / {-2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{-3} / {-2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "-2 + 5" (negative first operand)
    Given the expression "-2 + 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2 + 5"
    Then last step should be "3"

  Scenario: Expression "-2 + -3" (adding a negative to a negative)
    Given the expression "-2 + -3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2 + (-3)"
    Then step 1 should be "-2 - 3"
    Then last step should be "-5"

  Scenario: Expression "-2 - -3" (subtracting a negative from a negative)
    Given the expression "-2 - -3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2 - (-3)"
    Then step 1 should be "-2 + 3"
    Then last step should be "1"

  Scenario: Expression "-5 * -2" (negative times negative)
    Given the expression "-5 * -2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-5 * (-2)"
    Then last step should be "10"

  Scenario: Expression "-6 : -3" (negative divided by negative)
    Given the expression "-6 : -3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-6 : (-3)"
    Then last step should be "2"

  Scenario: Expression "-9 : 4" (uneven negative division)
    Given the expression "-9 : 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-9 : 4"
    Then last step should be "{-9} / {4}"

  Scenario: Expression "-(2 - 5)" (minus in front of a negative parenthesis)
    Given the expression "-(2 - 5)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(2 - 5)"
    Then step 1 should be "-(-3)"
    Then last step should be "3"

  Scenario: Expression "-(2 - 2)" (minus in front of zero gives zero)
    Given the expression "-(2 - 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(2 - 2)"
    Then step 1 should be "-(0)"
    Then last step should be "0"

  Scenario: Expression "-(2 * 3)" (minus in front of a product)
    Given the expression "-(2 * 3)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(2 * 3)"
    Then step 1 should be "-(6)"
    Then last step should be "-6"

  Scenario: Expression "{-6} / {-4}" (sign rule, then reduce)
    Given the expression "{-6} / {-4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{-6} / {-4}"
    Then step 1 should be "{6} / {4}"
    Then step 2 should be "{6 : 2} / {4 : 2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "-2 * -3 * -1" (a chain of negative products)
    Given the expression "-2 * -3 * -1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-2 * (-3) * (-1)"
    Then step 1 should be "6 * (-1)"
    Then last step should be "-6"

  Scenario: Expression "-6 : 4" (uneven negative division, then reduced)
    Given the expression "-6 : 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-6 : 4"
    Then step 1 should be "{-6} / {4}"
    Then step 2 should be "{-6 : 2} / {4 : 2}"
    Then last step should be "{-3} / {2}"
