Feature: Login functionality

  Scenario: Valid login
    Given I open login page
    When I enter valid credentials
    And I click login button
    Then I should see dashboard
