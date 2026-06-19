/* =============================================
   LUMINA SPACE LABS LTD — script.js
   ============================================= */

/* ── EmailJS init ── */
emailjs.init({ publicKey: "nnwSSbjKiQ7l1FXsK" });

/* ── Smooth scrolling for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      // Close mobile menu if open
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ── Nav shadow on scroll ── */
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
  nav.style.boxShadow = window.scrollY > 50 ? "0 2px 20px rgba(0,0,0,0.5)" : "";
});

/* ── Mobile hamburger menu ── */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});

/* ── Scroll-reveal animation ── */
const revealElements = document.querySelectorAll(
  ".service-card, .project-card, .team-card, .value-item",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

revealElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  revealObserver.observe(el);
});

/* ── Contact form submission ── */
const form = document.querySelector("#contact-form");
const submitBtn = document.querySelector(".submit-btn");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "Loading....";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  emailjs
    .sendForm("service_eztxrvq", "template_7s8y19e", form)
    .then(() => {
      formStatus.textContent = "Thank you for reaching out to us...";
      formStatus.className = "form-status success";
      form.reset();
    })
    .catch((error) => {
      console.error(error);
      formStatus.textContent = "Something went wrong";
      formStatus.className = "form-status error";
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message →";
    });
});

/* ── Animated stat counters ── */
function animateCounters() {
  const stats = document.querySelectorAll(".stat-num");
  stats.forEach((stat) => {
    const text = stat.textContent;
    const num = parseFloat(text);
    if (isNaN(num)) return;
    const suffix = text.replace(String(num), "");
    let start = 0;
    const duration = 1500;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      stat.textContent = Math.round(eased * num) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

const statsSection = document.querySelector(".stats");
const statsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  },
  { threshold: 0.5 },
);
statsObserver.observe(statsSection);
