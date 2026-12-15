/**
 * Mobile hamburger menu toggle
 */
function openMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const burgerIcon = document.getElementById('burgerIcon');
  if (mobileMenu) {
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('block');
  }
  if (burgerIcon) {
    burgerIcon.classList.add('hidden');
  }
}

function closeMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const burgerIcon = document.getElementById('burgerIcon');
  if (mobileMenu) {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('block');
  }
  if (burgerIcon) {
    burgerIcon.classList.remove('hidden');
  }
}

// Initialize hamburger menu event listeners
document.addEventListener('DOMContentLoaded', function() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMenu);
  }

  // Close menu when any mobile menu link is clicked
  const mobileMenuLinks = document.querySelectorAll('#mobileMenu a');
  mobileMenuLinks.forEach(function(link) {
    link.addEventListener('click', closeMenu);
  });
});
