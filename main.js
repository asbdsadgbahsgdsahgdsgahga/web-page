document.addEventListener('DOMContentLoaded', function() {
    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const responseDiv = document.getElementById('formResponse');
            
            // Show loading state
            responseDiv.innerHTML = '<div style="color: #007bff; text-align: center; padding: 1em;"><i class="fas fa-spinner fa-spin"></i> Sending message...</div>';
            responseDiv.style.display = 'block';
            
            try {
                const response = await fetch('http://localhost:5000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, message })
                });
                const data = await response.json();
                if (response.ok) {
                    responseDiv.innerHTML = '<div style="color: #28a745; background-color: #d4edda; padding: 1em; border-radius: 10px; text-align: center; margin-top: 1em;"><i class="fas fa-check-circle"></i> Message sent successfully! We will get back to you soon.</div>';
                    contactForm.reset();
                } else {
                    responseDiv.innerHTML = '<div style="color: #dc3545; background-color: #f8d7da; padding: 1em; border-radius: 10px; text-align: center; margin-top: 1em;"><i class="fas fa-exclamation-triangle"></i> ' + (data.error || 'An error occurred. Please try again.') + '</div>';
                }
            } catch (err) {
                console.error('Error:', err);
                responseDiv.innerHTML = '<div style="color: #dc3545; background-color: #f8d7da; padding: 1em; border-radius: 10px; text-align: center; margin-top: 1em;"><i class="fas fa-exclamation-triangle"></i> Could not connect to server. Please check your internet connection.</div>';
            }
        });
    }

    // Admission form handling
    const admissionForm = document.getElementById('admissionForm');
    if (admissionForm) {
        admissionForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const formData = new FormData(admissionForm);
            const data = Object.fromEntries(formData);
            const responseDiv = document.getElementById('formResponse');
            
            // Show loading state
            responseDiv.innerHTML = '<div style="color: #007bff; text-align: center; padding: 1em;"><i class="fas fa-spinner fa-spin"></i> Submitting application...</div>';
            responseDiv.style.display = 'block';
            
            try {
                const response = await fetch('http://localhost:5000/api/admission', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                const result = await response.json();
                if (response.ok) {
                    responseDiv.innerHTML = '<div style="color: #28a745; background-color: #d4edda; padding: 1em; border-radius: 10px; text-align: center; margin-top: 1em;"><i class="fas fa-check-circle"></i> Application submitted successfully! We will review your application and contact you soon.</div>';
                    admissionForm.reset();
                } else {
                    responseDiv.innerHTML = '<div style="color: #dc3545; background-color: #f8d7da; padding: 1em; border-radius: 10px; text-align: center; margin-top: 1em;"><i class="fas fa-exclamation-triangle"></i> ' + (result.error || 'An error occurred. Please try again.') + '</div>';
                }
            } catch (err) {
                console.error('Error:', err);
                responseDiv.innerHTML = '<div style="color: #dc3545; background-color: #f8d7da; padding: 1em; border-radius: 10px; text-align: center; margin-top: 1em;"><i class="fas fa-exclamation-triangle"></i> Could not connect to server. Please check your internet connection.</div>';
            }
        });
    }

    // Smooth scrolling function
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Add active class to current navigation item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.program-card, .testimonial-card, .campus-item, .stat-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add loading state to buttons
    const buttons = document.querySelectorAll('button[type="submit"]');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.textContent;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            this.disabled = true;
            
            // Reset button after 5 seconds if no response
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 5000);
        });
    });

    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat-item h3');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                const numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
                
                if (numericValue) {
                    animateNumber(target, 0, numericValue, 2000);
                }
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));

    function animateNumber(element, start, end, duration) {
        const startTime = performance.now();
        const originalText = element.textContent;
        
        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (end - start) * progress);
            element.textContent = originalText.replace(/\d+/, current);
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        }
        
        requestAnimationFrame(updateNumber);
    }

    // Test backend connection on page load
    async function testBackendConnection() {
        try {
            const response = await fetch('http://localhost:5000/api/stats');
            if (response.ok) {
                console.log('Backend is running successfully');
            } else {
                console.warn('Backend responded with error:', response.status);
            }
        } catch (err) {
            console.warn('Backend connection failed:', err.message);
        }
    }
    
    // Test connection after a short delay
    setTimeout(testBackendConnection, 1000);
}); 