Feature: Evaluate
  evaluate() returns the numeric value of the solved expression, also when it solves to a fraction.


  Scenario: Expression "2 + 3 * 4" (solves to a constant)
    Given the expression "2 + 3 * 4"
    Then the expression should evaluate to 14

  Scenario: Expression "9 : 4" (solves to a decimal)
    Given the expression "9 : 4"
    Then the expression should evaluate to 2.25

  Scenario: Expression "1 / 2" (solves to a fraction)
    Given the expression "1 / 2"
    Then the expression should evaluate to 0.5

  Scenario: Expression "{3} / {2}" (solves to a fraction)
    Given the expression "{3} / {2}"
    Then the expression should evaluate to 1.5

  Scenario: Expression "6 / 4" (solves to a reduced fraction)
    Given the expression "6 / 4"
    Then the expression should evaluate to 1.5

  Scenario: Expression "-6 / 4" (solves to a negative fraction)
    Given the expression "-6 / 4"
    Then the expression should evaluate to -1.5

  Scenario: Expression "8 - {6 / 4}" (solves to a fraction after several steps)
    Given the expression "8 - {6 / 4}"
    Then the expression should evaluate to 6.5

  Scenario: Expression "7.5 : 2" (solves to a decimal)
    Given the expression "7.5 : 2"
    Then the expression should evaluate to 3.75
