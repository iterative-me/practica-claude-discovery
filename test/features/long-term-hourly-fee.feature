Feature: Long-Term hourly fee calculation with daily cap
  As the airport billing system
  I want to calculate the parking fee for Long-Term Garage Parking, Long-Term Surface Parking and Economy Lot Parking at 2.00 €/hour rounded up to the full hour, up to each site's daily cap
  So that I can charge the customer correctly at exit

  Scenario Outline: Calculate the hourly fee for a stay, capped at the site's daily rate
    Given a vehicle parks in "<site>"
    When the vehicle stays for "<duration>"
    Then the parking fee should be "<fee>"

    Examples:
      | site                     | duration   | fee     |
      | Economy Lot Parking      | 3 hours    | 6.00 €  |
      | Economy Lot Parking      | 10 hours   | 9.00 €  |
      | Long-Term Surface Parking| 2 h 15 min | 6.00 €  |
      | Long-Term Garage Parking | 10 hours   | 12.00 € |
