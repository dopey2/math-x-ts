Feature: Fraction multiplied by a constant
  Multiplying a fraction by a constant k multiplies only the numerator:
  k * n/d = (n * k) / d. The denominator must stay unchanged.


  # The fraction reduces to a whole number first, then it is a plain multiplication

  Scenario: Expression "10 / 5 * 3"
    Given the expression "10 / 5 * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{10} / {5} * 3"
    Then step 1 should be "2 * 3"
    Then last step should be "6"

  Scenario: Expression "3 * 4 / 2"
    Given the expression "3 * 4 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "3 * {4} / {2}"
    Then step 1 should be "3 * 2"
    Then last step should be "6"

  Scenario: Expression "{5 + 10} / {2 + 3} * 3"
    Given the expression "{5 + 10} / {2 + 3} * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5 + 10} / {2 + 3} * 3"
    Then step 1 should be "{15} / {5} * 3"
    Then step 2 should be "3 * 3"
    Then last step should be "9"


  # The fraction stays a fraction: only the numerator is multiplied

  Scenario: Expression "{3} / {2} * 5" (constant on the right)
    Given the expression "{3} / {2} * 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{3} / {2} * 5"
    Then step 1 should be "{3 * 5} / {2}"
    Then last step should be "{15} / {2}"

  Scenario: Expression "5 * {3} / {2}" (constant on the left)
    Given the expression "5 * {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "5 * {3} / {2}"
    Then step 1 should be "{3 * 5} / {2}"
    Then last step should be "{15} / {2}"

  Scenario: Expression "10 / 6 * 2"
    Given the expression "10 / 6 * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{10} / {6} * 2"
    Then step 1 should be "{10 * 2} / {6}"
    Then step 2 should be "{20} / {6}"
    Then step 3 should be "{20 : 2} / {6 : 2}"
    Then last step should be "{10} / {3}"

  Scenario: Expression "{5 + 10} / {2 + 4} * 3"
    Given the expression "{5 + 10} / {2 + 4} * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{5 + 10} / {2 + 4} * 3"
    Then step 1 should be "{15} / {6} * 3"
    Then step 2 should be "{15 * 3} / {6}"
    Then step 3 should be "{45} / {6}"
    Then step 4 should be "{45 : 3} / {6 : 3}"
    Then last step should be "{15} / {2}"

  Scenario: Expression "2 * {3} / {4}" (result needs reducing)
    Given the expression "2 * {3} / {4}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * {3} / {4}"
    Then step 1 should be "{3 * 2} / {4}"
    Then step 2 should be "{6} / {4}"
    Then step 3 should be "{6 : 2} / {4 : 2}"
    Then last step should be "{3} / {2}"

  Scenario: Expression "4 * {3} / {2}" (result is a whole number)
    Given the expression "4 * {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "4 * {3} / {2}"
    Then step 1 should be "{3 * 4} / {2}"
    Then step 2 should be "{12} / {2}"
    Then last step should be "6"


  # Fraction * constant inside a larger expression

  Scenario: Expression "6 / 4 + ({3} / {2} * 2)"
    Given the expression "6 / 4 + ({3} / {2} * 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{6} / {4} + ({3} / {2} * 2)"
    Then step 1 should be "{6} / {4} + {3 * 2} / {2}"
    Then step 2 should be "{6} / {4} + {3 * 2 * 2} / {2 * 2}"
    Then step 3 should be "{6} / {4} + {6 * 2} / {4}"
    Then step 4 should be "{6 + 6 * 2} / {4}"
    Then step 5 should be "{6 + 12} / {4}"
    Then step 6 should be "{18} / {4}"
    Then step 7 should be "{18 : 2} / {4 : 2}"
    Then last step should be "{9} / {2}"

  Scenario: Expression "0 * {3} / {2}" (zero times a fraction)
    Given the expression "0 * {3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "0 * {3} / {2}"
    Then step 1 should be "{3 * 0} / {2}"
    Then step 2 should be "{0} / {2}"
    Then last step should be "0"
