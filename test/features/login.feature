Feature: Login
  As a registered user
  I want to log in with my credentials
  So that I can access the secure area of the application

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I log in with username "tomsmith" and password "SuperSecretPassword!"
    Then I should see a message containing "You logged into a secure area!"

  Scenario: Unsuccessful login with invalid credentials
    Given I am on the login page
    When I log in with username "tomsmith" and password "wrongpassword"
    Then I should see a message containing "Your password is invalid!"
