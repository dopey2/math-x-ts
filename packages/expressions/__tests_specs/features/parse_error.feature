Feature: Parse errors
  A malformed expression throws "Parse error" instead of crashing the parser.


  Scenario: Expression "(3}" (mismatched brackets)
    Given the expression "(3}"
    Then parsing should fail with "Parse error"

  Scenario: Expression "{3 + 4)" (mismatched brackets)
    Given the expression "{3 + 4)"
    Then parsing should fail with "Parse error"
