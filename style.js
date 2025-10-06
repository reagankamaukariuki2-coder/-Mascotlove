// =======================
// ⭐ Dynamic Testimonials
// =======================
document.addEventListener("DOMContentLoaded", () => {
  const testimonials = document.querySelectorAll(".testimonial");

  testimonials.forEach(testimonial => {
    const starsContainer = testimonial.querySelector(".stars");
    const rating = parseInt(testimonial.getAttribute("data-rating")) || 5;
    starsContainer.innerHTML = "★".repeat(rating) + "☆".repeat(5 - rating);
  });
});
// ⭐ Dynamic Star Ratings
document.querySelectorAll(".stars").forEach(starContainer => {
  const rating = parseInt(starContainer.dataset.rating);
  starContainer.innerHTML = "★".repeat(rating) + "☆".repeat(5 - rating);
});


// =======================
// ⬆ Back-to-Top Button
// =======================
const backToTopBtn = document.getElementById("backToTop");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Elements
const whatsappBtn = document.getElementById("whatsapp-btn");
const whatsappPopup = document.getElementById("whatsapp-popup");
const closePopup = document.getElementById("close-popup");
const sendBtn = document.getElementById("send-whatsapp");

// Show popup
whatsappBtn.addEventListener("click", function(e) {
  e.preventDefault();
  whatsappPopup.style.display = "flex";
});

// Hide popup
closePopup.addEventListener("click", function() {
  whatsappPopup.style.display = "none";
});

// Send message + auto close popup
sendBtn.addEventListener("click", function() {
  let message = document.getElementById("whatsapp-message").value;
  if (message.trim() !== "") {
    // Replace with your real number
    let phoneNumber = "254700000000";  
    let url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
    whatsappPopup.style.display = "none"; // auto close
    window.open(url, "_self"); // open in same tab
  }
});
  // Back to Top Button
    const backToTop = document.getElementById("backToTop");

    window.onscroll = function() {
      if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        backToTop.style.display = "block";
      } else {
        backToTop.style.display = "none";
      }
    };

    function topFunction() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.querySelector(".back-to-top");
  
  if (backToTop) {
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});

