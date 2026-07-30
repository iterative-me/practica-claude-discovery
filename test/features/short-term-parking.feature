Feature: Short-Term Parking pricing
  As the airport billing system
  I want to calculate the Short-Term Parking fee based on the length of stay
  So that I can charge the customer correctly at exit

  Rule: Short-Term Parking charges €2.00 for the first hour and €1.00 for each additional half hour or fraction (rounded up), with a daily maximum of €24.00

  Scenario Outline: Fee is calculated based on the length of stay
    Given a vehicle parks in "Short-Term Parking"
    When it stays parked for "<duration>"
    Then the fee charged should be "<fee>"

    Examples:
      | duration     | fee    |
      | 45 minutes   | €2.00  |
      | 1 hour exact | €2.00  |
      | 1 h 10 min   | €3.00  |
      | 1 h 45 min   | €4.00  |
      | 13 hours     | €24.00 |
