// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"

// Toggle the Bulma navbar menu on mobile. A single delegated listener keeps
// working whenever Turbo swaps the page body, including 422 form re-renders
// that do not fire turbo:load.
document.addEventListener("click", (event) => {
  const burger = event.target.closest(".navbar-burger")
  if (!burger) return

  const menu = document.getElementById(burger.dataset.target)
  burger.classList.toggle("is-active")
  menu?.classList.toggle("is-active")
})
