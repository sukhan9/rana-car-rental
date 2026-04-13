// ===== CAR DATA =====
const carsData = [
  {
    name: "Swift",
    image: "images/swift.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "Hatchback",
    desc: "Comfortable and fuel-efficient hatchback, perfect for city commutes and daily travel.",
    features: ["5 Seater", "Petrol", "AC"],
  },
  {
    name: "Verna",
    image: "images/verna.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "Sedan",
    desc: "Stylish and premium sedan ride with excellent comfort for business and family trips.",
    features: ["5 Seater", "Petrol/Diesel", "AC"],
  },
  {
    name: "Baleno",
    image: "images/baleno.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "Hatchback",
    desc: "Great for city and family travel with a spacious interior and smooth driving experience.",
    features: ["5 Seater", "Petrol", "AC"],
  },
  {
    name: "Jeep",
    image: "images/jeep.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "SUV",
    desc: "Perfect for road trips and group travel with rugged capability and spacious seating.",
    features: ["7 Seater", "Diesel", "4WD"],
  },
  {
    name: "Scorpio N",
    image: "images/scorpio-n.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "SUV",
    desc: "Strong and modern SUV for long routes, outstation trips, and tough terrain adventures.",
    features: ["7 Seater", "Diesel", "AC"],
  },
  {
    name: "Thar",
    image: "images/thar.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "SUV",
    desc: "Iconic off-roader perfect for adventure seekers and weekend road trips with friends.",
    features: ["4 Seater", "Diesel", "4WD"],
  },
  {
    name: "Scorpio Classic",
    image: "images/scorpio-classic.png",
    price: "₹2000",
    duration: "24 Hours",
    type: "SUV",
    desc: "Strong SUV for rough and long routes with proven reliability and powerful performance.",
    features: ["7 Seater", "Diesel", "AC"],
  },
];

// ===== RENDER CARS =====
function renderCars() {
  const grid = document.getElementById("carsGrid");
  if (!grid) return;

  grid.innerHTML = carsData
    .map(
      (car, i) => `
    <div class="car-card reveal reveal-delay-${(i % 3) + 1}">
      <div class="car-card-image">
        <img src="${car.image}" alt="${car.name} - Rana Car Rental" loading="lazy" />
        <span class="car-price-badge">${car.price} / ${car.duration}</span>
        <span class="car-type-badge">${car.type}</span>
      </div>
      <div class="car-card-body">
        <h3>${car.name}</h3>
        <p class="car-card-desc">${car.desc}</p>
        <div class="car-features">
          ${car.features
            .map(
              (f) => `
            <span class="car-feature">
              <span class="car-feature-icon"><i data-lucide="check-circle" style="width:14px;height:14px;"></i></span>
              ${f}
            </span>
          `
            )
            .join("")}
        </div>
        <div class="car-card-actions">
          <a href="#booking" class="btn btn-primary btn-sm" onclick="selectCar('${car.name}')">
            <i data-lucide="calendar-check" style="width:16px;height:16px;"></i> Book Now
          </a>
          <a href="https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20book%20${encodeURIComponent(car.name)}%20at%20${encodeURIComponent(car.price)}%20per%20day" target="_blank" class="btn btn-whatsapp btn-sm">
            <i data-lucide="message-circle" style="width:16px;height:16px;"></i> WhatsApp
          </a>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  // Re-init Lucide icons for dynamically created elements
  if (window.lucide) {
    lucide.createIcons();
  }

  // Re-observe for scroll animations
  observeRevealElements();
}

// ===== SELECT CAR FROM CARD =====
function selectCar(carName) {
  const select = document.getElementById("selectedCar");
  if (select) {
    for (let option of select.options) {
      if (option.value === carName) {
        option.selected = true;
        break;
      }
    }
  }
}

// ===== NAVBAR SCROLL =====
function handleNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Back to Top
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    if (window.scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }
}

// ===== MOBILE NAVIGATION =====
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      mobileNav.classList.toggle("active");
      document.body.style.overflow = mobileNav.classList.contains("active")
        ? "hidden"
        : "";
    });
  }
}

function closeMobileNav() {
  const toggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (toggle) toggle.classList.remove("active");
  if (mobileNav) mobileNav.classList.remove("active");
  document.body.style.overflow = "";
}

// ===== SCROLL REVEAL ANIMATIONS =====
function observeRevealElements() {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (btn) {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// ===== BOOKING FORM HANDLER =====
function handleBookingSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const name = formData.get("fullName");
  const phone = formData.get("phone");
  const pickup = formData.get("pickupDate");
  const dropoff = formData.get("dropoffDate");
  const car = formData.get("selectedCar");
  const message = formData.get("message") || "No special request";

  // Build WhatsApp message
  const waMessage = `🚗 *New Booking Request*
  
*Name:* ${name}
*Phone:* ${phone}
*Car:* ${car}
*Pick-up:* ${pickup}
*Drop-off:* ${dropoff}
*Message:* ${message}

_Sent from Rana Car Rental Website_`;

  const waURL = `https://wa.me/919876543210?text=${encodeURIComponent(waMessage)}`;

  // Open WhatsApp with pre-filled message
  window.open(waURL, "_blank");

  // Show confirmation
  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) {
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i data-lucide="check" style="width:18px;height:18px;"></i> Sent!';
    btn.style.background = "linear-gradient(135deg, #10b981, #059669)";
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = "";
      if (window.lucide) lucide.createIcons();
    }, 3000);
  }
}

// ===== SET MIN DATE FOR DATE INPUTS =====
function initDateInputs() {
  const today = new Date().toISOString().split("T")[0];
  const pickupDate = document.getElementById("pickupDate");
  const dropoffDate = document.getElementById("dropoffDate");

  if (pickupDate) {
    pickupDate.setAttribute("min", today);
    pickupDate.addEventListener("change", () => {
      if (dropoffDate) {
        dropoffDate.setAttribute("min", pickupDate.value);
        if (dropoffDate.value && dropoffDate.value < pickupDate.value) {
          dropoffDate.value = pickupDate.value;
        }
      }
    });
  }
  if (dropoffDate) {
    dropoffDate.setAttribute("min", today);
  }
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll(".stat-value, .stat-number");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          const match = text.match(/[\d.]+/);

          if (match) {
            const target = parseFloat(match[0]);
            const suffix = text.replace(match[0], "");
            const isDecimal = text.includes(".");
            const duration = 1500;
            const startTime = performance.now();

            function update(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // easeOutExpo
              const eased =
                progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
              const current = eased * target;

              if (isDecimal) {
                el.textContent = current.toFixed(1) + suffix;
              } else {
                el.textContent = Math.floor(current) + suffix;
              }

              if (progress < 1) {
                requestAnimationFrame(update);
              } else {
                el.textContent = text;
              }
            }

            requestAnimationFrame(update);
          }

          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.style.opacity = "";
      if (link.getAttribute("href") === `#${current}`) {
        link.style.opacity = "1";
      }
    });
  });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  // Render car cards
  renderCars();

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Init all features
  initMobileNav();
  initBackToTop();
  initDateInputs();
  initSmoothScroll();
  initActiveNav();
  observeRevealElements();
  animateCounters();

  // Scroll handler
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });
  handleNavbarScroll();
});
