Feature: Division with fractions
  Dividing by a fraction multiplies by its inverse: k : n/d = k/1 * d/n.
  The divisor is the one that gets inverted, wherever the fraction is.


  # A constant divided by a fraction

  Scenario: Expression "6 : {3} / {2}"
    Given the expression "6 : {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {3} / {2}"
    Then step 1 should be "{6} / {1} : {3} / {2}"
    Then step 2 should be "{6} / {1} * {2} / {3}"
    Then step 3 should be "{6 * 2} / {1 * 3}"
    Then step 4 should be "{12} / {3}"
    Then last step should be "4"

  Scenario: Expression "6 : 3 / 2"
    Given the expression "6 : 3 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {3} / {2}"
    Then step 1 should be "{6} / {1} : {3} / {2}"
    Then step 2 should be "{6} / {1} * {2} / {3}"
    Then step 3 should be "{6 * 2} / {1 * 3}"
    Then step 4 should be "{12} / {3}"
    Then last step should be "4"

  Scenario: Expression "(2 + 4) : {3} / {2}" (the dividend is solved first)
    Given the expression "(2 + 4) : {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(2 + 4) : {3} / {2}"
    Then step 1 should be "6 : {3} / {2}"
    Then step 2 should be "{6} / {1} : {3} / {2}"
    Then step 3 should be "{6} / {1} * {2} / {3}"
    Then step 4 should be "{6 * 2} / {1 * 3}"
    Then step 5 should be "{12} / {3}"
    Then last step should be "4"

  Scenario: Expression "2 ^ 2 : {3} / {2}" (the dividend is a power)
    Given the expression "2 ^ 2 : {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 ^ {2} : {3} / {2}"
    Then step 1 should be "4 : {3} / {2}"
    Then step 2 should be "{4} / {1} : {3} / {2}"
    Then step 3 should be "{4} / {1} * {2} / {3}"
    Then step 4 should be "{4 * 2} / {1 * 3}"
    Then last step should be "{8} / {3}"

  Scenario: Expression "x : {3} / {2}" (the dividend can't be solved)
    Given the expression "x : {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "x : {3} / {2}"

  Scenario: Expression "1 : {2} / {3}" (the result is the inverse fraction)
    Given the expression "1 : {2} / {3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 : {2} / {3}"
    Then step 1 should be "{1} / {1} : {2} / {3}"
    Then step 2 should be "{1} / {1} * {3} / {2}"
    Then step 3 should be "{1 * 3} / {1 * 2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "6 : {4} / {2}" (the fraction reduces to a whole number first)
    Given the expression "6 : {4} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {4} / {2}"
    Then step 1 should be "6 : 2"
    Then last step should be "3"

  Scenario: Expression "6 : 4 / 2" (the fraction reduces to a whole number first)
    Given the expression "6 : 4 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {4} / {2}"
    Then step 1 should be "6 : 2"
    Then last step should be "3"

  Scenario: Expression "6 : {6} / {4}" (the fraction is reduced first)
    Given the expression "6 : {6} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {6} / {4}"
    Then step 1 should be "6 : {6 : 2} / {4 : 2}"
    Then step 2 should be "6 : {3} / {2}"
    Then step 3 should be "{6} / {1} : {3} / {2}"
    Then step 4 should be "{6} / {1} * {2} / {3}"
    Then step 5 should be "{6 * 2} / {1 * 3}"
    Then step 6 should be "{12} / {3}"
    Then last step should be "4"


  # A fraction divided by a constant or a fraction

  Scenario: Expression "{18} / {2} : 3" (the fraction reduces to a whole number first)
    Given the expression "{18} / {2} : 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{18} / {2} : 3"
    Then step 1 should be "9 : 3"
    Then last step should be "3"

  Scenario: Expression "{18} / {2} : 4" (reduces first, the uneven division gives a fraction)
    Given the expression "{18} / {2} : 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{18} / {2} : 4"
    Then step 1 should be "9 : 4"
    Then last step should be "{9} / {4}"

  Scenario: Expression "{6} / {4} : 3" (the fraction is reduced before the inversion)
    Given the expression "{6} / {4} : 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{6} / {4} : 3"
    Then step 1 should be "{6 : 2} / {4 : 2} : 3"
    Then step 2 should be "{3} / {2} : 3"
    Then step 3 should be "{3} / {2} * {1} / {3}"
    Then step 4 should be "{3 * 1} / {2 * 3}"
    Then step 5 should be "{3} / {6}"
    Then step 6 should be "{3 : 3} / {6 : 3}"
    Then last step should be "{1} / {2}"

  Scenario: Expression "{3} / {2} : 6"
    Given the expression "{3} / {2} : 6"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{3} / {2} : 6"
    Then step 1 should be "{3} / {2} * {1} / {6}"
    Then step 2 should be "{3 * 1} / {2 * 6}"
    Then step 3 should be "{3} / {12}"
    Then step 4 should be "{3 : 3} / {12 : 3}"
    Then last step should be "{1} / {4}"

  Scenario: Expression "{5} / {2} : {3} / {8}"
    Given the expression "{5} / {2} : {3} / {8}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5} / {2} : {3} / {8}"
    Then step 1 should be "{5} / {2} * {8} / {3}"
    Then step 2 should be "{5 * 8} / {2 * 3}"
    Then step 3 should be "{40} / {6}"
    Then step 4 should be "{40 : 2} / {6 : 2}"
    Then last step should be "{20} / {3}"

  Scenario: Expression "{3} / {4} : {3} / {8}" (division of fractions gives a whole number)
    Given the expression "{3} / {4} : {3} / {8}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{3} / {4} : {3} / {8}"
    Then step 1 should be "{3} / {4} * {8} / {3}"
    Then step 2 should be "{3 * 8} / {4 * 3}"
    Then step 3 should be "{24} / {12}"
    Then last step should be "2"

  Scenario: Expression "6 : {-3} / {2}" (dividing by a negative fraction)
    Given the expression "6 : {-3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {-3} / {2}"
    Then step 1 should be "{6} / {1} : {-3} / {2}"
    Then step 2 should be "{6} / {1} * {2} / {-3}"
    Then step 3 should be "{6 * 2} / {1 * (-3)}"
    Then step 4 should be "{12} / {-3}"
    Then last step should be "-4"

  Scenario: Expression "1 + 6 : {3} / {2}" (division by a fraction inside a sum)
    Given the expression "1 + 6 : {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "1 + 6 : {3} / {2}"
    Then step 1 should be "1 + {6} / {1} : {3} / {2}"
    Then step 2 should be "1 + {6} / {1} * {2} / {3}"
    Then step 3 should be "1 + {6 * 2} / {1 * 3}"
    Then step 4 should be "1 + {12} / {3}"
    Then step 5 should be "1 + 4"
    Then last step should be "5"

  Scenario: Expression "{2} / {{7} / {9}}" (a fraction in the denominator is a division)
    Given the expression "{2} / {{7} / {9}}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{2} / {{7} / {9}}"
    Then step 1 should be "2 : {7} / {9}"
    Then step 2 should be "{2} / {1} : {7} / {9}"
    Then step 3 should be "{2} / {1} * {9} / {7}"
    Then step 4 should be "{2 * 9} / {1 * 7}"
    Then last step should be "{18} / {7}"

  Scenario: Expression "{{1} / {2}} / {3}" (a fraction in the numerator is a division)
    Given the expression "{{1} / {2}} / {3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{{1} / {2}} / {3}"
    Then step 1 should be "{1} / {2} : 3"
    Then step 2 should be "{1} / {2} * {1} / {3}"
    Then step 3 should be "{1 * 1} / {2 * 3}"
    Then last step should be "{1} / {6}"

  Scenario: Expression "{{1} / {2}} / {{3} / {4}}" (a fraction of two fractions is a division)
    Given the expression "{{1} / {2}} / {{3} / {4}}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{{1} / {2}} / {{3} / {4}}"
    Then step 1 should be "{1} / {2} : {3} / {4}"
    Then step 2 should be "{1} / {2} * {4} / {3}"
    Then step 3 should be "{1 * 4} / {2 * 3}"
    Then step 4 should be "{4} / {6}"
    Then step 5 should be "{4 : 2} / {6 : 2}"
    Then last step should be "{2} / {3}"
