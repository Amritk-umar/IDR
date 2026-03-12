document.addEventListener("DOMContentLoaded", () => {

    // --- 1. Smooth Scrolling with Offset ---
    // Handles all links starting with # to account for the sticky header height
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = document.querySelector('.sticky-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 2. Reveal on Scroll (Intersection Observer) ---
    const revealCallback = (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15
    });

    // Automatically add 'reveal' class and observe major elements
    const elementsToReveal = document.querySelectorAll('section, .card, .step, h1, h2, .pipeline-container');
    elementsToReveal.forEach((el) => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // --- 3. Contact Form Interactivity & Validation ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button');
            const originalText = submitBtn.innerText;

            // Visual feedback: disable button and show "sending" state
            submitBtn.innerText = "Registering...";
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.7";
            submitBtn.style.cursor = "not-allowed";

            // Simulate an API call (1.5 seconds)
            setTimeout(() => {
                alert("Thank you for your interest! The Institute of Digital Risk will contact you soon.");
                contactForm.reset();

                // Reset button state
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = "1";
                submitBtn.style.cursor = "pointer";
            }, 1500);
        });
    }

    // --- 4. Navbar Shadow on Scroll ---
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.sticky-nav');
        if (window.scrollY > 20) {
            nav.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.08)";
            nav.style.padding = "0.6rem 10%"; // "Shrinking" effect on scroll
        } else {
            nav.style.boxShadow = "none";
            nav.style.padding = "0.8rem 10%";
        }
    });

});