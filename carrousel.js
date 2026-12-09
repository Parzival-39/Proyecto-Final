function autoplayCarousel() {
  const carouselEl = document.getElementById("carousel");
  const slideContainerEl = carouselEl.querySelector("#slide-container");
  const slideEl = carouselEl.querySelector(".slide");
  let slideWidth = slideEl.offsetWidth;
  let autoplay;
  // Add click handlers
  document
    .querySelector("#back-button")
    .addEventListener("click", (e) => {
      e.preventDefault();
      navigate("backward");
    });
  document
    .querySelector("#forward-button")
    .addEventListener("click", (e) => {
      e.preventDefault();
      navigate("forward");
    });
  document.querySelectorAll(".slide-indicator").forEach((dot, index) => {
    dot.addEventListener("click", (e) => {
      e.preventDefault();
      navigate(index);
    });
    dot.addEventListener("mouseenter", () => clearInterval(autoplay));
  });
  // Add keyboard handlers
  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft") {
      clearInterval(autoplay);
      navigate("backward");
    } else if (e.code === "ArrowRight") {
      clearInterval(autoplay);
      navigate("forward");
    }
  });
  // Add resize handler
  window.addEventListener("resize", () => {
    slideWidth = slideEl.offsetWidth;
  });
  
  // Autoplay
  //autoplay = setInterval(() => navigate("forward"), 3000);
  //slideContainerEl.addEventListener("mouseenter", () =>
  // clearInterval(autoplay)
  //);

  // Slide transition
  const getNewScrollPosition = (arg) => {
    const gap = 10;
    const maxScrollLeft = slideContainerEl.scrollWidth - slideContainerEl.clientWidth;
    if (arg === "forward") {
      if (slideContainerEl.scrollLeft >= maxScrollLeft - 1) {
        return 0;
      }
      return Math.min(slideContainerEl.scrollLeft + slideWidth + gap, maxScrollLeft);
    } else if (arg === "backward") {
      if (slideContainerEl.scrollLeft <= 1) {
        return maxScrollLeft;
      }
      return Math.max(0, slideContainerEl.scrollLeft - slideWidth - gap);
    } else if (typeof arg === "number") {
      return Math.min(arg * (slideWidth + gap), maxScrollLeft);
    }
  };
  const navigate = (arg) => {
    slideContainerEl.scrollLeft = getNewScrollPosition(arg);
  };
  // Slide indicators
  const slideObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const slideIndex = entry.target.dataset.slideindex;
          const indicators = carouselEl.querySelectorAll(".slide-indicator");
          if (slideIndex !== undefined && indicators[slideIndex]) {
            carouselEl
              .querySelector(".slide-indicator.active")
              ?.classList.remove("active");
            indicators[slideIndex].classList.add("active");
          }
        }
      });
    },
    { root: slideContainerEl, threshold: 0.1 }
  );
  document.querySelectorAll(".slide").forEach((slide) => {
    slideObserver.observe(slide);
  });
}
autoplayCarousel();
