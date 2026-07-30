Feature: Long-Term and Economy Lot weekly rate pricing
  As the airport billing system
  I want to calculate the fee for Long-Term Garage, Long-Term Surface and Economy Lot Parking for stays of a week or longer
  So that I can charge the customer correctly at exit

  Rule: Long-Term Garage Parking, Long-Term Surface Parking and Economy Lot Parking charge a weekly rate (seventh day free) for each complete 7-day period, and the remaining loose days at the site's normal daily cap

  Scenario Outline: Fee is calculated for a stay of one or more complete weeks
    Given a vehicle parks in "<site>"
    When it stays parked for "<duration>"
    Then the fee charged should be "<fee>"

    Examples:
      | site               | duration | fee                                        |
      | Long-Term Surface  | 7 days   | €60.00                                     |
      | Economy Lot         | 7 days   | €54.00                                     |
      | Long-Term Garage   | 7 days   | €72.00                                     |
      | Long-Term Surface  | 10 days  | €90.00 (€60.00 for the week + 3 x €10.00 for the loose days) |

  Scenario: Weekly rate does not apply before a full week is completed
    Given a vehicle parks in "Economy Lot"
    When it stays parked for "5 days"
    Then the fee charged should be "€45.00 (5 x €9.00)"
