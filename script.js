const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(img => {
  img.addEventListener("click", () => {
    mainImage.src = img.src;
  });
});

// ===== CAROUSEL =====

const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function updateCarousel() {
const slideWidth = slides[0].offsetWidth + 20;
track.style.transform = `translateX(-${index * slideWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  if (index < slides.length - 1) {
    index++;
    updateCarousel();
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateCarousel();
  }
});

// ===== STICKY HEADER =====

const header = document.getElementById("stickyHeader");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > window.innerHeight && currentScroll > lastScroll) {
    header.classList.add("show"); // scrolling down
  } else {
    header.classList.remove("show"); // scrolling up
  }

  lastScroll = currentScroll;
});