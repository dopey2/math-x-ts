Feature: Parse errors
  A malformed expression throws "Parse error" instead of crashing the parser.


  Scenario: Expression "(3}" (mismatched brackets)
    Given the expression "(3}"
    Then parsing should fail with "Parse error"

  Scenario: Expression "{3 + 4)" (mismatched brackets)
    Given the expression "{3 + 4)"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 + 3 -" (operator at the end)
    Given the expression "2 + 3 -"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 ^" (operator at the end)
    Given the expression "2 ^"
    Then parsing should fail with "Parse error"

  Scenario: Expression "* 3" (operator at the start)
    Given the expression "* 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "+ 3" (operator at the start, there is no unary plus)
    Given the expression "+ 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "(2 +) * 3" (operator at the end of a parenthesis)
    Given the expression "(2 +) * 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "" (empty)
    Given the expression ""
    Then parsing should fail with "Parse error"

  Scenario: Expression "()" (empty parenthesis)
    Given the expression "()"
    Then parsing should fail with "Parse error"

  Scenario: Expression "{}" (empty group)
    Given the expression "{}"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 + * 3" (two operators in a row)
    Given the expression "2 + * 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "(2 + 3" (unclosed parenthesis)
    Given the expression "(2 + 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 + 3)" (unopened parenthesis)
    Given the expression "2 + 3)"
    Then parsing should fail with "Parse error"

  Scenario: Expression "-" (a minus alone)
    Given the expression "-"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2x +" (operator at the end after an unknown)
    Given the expression "2x +"
    Then parsing should fail with "Parse error"

  Scenario: Expression "x ^" (power without an exponent)
    Given the expression "x ^"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 3" (two numbers without an operator)
    Given the expression "2 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "7." (a decimal point without decimals)
    Given the expression "7."
    Then parsing should fail with "Parse error"

  Scenario: Expression ".5" (a decimal point without an integer part)
    Given the expression ".5"
    Then parsing should fail with "Parse error"

  Scenario: Expression "7 . 5" (spaces around the decimal point)
    Given the expression "7 . 5"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 $ 3" (unknown character)
    Given the expression "2 $ 3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "{3" (unclosed group)
    Given the expression "{3"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 /" (fraction bar without a denominator)
    Given the expression "2 /"
    Then parsing should fail with "Parse error"

  Scenario: Expression "2 ^ ^ 3" (two powers in a row)
    Given the expression "2 ^ ^ 3"
    Then parsing should fail with "Parse error"

