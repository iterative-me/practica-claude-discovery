Feature: Valet Parking fee calculation
  As the airport billing system
  I want to calculate the parking fee for Valet Parking based on the length of stay
  So that I can charge the customer correctly at exit

  Scenario Outline: Calculate the fee for a stay in Valet Parking
    Given a vehicle parks in "Valet Parking"
    When the vehicle stays for "<duration>"
    Then the parking fee should be "<fee>"

    Examples:
      | duration         | fee     |
      | 2 hours          | 12.00 € |
      | 5 hours (exact)  | 12.00 € |
      | 6 hours          | 18.00 € |
      | 24 hours (exact) | 18.00 € |
      | 30 hours         | 36.00 € |
