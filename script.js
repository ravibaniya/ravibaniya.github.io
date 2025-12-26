// script.js

document.addEventListener('DOMContentLoaded', function() {
    // Set current year
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Set last updated date
    const lastUpdated = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('lastUpdated').textContent = lastUpdated;
    
    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check for saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('theme') || 
                       (prefersDark.matches ? 'dark' : 'light');
    
    document.body.className = savedTheme;
    updateThemeButton(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
        document.body.className = newTheme;
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);
    });
    
    function updateThemeButton(theme) {
        const icon = theme === 'dark' ? 'fa-sun' : 'fa-moon';
        themeToggle.innerHTML = `<i class="fas ${icon}"></i>`;
        themeToggle.setAttribute('aria-label', 
            theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = navLinks.classList.contains('active') ? 'fa-times' : 'fa-bars';
        menuToggle.innerHTML = `<i class="fas ${icon}"></i>`;
        menuToggle.setAttribute('aria-label', 
            navLinks.classList.contains('active') ? 'Close menu' : 'Open menu');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            menuToggle.setAttribute('aria-label', 'Open menu');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav link on scroll
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Animated counters
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
    
    // Skill bars animation
    function animateSkillBars() {
        const skillLevels = document.querySelectorAll('.skill-level');
        
        skillLevels.forEach(skill => {
            const level = skill.getAttribute('data-level');
            skill.style.width = `${level}%`;
        });
    }
    
    // Scroll reveal animations
    function revealOnScroll() {
        const revealElements = document.querySelectorAll('.reveal');
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('active');
                
                // Trigger animations for specific elements
                if (element.classList.contains('hero-stats')) {
                    animateCounters();
                }
                if (element.classList.contains('skill-level')) {
                    animateSkillBars();
                }
            }
        });
    }
    
    // Initial animations
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || filter === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Certificate modal
    const certificateModal = document.getElementById('certificateModal');
    const viewCertificateButtons = document.querySelectorAll('.view-certificate');
    const modalCertificate = document.getElementById('modalCertificate');
    const modalTitle = document.getElementById('modalTitle');
    const modalIssuer = document.getElementById('modalIssuer');
    const modalDownload = document.getElementById('modalDownload');
    const modalClose = document.querySelector('.modal-close');
    
    // Certificate data
    const certificateData = {
        'google-it': {
            title: 'Google IT Support Professional Certificate',
            issuer: 'Coursera',
            image: 'assets/certificates/google-it.jpg',
            download: 'assets/certificates/google-it.jpg'
        },
        'diploma': {
            title: 'Diploma in Information Technology',
            issuer: 'Macquarie University',
            image: 'assets/certificates/diploma.jpg',
            download: 'assets/certificates/diploma.jpg'
        },
        'web-dev': {
            title: 'Web Development Certification',
            issuer: 'DEEP IT & Computer Training Institute',
            image: 'assets/certificates/web-dev.jpg',
            download: 'assets/certificates/web-dev.jpg'
        }
    };
    
    viewCertificateButtons.forEach(button => {
        button.addEventListener('click', () => {
            const certId = button.getAttribute('data-cert');
            const cert = certificateData[certId];
            
            if (cert) {
                modalCertificate.src = cert.image;
                modalCertificate.alt = cert.title;
                modalTitle.textContent = cert.title;
                modalIssuer.textContent = cert.issuer;
                modalDownload.href = cert.download;
                modalDownload.download = `${cert.title.replace(/\s+/g, '-').toLowerCase()}.jpg`;
                
                certificateModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    function closeModal() {
        certificateModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    modalClose.addEventListener('click', closeModal);
    certificateModal.addEventListener('click', (e) => {
        if (e.target === certificateModal) closeModal();
    });
    
    // Download CV
    const downloadCVButtons = document.querySelectorAll('#downloadCV, #downloadCVFooter');
    
    downloadCVButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create a temporary link for download
            const link = document.createElement('a');
            link.href = 'assets/cv/Ravi-Baniya-CV.pdf'; // Update with your actual CV path
            link.download = 'Ravi-Baniya-CV.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Fallback message if file doesn't exist
            setTimeout(() => {
                alert('CV download initiated! If download doesn\'t start, make sure the file exists at assets/cv/Ravi-Baniya-CV.pdf');
            }, 1000);
        });
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const submitButton = this.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            
            // Show loading state
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;
            
            try {
                // In a real implementation, you would send this to a server
                // For now, simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Show success message
                formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
                formStatus.style.color = '#10b981';
                
                // Reset form
                this.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
                
            } catch (error) {
                formStatus.textContent = 'Error sending message. Please try again.';
                formStatus.style.color = '#ef4444';
            } finally {
                // Restore button
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }
        });
    }
    
    // Testimonial slider
    const testimonialSlides = document.querySelectorAll('.testimonial');
    const testimonialDots = document.querySelectorAll('.dot');
    const testimonialPrev = document.querySelector('.testimonial-prev');
    const testimonialNext = document.querySelector('.testimonial-next');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        
        testimonialSlides[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    if (testimonialPrev && testimonialNext) {
        testimonialPrev.addEventListener('click', () => {
            let newIndex = currentTestimonial - 1;
            if (newIndex < 0) newIndex = testimonialSlides.length - 1;
            showTestimonial(newIndex);
        });
        
        testimonialNext.addEventListener('click', () => {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= testimonialSlides.length) newIndex = 0;
            showTestimonial(newIndex);
        });
        
        testimonialDots.forEach((dot, index) => {
            dot.addEventListener('click', () => showTestimonial(index));
        });
        
        // Auto advance testimonials
        setInterval(() => {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= testimonialSlides.length) newIndex = 0;
            showTestimonial(newIndex);
        }, 5000);
    }
    
    // Profile image error handling
    const profileImage = document.getElementById('profileImage');
    if (profileImage) {
        profileImage.onerror = function() {
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="40" r="20" fill="%2360a5fa"/><rect x="30" y="65" width="40" height="30" rx="10" fill="%2360a5fa"/><text x="50" y="30" text-anchor="middle" dy=".3em" fill="white" font-size="40">R</text></svg>';
        };
    }
    
    // Certificate images error handling
    document.querySelectorAll('.cert-img').forEach(img => {
        img.onerror = function() {
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%231e293b"/><text x="150" y="100" text-anchor="middle" dy=".3em" fill="%2394a3b8" font-size="16">Certificate Preview</text></svg>';
        };
    });
    
    // Project images error handling
    document.querySelectorAll('.project-image img').forEach(img => {
        img.onerror = function() {
            const categories = {
                'web': '🌐',
                'security': '🛡️',
                'it': '💻'
            };
            const category = this.closest('.project-card').getAttribute('data-category');
            const emoji = categories[category] || '📁';
            
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="%231e293b"/><text x="200" y="125" text-anchor="middle" dy=".3em" fill="%2360a5fa" font-size="80">' + emoji + '</text></svg>';
        };
    });
    
    // Initialize animations
    animateSkillBars();
    
    // Show first testimonial
    if (testimonialSlides.length > 0) {
        showTestimonial(0);
    }
});

// Add smooth scrolling polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScrollPolyfill = document.createElement('script');
    smoothScrollPolyfill.src = 'https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
    document.head.appendChild(smoothScrollPolyfill);
}

// Add Intersection Observer polyfill for older browsers
if (!('IntersectionObserver' in window)) {
    const ioPolyfill = document.createElement('script');
    ioPolyfill.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
    document.head.appendChild(ioPolyfill);
}
