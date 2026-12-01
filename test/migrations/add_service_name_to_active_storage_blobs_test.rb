require "test_helper"
require Rails.root.join("db/migrate/20261201063208_add_service_name_to_active_storage_blobs.active_storage.rb")

# Blobs uploaded before the Rails 6.1 upgrade have no service_name. The
# Active Storage migration must backfill it with the configured service so
# existing uploads keep being served.
class AddServiceNameToActiveStorageBlobsTest < ActiveSupport::TestCase
  def teardown
    # The DDL below is rolled back with the test transaction; drop any column
    # information cached while the column was missing.
    ActiveStorage::Blob.reset_column_information
  end

  test "backfills service_name on blobs created before the column existed" do
    connection = ActiveRecord::Base.connection
    connection.remove_column :active_storage_blobs, :service_name
    ActiveStorage::Blob.reset_column_information

    connection.execute(<<~SQL)
      INSERT INTO active_storage_blobs (key, filename, content_type, metadata, byte_size, checksum, created_at)
      VALUES ('pre-upgrade-blob', 'old.jpg', 'image/jpeg', '{}', 123, 'checksum', NOW())
    SQL

    ActiveRecord::Migration.suppress_messages do
      AddServiceNameToActiveStorageBlobs.new.up
    end

    service_name = connection.select_value(
      "SELECT service_name FROM active_storage_blobs WHERE key = 'pre-upgrade-blob'"
    )
    assert_equal "test", ActiveStorage::Blob.service.name.to_s
    assert_equal "test", service_name
  end
end
