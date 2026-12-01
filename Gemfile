source "https://rubygems.org"

ruby "4.0.10"

gem "rails",             "~> 6.1.7"
gem "puma",              ">= 6.0"
gem "sprockets-rails",   ">= 3.5"
gem "importmap-rails",   "~> 2.0"
gem "turbo-rails",       "~> 1.5"
gem "dartsass-rails",    "~> 0.5"
gem "bulma-rails",       "~> 1.0"
gem "jbuilder"
gem "bootsnap",          require: false
gem "sitemap_generator", "~> 6.3"
gem "bcrypt",            "~> 3.1"
gem "pg",                "~> 1.5"
gem "aws-sdk-s3",        require: false
gem "image_processing",  "~> 1.2"
gem "will_paginate",     "~> 3.3"
gem "nokogiri",          ">= 1.18"

# Former default gems that Ruby 3.4+/4.0 no longer loads without a Gemfile entry
gem "base64"
gem "bigdecimal"
gem "benchmark"
gem "drb"
gem "logger"
gem "mutex_m"
gem "observer"
gem "ostruct"

# Use Redis adapter to run Action Cable in production
# gem "redis", "~> 4.0"

group :development, :test do
  gem "dotenv-rails"
  gem "debug", platforms: %i[mri windows], require: "debug/prelude"
end

group :development do
  gem "web-console"
end

group :test do
  gem "minitest",                 "< 6" # Rails 6.1's test runner predates Minitest 6
  gem "rails-controller-testing"
  gem "capybara"
  gem "selenium-webdriver"
end

# Windows does not include zoneinfo files, so bundle the tzinfo-data gem
gem "tzinfo-data", platforms: %i[windows jruby]
