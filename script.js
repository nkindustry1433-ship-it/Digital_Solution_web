
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const bootScreen = document.querySelector(".boot-screen");
document.body.classList.add("boot-loading");

window.addEventListener("load", () => {
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 1450;
    window.setTimeout(() => {
        bootScreen?.classList.add("is-hidden");
        document.body.classList.remove("boot-loading");
    }, delay);
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    });
});

const today = new Date();
const currentYear = today.getFullYear();

document.getElementById("year").textContent = currentYear;
document.getElementById("hero-year").textContent = currentYear;
document.getElementById("poster-year").textContent = currentYear;
document.getElementById("daymark-day").textContent = today.getDate();
document.getElementById("daymark-weekday").textContent =
    today.toLocaleDateString("en-US", { weekday: "long" });

const revealElements = document.querySelectorAll(
    ".section-heading, .numbers-strip, .about-grid, .technology-content, .process-grid, .service-card, .app-project, .creative-heading, .creative-project, .detail-grid, .faq-grid, .contact-inner"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element, index) => {
        element.setAttribute("data-reveal", "");
        if (element.classList.contains("service-card")) {
            element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
        }
        revealObserver.observe(element);
    });
}

const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

const scrollProgress = document.querySelector(".scroll-progress span");
window.addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? window.scrollY / total : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
}, { passive: true });

const observedSections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navItems.forEach((item) => {
                item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    observedSections.forEach((section) => sectionObserver.observe(section));
}

document.querySelectorAll(".section-heading h2").forEach((heading) => {
    heading.setAttribute("data-motion-copy", "");
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = new FormData(contactForm).get("email");

    const recipient = "Nkindustry1433@gmail.com";
    const subject = encodeURIComponent("New Project Enquiry - NK Industry");

    const body = encodeURIComponent(
        `Hello NK Industry,

My email address is: ${email}

I would like to discuss a new project.

Please contact me.

Best regards`
    );

    const mailtoLink =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.getElementById("particle-canvas");
const cursorGlow = document.querySelector(".cursor-glow");

if (!reducedMotion && canvas) {
    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    function resizeParticles() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const count = Math.min(55, Math.floor(width / 28));
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.18,
            vy: (Math.random() - 0.5) * 0.18,
            radius: Math.random() * 1.4 + 0.3
        }));
    }

    function drawParticles() {
        context.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            const particle = particles[i];
            particle.x += particle.vx;
            particle.y += particle.vy;
            if (particle.x < 0 || particle.x > width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > height) particle.vy *= -1;

            context.beginPath();
            context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(201,255,74,0.38)";
            context.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 110) {
                    context.beginPath();
                    context.moveTo(particle.x, particle.y);
                    context.lineTo(other.x, other.y);
                    context.strokeStyle = `rgba(201,255,74,${0.07 * (1 - distance / 110)})`;
                    context.stroke();
                }
            }
        }
        requestAnimationFrame(drawParticles);
    }

    resizeParticles();
    drawParticles();
    window.addEventListener("resize", resizeParticles);

    const parallaxTargets = document.querySelectorAll(".hero-visual, .app-project-art, .creative-art");
    window.addEventListener("scroll", () => {
        if (window.innerWidth < 760) return;
        parallaxTargets.forEach((target) => {
            const rect = target.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            const distance = rect.top - window.innerHeight * 0.5;
            const offset = Math.max(-18, Math.min(18, distance * -0.025));
            target.style.setProperty("--parallax-y", `${offset}px`);
        });
    }, { passive: true });

    window.addEventListener("pointermove", (event) => {
        cursorGlow.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
    }, { passive: true });

    document.querySelectorAll(".app-project, .service-card").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${y * -7}deg) translateY(-7px)`;
        });
        card.addEventListener("pointerleave", () => {
            card.style.transform = "";
        });
    });

    document.querySelectorAll(".primary-button, .download-button, .nav-cta, .back-top").forEach((element) => {
        element.addEventListener("pointermove", (event) => {
            const rect = element.getBoundingClientRect();
            const x = event.clientX - (rect.left + rect.width / 2);
            const y = event.clientY - (rect.top + rect.height / 2);
            element.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
        });
        element.addEventListener("pointerleave", () => {
            element.style.transform = "";
        });
    });

    document.querySelectorAll("[data-count]").forEach((counter) => {
        const target = Number(counter.dataset.count);
        const observer = new IntersectionObserver((entries, counterObserver) => {
            if (!entries[0].isIntersecting) return;
            counterObserver.disconnect();
            const start = performance.now();
            const duration = 900;
            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = String(Math.round(target * eased));
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        }, { threshold: 0.7 });
        observer.observe(counter);
    });
}

