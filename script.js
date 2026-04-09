document.addEventListener("DOMContentLoaded", () => {
  const slideshow = document.getElementById("brandingSlideshow");

  if (!slideshow) return;

  const imageCount = 20;
  const baseURL =
    "https://019d4abf-ad90-78fe-ace4-c4e3fc65d48f.codepenusercontent.com/LookBook/LookBook-";

  const prevBtn = slideshow.querySelector(".prev");
  const nextBtn = slideshow.querySelector(".next");

  let currentSlide = 0;
  const slides = [];

  for (let i = 1; i <= imageCount; i++) {
    const img = document.createElement("img");
    const fileNumber = String(i).padStart(2, "0");

    img.classList.add("branding-slide");
    img.src = `${baseURL}${fileNumber}.jpg`;
    img.alt = `Brand identity slide ${i}`;

    if (i === 1) {
      img.classList.add("active");
    }

    slideshow.insertBefore(img, prevBtn);
    slides.push(img);
  }

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }

  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });

  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });
});