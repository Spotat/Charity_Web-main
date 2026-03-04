// function reveal() {
//     const reveals = document.querySelectorAll(".reveal");

//     for (let i = 0; i < reveals.length; i++) {
//         const windowHeight = window.innerHeight;
//         const elementTop = reveals[i].getBoundingClientRect().top
//         const elementVisibe = 110;

//         if (elementTop < windowHeight - elementVisibe) {
//             reveals[i].classList.add("active")
//         } else {
//             reveals[i].classList.remove("active")
//         }
//     }
// }
// window.addEventListener('scroll', reveal)

// function pop() {
//     const reveals = document.querySelectorAll(".pop");

//     for (let i = 0; i < reveals.length; i++) {
//         const windowHeight = window.innerHeight;
//         const elementTop = reveals[i].getBoundingClientRect().top;
//         const elementVisible = 10;

//         if (elementTop < windowHeight - elementVisible) {
//             reveals[i].classList.add("active");
//         } else {
//             reveals[i].classList.remove("active");
//         }
//     }
// }
// window.addEventListener('scroll', pop);


function revealOnScroll(selector, offset = 10) {
    const elements = document.querySelectorAll(selector);
    const windowHeight = window.innerHeight;

    elements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - offset) {
            el.classList.add("active");
        } else {
            el.classList.remove("active");
        }
    });
}

// Attach to scroll event
window.addEventListener("scroll", () => {
    revealOnScroll(".pop");
    revealOnScroll(".card");
    revealOnScroll(".slide-left");
    revealOnScroll(".slide-up");
    revealOnScroll(".scale-up");
    revealOnScroll(".fade-in");
    revealOnScroll(".slide-left");
});



// Intersection Observer
function setupRevealObserver(selector, offset = "0px") {
    const elements = document.querySelectorAll(selector);

    const options = {
        root: null,
        rootMargin: `0px 0px -${offset} 0px`,
        threshold: 0
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                obs.unobserve(entry.target); // Optional: remove once revealed
            }
        });
    }, options);

    elements.forEach(el => observer.observe(el));
}

// Initialize for cards
setupRevealObserver(".pop", "10%");

setupRevealObserver(".fade-in");
setupRevealObserver(".slide-up", "10%");
setupRevealObserver(".slide-left", "10%");
setupRevealObserver(".scale-up", "10%");

// Auto Incrementing numbers to required level.
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".stat-num");
  const duration = 2000;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    const increment = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    update();
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target); // Run once
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach(counter => observer.observe(counter));
});
