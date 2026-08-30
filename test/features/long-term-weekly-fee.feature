Feature: Long-Term weekly fee calculation
  As the airport billing system
  I want to calculate the parking fee for Long-Term Garage Parking, Long-Term Surface Parking and Economy Lot Parking using a weekly rate (7th day free) for each complete 7-day period, plus the site's normal daily cap for the remaining loose days
  So that I can charge the customer correctly at exit

  Scenario Outline: Calculate the fee applying the weekly rate for complete 7-day periods
    Given a vehicle parks in "<site>"
    When the vehicle stays for "<duration>"
    Then the parking fee should be "<fee>"

    Examples:
      | site                      | duration | fee     |
      | Long-Term Surface Parking | 7 days   | 60.00 € |
      | Economy Lot Parking       | 7 days   | 54.00 € |
      | Long-Term Garage Parking  | 7 days   | 72.00 € |
      | Long-Term Surface Parking | 10 days  | 90.00 € |

  Scenario: The weekly rate is not applied before a full week is completed
    Given a vehicle parks in "Economy Lot Parking"
    When the vehicle stays for "5 days"
    Then the parking fee should be "45.00 €"
