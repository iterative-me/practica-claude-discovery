Feature: Valet Parking pricing
  As the airport billing system
  I want to calculate the Valet Parking fee based on the length of stay
  So that I can charge the customer correctly at exit

  Rule: Valet Parking charges a flat fee of €12.00 for stays up to five hours, and €18.00 for each 24-hour period (or fraction) for longer stays

  Scenario Outline: Fee is calculated based on the length of stay
    Given a vehicle parks in "Valet Parking"
    When it stays parked for "<duration>"
    Then the fee charged should be "<fee>"

    Examples:
      | duration         | fee     |
      | 2 hours          | €12.00  |
      | 5 hours (exact)  | €12.00  |
      | 6 hours          | €18.00  |
      | 24 hours (exact) | €18.00  |
      | 30 hours         | €36.00  |
