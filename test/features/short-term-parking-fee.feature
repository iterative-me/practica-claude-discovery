Feature: Short-Term Parking fee calculation
  As the airport billing system
  I want to calculate the parking fee for Short-Term Parking based on the length of stay
  So that I can charge the customer correctly at exit

  Scenario Outline: Calculate the fee for a stay in Short-Term Parking
    Given a vehicle parks in "Short-Term Parking"
    When the vehicle stays for "<duration>"
    Then the parking fee should be "<fee>"

    Examples:
      | duration     | fee     |
      | 45 minutes   | 2.00 €  |
      | 1 hour exact | 2.00 €  |
      | 1 h 10 min   | 3.00 €  |
      | 1 h 45 min   | 4.00 €  |
      | 13 hours     | 24.00 € |
