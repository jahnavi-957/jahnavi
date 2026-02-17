// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.scroll-reveal, .fade-in');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('visible');
            } else {
                element.classList.remove('visible'); // Optional: remove to re-animate on scroll up
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // EmailJS Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            // Show loading state
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'SENDING...';

            // Generate these IDs at https://dashboard.emailjs.com/
            // emailjs.sendForm('service_a7gy7cn', 'template_we99t99', this)
            emailjs.sendForm('service_a7gy7cn', 'template_we99t99', this)
                .then(function () {
                    console.log('SUCCESS!');
                    btn.innerText = 'MESSAGE SENT!';
                    contactForm.reset();
                    setTimeout(() => {
                        btn.innerText = originalText;
                    }, 3000);
                }, function (error) {
                    console.log('FAILED...', error);
                    btn.innerText = 'FAILED. TRY AGAIN.';
                    setTimeout(() => {
                        btn.innerText = originalText;
                    }, 3000);
                });
        });
    }
});
