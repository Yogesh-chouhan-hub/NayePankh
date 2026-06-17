const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "#0f172a";
  } else {
    navbar.style.background = "rgba(15,23,42,.35)";
  }
});

const counters = document.querySelectorAll(".counter");

const startCounters = () => {
  counters.forEach((counter) => {
    const target = +counter.dataset.target;

    let count = 0;

    const updateCounter = () => {
      const increment = target / 100;

      if (count < target) {
        count += increment;

        counter.innerText = Math.floor(count).toLocaleString();

        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target.toLocaleString() + "+";
      }
    };

    updateCounter();
  });
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      startCounters();
      observer.disconnect();
    }
  });
});

observer.observe(document.querySelector(".stats"));

const fadeElements = document.querySelectorAll(
  ".initiative-card,.gallery-item",
);

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

fadeElements.forEach((el) => {
  el.classList.add("fade-up");
  fadeObserver.observe(el);
});
