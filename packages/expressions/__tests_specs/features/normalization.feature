Feature: Normalization
  Following expression should be normalized when parsed


  Scenario: Expression "-0"
    Given the expression "-0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "0"

  Scenario: Expression "-1"
    Given the expression "-1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-1"

  Scenario: Expression "--1"
    Given the expression "--1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-(-1)"

  Scenario: Expression "---1"
    Given the expression "---1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-(-(-1))"

  Scenario: Expression "-0 + 0"
    Given the expression "-0 + 0"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "0 + 0"

  Scenario: Expression "-1 + 1"
    Given the expression "-1 + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "-1 + 1"

  Scenario: Expression "4 / 2"
    Given the expression "4 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "{4} / {2}"

  Scenario: Expression "3 * 4 / 2 * 4"
    Given the expression "3 * 4 / 2 * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "3 * {4} / {2} * 3"

  Scenario: Expression "2 ^ 3"
    Given the expression "2 ^ 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 ^ {3}"

  Scenario: Expression "2 ^ 3 * 4"
    Given the expression "2 ^ 3 * 4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 ^ {3} * 4"


  Scenario: Expression "2 - -3 / 2" (negative numerator after an operator)
    Given the expression "2 - -3 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 - {-3} / {2}"

  Scenario: Expression "2 * -3 / 2" (negative numerator after an operator)
    Given the expression "2 * -3 / 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 * {-3} / {2}"

  Scenario: Expression "2 - -{3} / {2}" (negative group numerator after an operator)
    Given the expression "2 - -{3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 - {-3} / {2}"

  Scenario: Expression "5 * -{3} / {2}" (negative group numerator after an operator)
    Given the expression "5 * -{3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "5 * {-3} / {2}"

  Scenario: Expression "2 - {-3} / {2}" (sign already in the numerator)
    Given the expression "2 - {-3} / {2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 - {-3} / {2}"

  Scenario: Expression "2 - -{3 + 1} / {2}" (negative group holding an expression is not supported)
    Given the expression "2 - -{3 + 1} / {2}"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2+3*4" (no spaces)
    Given the expression "2+3*4"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 + 3 * 4"

  Scenario: Expression "{2}" (a group around a number creates no node)
    Given the expression "{2}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2"

  Scenario: Expression "2 * {3}" (a group around an operand creates no node)
    Given the expression "2 * {3}"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 * 3"

  Scenario: Expression "7.5" (a decimal number)
    Given the expression "7.5"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "7.5"

  Scenario: Expression "{1 + 2} * 3" (a group around a sum is shown as a parenthesis)
    Given the expression "{1 + 2} * 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "(1 + 2) * 3"

  Scenario: Expression "2 ^ 3 ^ 2" (a power groups from the right)
    Given the expression "2 ^ 3 ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "2 ^ {3 ^ {2}}"

  Scenario: Expression "1 / 2 / 3" (a chain of fraction bars groups from the left)
    Given the expression "1 / 2 / 3"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the string output should be "{{1} / {2}} / {3}"
