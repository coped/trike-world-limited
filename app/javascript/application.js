// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"

// Toggle the Bulma navbar menu on mobile. turbo:load fires on the first page
// load and after every Turbo visit, when the navbar has been replaced.
document.addEventListener("turbo:load", () => {
  const burger = document.querySelector(".navbar-burger")
  const menu = document.getElementById(burger?.dataset.target)
  if (!burger || !menu) return

  burger.addEventListener("click", () => {
    burger.classList.toggle("is-active")
    menu.classList.toggle("is-active")
  })
})
