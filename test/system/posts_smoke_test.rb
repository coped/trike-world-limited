require "application_system_test_case"

# Smoke test for the rails-ujs -> Turbo swap: delete links with a confirm
# prompt and the logout button must issue DELETE requests from the browser.
class PostsSmokeTest < ApplicationSystemTestCase
  def setup
    @user = users(:example)
    @post = posts(:my_first_post)
  end

  test "deleting a post asks for confirmation, then logging out ends the session" do
    log_in

    # Cancelling the confirm leaves the post in place.
    within("#post-#{@post.id}") do
      dismiss_confirm("Are you sure you want to delete this post?") { click_link "Delete" }
    end
    assert_selector "#post-#{@post.id}"

    # Accepting it destroys the post and redirects back to the index.
    within("#post-#{@post.id}") do
      accept_confirm("Are you sure you want to delete this post?") { click_link "Delete" }
    end
    assert_text "'#{@post.title}' was deleted."
    assert_no_selector "#post-#{@post.id}"
    assert_current_path posts_path

    # The delete button on the edit page uses the same Turbo confirm.
    other_post = posts(:my_second_post)
    visit edit_post_path(other_post)
    accept_confirm("Are you sure you want to delete this post?") { click_link "Delete post" }
    assert_text "'#{other_post.title}' was deleted."

    # Logout is a DELETE form inside the hoverable Account dropdown.
    find(".dropdown", text: "Account").hover
    click_button "Log out"
    assert_link "Log in"
    assert_no_button "Log out"
  end

  private

    def log_in
      visit login_path
      fill_in "Email", with: @user.email
      fill_in "Password", with: "foobar"
      click_button "submit"
      assert_current_path posts_path
      assert_text "Welcome"
    end
end
