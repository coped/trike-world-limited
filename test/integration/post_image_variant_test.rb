require "test_helper"

class PostImageVariantTest < ActionDispatch::IntegrationTest
  def setup
    @user = users(:example)
  end

  test "post image renders as a vips-processed variant" do
    log_in_as(@user)
    post posts_path, params: { post: { title: "With image", body: "Has a picture",
                                       image: fixture_file_upload("trike.png", "image/png") } }
    assert_redirected_to posts_path
    post_with_image = Post.find_by!(title: "With image")
    assert post_with_image.image.attached?

    get posts_path
    assert_response :success
    variant_src = nil
    assert_select "li#post-#{post_with_image.id} .card-image img" do |imgs|
      assert_equal 1, imgs.size
      variant_src = imgs.first["src"]
    end
    assert_match %r{/rails/active_storage/representations/}, variant_src

    # Follow the representation redirect to the stored variant so vips runs.
    get variant_src
    redirects = 0
    while response.redirect? && redirects < 5
      follow_redirect!
      redirects += 1
    end
    assert_response :success
    assert_match %r{\Aimage/}, response.media_type
    assert_equal "\x89PNG".b, response.body.b[0, 4]
    assert ActiveStorage::VariantRecord.exists?(blob_id: post_with_image.image.blob.id)
  end

  test "post without an image renders no post image tag" do
    imageless = posts(:my_first_post)
    assert_not imageless.image.attached?

    get posts_path
    assert_response :success
    assert_select "li#post-#{imageless.id}"
    assert_select "li#post-#{imageless.id} .card-image", count: 0
    assert_select "li#post-#{imageless.id} img[src*='active_storage']", count: 0
  end
end
