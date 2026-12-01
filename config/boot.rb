ENV["BUNDLE_GEMFILE"] ||= File.expand_path("../Gemfile", __dir__)

require "bundler/setup" # Set up gems listed in the Gemfile.
require "logger" # Rails 6.1 relies on Logger being loaded before Active Support (Ruby 3.4+).
require "bootsnap/setup" # Speed up boot time by caching expensive operations.
