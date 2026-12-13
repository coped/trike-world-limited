require "test_helper"

# The blog and its accounts are drawn only when config.x.blog_enabled is on,
# as in development and test. Production leaves it off.
class BlogAvailabilityTest < ActionDispatch::IntegrationTest
  BLOG_REQUESTS = [
    [:get,    "/posts"],
    [:get,    "/posts/new"],
    [:post,   "/posts"],
    [:get,    "/login"],
    [:post,   "/login"],
    [:delete, "/logout"],
    [:get,    "/users/1"],
    [:get,    "/users/1/edit"],
    [:get,    "/users/1/edit_password"],
    [:get,    "/password_resets/new"],
  ].freeze

  SITE_PAGES = %w[
    / /about /contact
    /galleries/charles /galleries/tim /galleries/red-trike
    /galleries/roth-body /galleries/twin-turbo /galleries/misc
  ].freeze

  test "the blog is reachable when the blog is enabled" do
    get "/posts"
    assert_response :success
    get "/login"
    assert_response :success
  end

  test "the blog is not routed when the blog is disabled" do
    with_blog_disabled do
      BLOG_REQUESTS.each do |verb, path|
        send(verb, path)
        assert_response :not_found, "expected #{verb.upcase} #{path} to be missing"
      end
    end
  end

  test "the rest of the site still renders when the blog is disabled" do
    with_blog_disabled do
      SITE_PAGES.each do |path|
        get path
        assert_response :success, "expected #{path} to render"
      end
    end
  end

  test "the navbar shows the Blog tab when the blog is enabled" do
    get root_path
    assert_select "#navbar a.navbar-item[href=?]", "/posts", text: "Blog"
  end

  test "the navbar hides the Blog tab when the blog is disabled" do
    with_blog_disabled do
      get root_path
      assert_select "#navbar a", text: "Blog", count: 0
      assert_select "a[href=?]", "/posts", count: 0
    end
  end

  private

    def with_blog_disabled
      Rails.configuration.x.blog_enabled = false
      Rails.application.reload_routes!
      yield
    ensure
      Rails.configuration.x.blog_enabled = true
      Rails.application.reload_routes!
    end
end
