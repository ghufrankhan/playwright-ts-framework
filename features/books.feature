Feature: Books Inventory Application


  Scenario: Successful login
    Given I navigate to login page
    When I login with valid credentials
    Then I should see the welcome message


  Scenario: Add a book
    Given I navigate to login page
    When I login with valid credentials
    Then I should see the welcome message
    Then I should see the total books count as 3
    When I click on the add book button
    Then I should see the Add a New Book page
    When I enter the book title 'Hello World'
    When I enter the book author 'Ghufran Khan'
    When I select the genre 'Mystery'
    When I enter the ISBN "1234567890"
    When I enter the todays date in the publication date field
    When I enter the book price of "0.99"
    When I click on the add book button to add a new book
    Then I should see the total books count as 4
    Then the book title for row 4 should be 'Hello World'
    Then the book author for row 4 should be 'Ghufran Khan'
    Then the genre for row 4 should be "Mystery"
    Then the ISBN for row 4 should be '1234567890'
    Then the publication date for row 4 should be todays date
    Then the price for row 4 should be "£0.99"


  Scenario: Edit a book
    Given I navigate to login page
    When I login with valid credentials
    Then I should see the welcome message
    Then I should see the total books count as 3
    Then I click on the edit button for row: 3
    Then I should see the Edit book details page
    When I change the book title to 'Updated Title'
    When I change the book author to 'Updated Author'
    When I change the genre to 'Biography'
    When I change the ISBN to "1234567890"
    When I change the publication date to tomorrows date
    When I change the price to "1.99"
    When I click on the save changes button to save the edited book details
    Then I should see the total books count as 3
    Then the book title for row 3 should be 'Updated Title'
    Then the book author for row 3 should be 'Updated Author'
    Then the genre for row 3 should be "Biography"
    Then the ISBN for row 3 should be '1234567890'
    Then the publication date for row 3 should be tomorrows date
    Then the price for row 3 should be "£1.99"


  Scenario: Delete a book
    Given I navigate to login page
    When I login with valid credentials
    Then I should see the welcome message
    Then I should see the total books count as 3
    When I click on the delete button for row: 1
    Then I should see the total books count as 2
    When I click on the delete button for the last row
    Then I should see the total books count as 1


  Scenario: Add a book without entering title and publication date
    Given I navigate to login page
    When I login with valid credentials
    Then I should see the welcome message
    Then I should see the total books count as 3
    When I click on the add book button
    Then I should see the Add a New Book page
    When I enter the book author 'Ghufran Khan'
    When I select the genre 'Mystery'
    When I enter the ISBN "1234567890"
    When I enter the book price of "0.99"
    When I click on the add book button to add a new book
    Then I should see the following error messages:
      | Title is required., Publication Date is required. |


  Scenario Outline: Unsuccessful login
    Given I navigate to login page
    When I login with username "<username>" and password "<password>"
    Then I should see the following error messages:
      | <message> |
    Examples:
      | username    | password        | message                                                |
      | invalidUser | invalidPassword | Invalid username or password. Please try again.        |
      | null        | null            | Please enter your username, Please enter your password |
      | null        | password        | Please enter your username                             |
      | username    | null            | Please enter your password                             |

  # This scenario FAILS because a user can access the books page without logging in
  Scenario: Navigate directly to books page without entering credentials redirects to login page
    Given I navigate to books page directly
    Then I should be on the login page

  # This scenario FAILS because the logout button is not working and does not redirect to login page
  Scenario: Successfully logout and redirect to login page
    Given I navigate to login page
    When I login with valid credentials
    Then I should see the welcome message
    When I click the logout button
    Then I should be on the login page