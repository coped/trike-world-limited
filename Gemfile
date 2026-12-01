source "https://rubygems.org"

ruby "4.0.10"

gem "rails",             "~> 8.1.4"
gem "puma",              "~> 8.1"
gem "propshaft",         "~> 1.3"
gem "importmap-rails",   "~> 2.2"
gem "turbo-rails",       "~> 2.0"
gem "dartsass-rails",    "~> 0.5"
gem "bulma-rails",       "~> 1.0"
gem "jbuilder",          "~> 2.15"
gem "bootsnap",          "~> 1.26", require: false
gem "sitemap_generator", "~> 7.1"
gem "bcrypt",            "~> 3.1"
gem "pg",                "~> 1.7"
gem "aws-sdk-s3",        "~> 1.246", require: false
gem "image_processing",  "~> 2.2"
gem "ruby-vips",         "~> 2.3" # image_processing 2 no longer pulls in its processor
gem "will_paginate",     "~> 4.0"
gem "nokogiri",          "~> 1.19"

# Use Redis adapter to run Action Cable in production
# gem "redis", "~> 4.0"

group :development, :test do
  gem "dotenv-rails",    "~> 3.2"
  gem "debug", platforms: %i[mri windows], require: "debug/prelude"
  gem "bundler-audit",   "~> 0.9", require: false
end

group :development do
  gem "web-console",     "~> 4.3"
end

group :test do
  gem "rails-controller-testing", "~> 1.0"
  gem "capybara",                 "~> 3.40"
  gem "selenium-webdriver",       "~> 4.54"
end

# Windows does not include zoneinfo files, so bundle the tzinfo-data gem
gem "tzinfo-data", platforms: %i[windows jruby]
