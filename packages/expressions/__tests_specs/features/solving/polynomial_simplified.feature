Feature: Already simplified polynomials
  An expression with x that has nothing left to combine is its own simplified form.


  Scenario: Expression "x" (the unknown alone)
    Given the expression "x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x"

  Scenario: Expression "-x" (the negative unknown)
    Given the expression "-x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "-x"

  Scenario: Expression "3x" (a monomial)
    Given the expression "3x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "3x"

  Scenario: Expression "x + 2" (an x term and a constant don't combine)
    Given the expression "x + 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x + 2"

  Scenario: Expression "2 + x" (ordering only, nothing to solve)
    Given the expression "2 + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x + 2"

  Scenario: Expression "x ^ 2 + x" (different powers don't combine)
    Given the expression "x ^ 2 + x"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x ^ {2} + x"

  Scenario: Expression "x + x ^ 2" (ordering only, different powers)
    Given the expression "x + x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x ^ {2} + x"

  Scenario: Expression "x ^ 2 + 3x + 2" (an ordered trinomial)
    Given the expression "x ^ 2 + 3x + 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x ^ {2} + 3x + 2"

  Scenario: Expression "1 - x ^ 2" (a negative leading term)
    Given the expression "1 - x ^ 2"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "-x ^ {2} + 1"

  Scenario: Expression "x ^ 2 - 2x + 1" (subtracted middle term)
    Given the expression "x ^ 2 - 2x + 1"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then the simplified form should be "x ^ {2} - 2x + 1"

  Scenario: Expression "(x + 2)" (a parenthesis around the whole expression is removed)
    Given the expression "(x + 2)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "(x + 2)"
    Then the simplified form should be "x + 2"

  Scenario: Expression "-(-x)" (the opposite of the opposite)
    Given the expression "-(-x)"
    When the expression is parsed
    Then the parsed expression should be isometric
    Then step 0 should be "-(-x)"
    Then the simplified form should be "x"

