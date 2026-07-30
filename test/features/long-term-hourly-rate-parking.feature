Feature: Long-Term and Economy Lot hourly rate pricing
  As the airport billing system
  I want to calculate the fee for Long-Term Garage, Long-Term Surface and Economy Lot Parking based on the length of stay
  So that I can charge the customer correctly at exit

  Rule: Long-Term Garage Parking, Long-Term Surface Parking and Economy Lot Parking charge €2.00 per hour (rounded up to the full hour), up to each site's own daily cap

  Scenario Outline: Fee is calculated based on the length of stay, capped at the site's daily maximum
    Given a vehicle parks in "<site>"
    When it stays parked for "<duration>"
    Then the fee charged should be "<fee>"

    Examples:
      | site               | duration   | fee    |
      | Economy Lot        | 3 hours    | €6.00  |
      | Economy Lot        | 10 hours   | €9.00  |
      | Long-Term Surface  | 2 h 15 min | €6.00  |
      | Long-Term Garage   | 10 hours   | €12.00 |
