// ======================
// HOMEPAGE SLIDESHOW
// ======================
let slideIndex = 0;

function showSlides() {
  const slides = document.querySelectorAll(".slide");
  slides.forEach(s => s.style.display = "none");

  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  slides[slideIndex - 1].style.display = "block";

  setTimeout(showSlides, 3000); // Change slide every 3 seconds
}

document.addEventListener("DOMContentLoaded", () => {
  showSlides();
// ======================
// COLLECTIONS → SHOP FILTER
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const collectionCards = document.querySelectorAll(".collection-card");

  collectionCards.forEach(card => {
    card.addEventListener("click", () => {
      const category = card.dataset.category;
      const shopSection = document.querySelector(".shop-page");

      if (shopSection) {
        shopSection.scrollIntoView({ behavior: "smooth" });

        // Filter products in shop
        const products = document.querySelectorAll(".product-card");
        products.forEach(p => {
          if (p.dataset.category === category) {
            p.style.display = "block";
          } else {
            p.style.display = "none";
          }
        });
      }
    });
  });
});

  // ======================
  // FAQ TOGGLE
  // ======================
  const faqs = document.querySelectorAll(".faq-question");

  faqs.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");

      const answer = btn.nextElementSibling;
      if (btn.classList.contains("active")) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        answer.style.paddingTop = "10px";
      } else {
        answer.style.maxHeight = 0;
        answer.style.paddingTop = "0";
      }

      // Close other FAQ items if needed
      faqs.forEach(otherBtn => {
        if (otherBtn !== btn) {
          otherBtn.classList.remove("active");
          const otherAnswer = otherBtn.nextElementSibling;
          otherAnswer.style.maxHeight = 0;
          otherAnswer.style.paddingTop = "0";
        }
      });
    });
  });

  // ======================
  // TRACK ORDER FORM
  // ======================
  const trackForm = document.querySelector(".track-form");
  if (trackForm) {
    trackForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const orderNum = trackForm.querySelector('input[type="text"]').value;
      const email = trackForm.querySelector('input[type="email"]').value;
      alert(`Tracking Order #${orderNum} for ${email}.\n(This is a frontend demo.)`);
      trackForm.reset();
    });
  }

  // ======================
  // CONTACT FORM
  // ======================
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = contactForm.querySelector('input[type="text"]').value;
      const email = contactForm.querySelector('input[type="email"]').value;
      const message = contactForm.querySelector('textarea').value;
      alert(`Thank you ${name}! Your message has been received.\nEmail: ${email}\nMessage: ${message}`);
      contactForm.reset();
    });
  }

});

    document.querySelectorAll('.collection-card').forEach(card => {
      card.addEventListener('click', () => {
        const targetId = card.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });