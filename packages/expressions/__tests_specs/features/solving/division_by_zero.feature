Feature: Division by zero
  A division by zero is undefined: solving stops at the step where it appears, that step isn't atomic,
  and evaluate() gives NaN.


  Scenario: Expression "1 / 0"
    Given the expression "1 / 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "{1} / {0}"

  Scenario: Expression "9 : 0"
    Given the expression "9 : 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "9 : 0"

  Scenario: Expression "0 : 0"
    Given the expression "0 : 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "0 : 0"

  Scenario: Expression "{0} / {0}"
    Given the expression "{0} / {0}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "{0} / {0}"

  Scenario: Expression "1 / {2 - 2}" (the zero comes from an earlier step)
    Given the expression "1 / {2 - 2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{1} / {2 - 2}"
    Then solving should stop at "{1} / {0}"

  Scenario: Expression "6 : {0} / {2}" (the divisor becomes zero)
    Given the expression "6 : {0} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "6 : {0} / {2}"
    Then solving should stop at "6 : 0"

  Scenario: Expression "1 + 1 / 0" (inside an expression)
    Given the expression "1 + 1 / 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "1 + {1} / {0}"

  Scenario: Expression "{3} / {2} : 0" (a fraction divided by zero)
    Given the expression "{3} / {2} : 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "{3} / {2} : 0"

  Scenario: Expression "0 / 5" (zero divided by a number is zero)
    Given the expression "0 / 5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "{0} / {5}"
    Then last step should be "0"

  Scenario: Expression "5 : (2 - 2)" (the parenthesis becomes zero)
    Given the expression "5 : (2 - 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "5 : (2 - 2)"
    Then solving should stop at "5 : 0"

  Scenario: Expression "2 * 3 + 1 : 0" (the rest is solved, then solving stops)
    Given the expression "2 * 3 + 1 : 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "2 * 3 + 1 : 0"
    Then solving should stop at "6 + 1 : 0"

  Scenario: Expression "{1} / {2} + {1} / {0}" (a zero denominator next to a fraction)
    Given the expression "{1} / {2} + {1} / {0}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "{1} / {2} + {1} / {0}"

  Scenario: Expression "{3} / {2} : {0} / {5}" (dividing by a fraction that is zero)
    Given the expression "{3} / {2} : {0} / {5}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "{3} / {2} : {0} / {5}"

  Scenario: Expression "{1} / {0} * 2" (a zero denominator in a product)
    Given the expression "{1} / {0} * 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "{1} / {0} * 2"

  Scenario: Expression "x : 0" (an unknown divided by zero)
    Given the expression "x : 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then solving should stop at "x : 0"
