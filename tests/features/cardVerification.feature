Feature: Card Verification on Project Board

  As a project manager
  I want to verify that cards appear in the correct columns with proper tags
  So that I can confirm the board reflects the current state of work

  Scenario Outline: Verify card is in correct column with expected tags
    Given I am logged into the Demo App
    When I navigate to the "<project>" project
    Then I should see "<card>" in the "<column>" column
    And the card "<card>" should have tags "<tags>"

    Examples:
      | project            | card                          | column      | tags                   |
      | Web Application    | Implement user authentication | To Do       | Feature, High Priority |
      | Web Application    | Fix navigation bug            | To Do       | Bug                    |
      | Web Application    | Design system updates         | In Progress | Design                 |
      | Mobile Application | Push notification system      | To Do       | Feature                |
      | Mobile Application | Offline mode                  | In Progress | Feature, High Priority |
      | Mobile Application | App icon design               | Done        | Design                 |
