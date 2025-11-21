// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Hamburger Animation
    hamburger.classList.toggle('toggle');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// Scroll Reveal Animation
window.sr = ScrollReveal();

sr.reveal('.hero-content', {
    duration: 1000,
    origin: 'left',
    distance: '100px',
    easing: 'ease-in-out'
});

sr.reveal('.section-header', {
    duration: 1000,
    origin: 'bottom',
    distance: '50px',
    easing: 'ease-in-out'
});

sr.reveal('.service-card', {
    duration: 1000,
    interval: 200,
    origin: 'bottom',
    distance: '50px',
    easing: 'ease-in-out'
});

sr.reveal('.doctor-card', {
    duration: 1000,
    interval: 200,
    origin: 'bottom',
    distance: '50px',
    easing: 'ease-in-out'
});

sr.reveal('.testimonial-card', {
    duration: 1000,
    interval: 200,
    origin: 'bottom',
    distance: '50px',
    easing: 'ease-in-out'
});

sr.reveal('.contact-info', {
    duration: 1000,
    origin: 'left',
    distance: '100px',
    easing: 'ease-in-out'
});

sr.reveal('.contact-form', {
    duration: 1000,
    origin: 'right',
    distance: '100px',
    easing: 'ease-in-out'
});

// Form Submission
const form = document.getElementById('appointmentForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const department = document.getElementById('department').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (name && email && phone && date && department && message) {
            // In a real application, you would send this data to a server
            console.log('Appointment requested:', { name, email, phone, date, department, message });
            
            // Show success message
            alert('Thank you for your appointment request! We will contact you soon to confirm.');
            
            // Reset form
            form.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.padding = '20px 0';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Testimonial slider functionality
document.addEventListener('DOMContentLoaded', function() {
    const testimonialSlider = document.querySelector('.testimonial-slider');
    
    if (testimonialSlider) {
        // Auto-scroll testimonials
        let scrollAmount = 0;
        const scrollSpeed = 1;
        const scrollInterval = 30;
        
        setInterval(() => {
            if (testimonialSlider.scrollWidth > testimonialSlider.clientWidth) {
                scrollAmount += scrollSpeed;
                
                if (scrollAmount >= testimonialSlider.scrollWidth - testimonialSlider.clientWidth) {
                    scrollAmount = 0;
                }
                
                testimonialSlider.scrollTo({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }
        }, scrollInterval);
    }
});

// Set minimum date for appointment form to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});