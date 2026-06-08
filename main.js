// Mobile Menu Toggling
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

// Translucent Header on Scroll
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scroll-scrolled");
  } else {
    nav.classList.remove("scroll-scrolled");
  }
});

// Custom Cursor Physics & Tracking
const cursor = document.getElementById("custom-cursor");
const cursorDot = document.getElementById("custom-cursor-dot");
const cursorGlow = document.getElementById("custom-cursor-glow");

document.addEventListener("mousemove", (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  // Position the dot immediately
  if (cursorDot) {
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
  }

  // Animate the main cursor with a light trailing spring delay
  if (cursor) {
    cursor.animate(
      {
        left: `${posX}px`,
        top: `${posY}px`
      },
      { duration: 120, fill: "forwards" }
    );
  }

  // Animate the large background glow with a longer smooth lag
  if (cursorGlow) {
    cursorGlow.animate(
      {
        left: `${posX}px`,
        top: `${posY}px`
      },
      { duration: 500, fill: "forwards" }
    );
  }
});

// Add hover class to cursor when hovering over interactive elements
const hoverables = document.querySelectorAll(
  "a, button, .service__card, .feedback__card, .about__list li, .portfolio__list li, form, .nav__menu__btn"
);
hoverables.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    if (cursor) cursor.classList.add("hover");
  });
  el.addEventListener("mouseleave", () => {
    if (cursor) cursor.classList.remove("hover");
  });
});

// Dynamic Statistics Count-Up
const stats = document.querySelectorAll(".stat-number");
const animatedStats = new Set();

const startCounter = (el) => {
  const target = parseInt(el.getAttribute("data-target"), 10);
  let count = 0;
  const duration = 2000; // 2 seconds animation
  const steps = 60;
  const stepTime = duration / steps;
  const increment = target / steps;

  const updateCount = () => {
    count += increment;
    if (count < target) {
      el.innerText = Math.floor(count);
      setTimeout(updateCount, stepTime);
    } else {
      el.innerText = target;
    }
  };
  updateCount();
};

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animatedStats.has(entry.target)) {
        startCounter(entry.target);
        animatedStats.add(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

stats.forEach((stat) => {
  statsObserver.observe(stat);
});

// Smooth ScrollReveal Config & Setup
const scrollRevealOption = {
  distance: "60px",
  origin: "bottom",
  duration: 1200,
  easing: "cubic-bezier(0.165, 0.84, 0.44, 1)", // Premium cubic-ease-out
  reset: false
};

// ScrollReveal Revelations
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  origin: "top",
});
ScrollReveal().reveal(".header__content .section__description", {
  ...scrollRevealOption,
  delay: 300,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 600,
});
ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
  distance: "80px",
  delay: 400,
  duration: 1500
});

ScrollReveal().reveal(".service__card", {
  ...scrollRevealOption,
  interval: 200,
});
ScrollReveal().reveal(".service__btn", {
  ...scrollRevealOption,
  delay: 600,
});

ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "left",
  distance: "80px",
  duration: 1400
});
ScrollReveal().reveal(".about__container .section__header", {
  ...scrollRevealOption,
  delay: 200
});
ScrollReveal().reveal(".about__list li", {
  ...scrollRevealOption,
  delay: 400,
  interval: 200,
});

ScrollReveal().reveal(".portfolio__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".portfolio__container .section__description", {
  ...scrollRevealOption,
  delay: 300,
});
ScrollReveal().reveal(".portfolio__image img", {
  ...scrollRevealOption,
  origin: "right",
  distance: "80px",
  delay: 400
});
ScrollReveal().reveal(".portfolio__list li", {
  ...scrollRevealOption,
  interval: 200,
  delay: 500,
});

ScrollReveal().reveal(".subscribe__content", {
  ...scrollRevealOption,
  scale: 0.95,
  duration: 1400
});
ScrollReveal().reveal(".subscribe__content .section__header", {
  ...scrollRevealOption,
  delay: 200
});
ScrollReveal().reveal(".subscribe__content form", {
  ...scrollRevealOption,
  delay: 400,
});

// Swiper Testimonials Slider
const swiper = new Swiper(".swiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});
