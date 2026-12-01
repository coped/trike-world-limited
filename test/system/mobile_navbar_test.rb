require "application_system_test_case"

class MobileNavbarTest < ApplicationSystemTestCase
  test "burger opens the mobile menu after a failed login re-render" do
    page.driver.browser.manage.window.resize_to(600, 900)

    visit login_path
    fill_in "Email", with: users(:example).email
    fill_in "Password", with: "wrong password"
    click_button "submit"
    assert_text "Incorrect email / password combination."

    find(".navbar-burger").click
    assert_selector ".navbar-burger.is-active"
    assert_selector ".navbar-menu.is-active"
  end
end
