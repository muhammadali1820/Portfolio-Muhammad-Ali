// Portfolio JavaScript - Muhammad Ali
// Handles theme switching, animations, and interactive elements

class PortfolioApp {
    constructor() {
        this.isDarkMode = localStorage.getItem('theme') === 'dark';
        this.particles = [];
        this.init();
    }

    init() {
        this.setupTheme();
        this.setupNavigation();
        this.setupAnimations();
        this.setupParticles();
        this.setupCounters();
        this.setupSkillBars();
        this.setupTypewriter();
        this.setupScrollAnimations();
    }

    // Theme Management
    setupTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        const body = document.body;
        const nav = document.querySelector('.glass-nav');

        // Apply saved theme
        if (this.isDarkMode) {
            body.classList.add('dark');
            nav.classList.remove('light');
        } else {
            body.classList.remove('dark');
            nav.classList.add('light');
        }

        // Theme toggle handler
        themeToggle.addEventListener('click', () => {
            this.isDarkMode = !this.isDarkMode;
            
            if (this.isDarkMode) {
                body.classList.add('dark');
                nav.classList.remove('light');
                localStorage.setItem('theme', 'dark');
            } else {
                body.classList.remove('dark');
                nav.classList.add('light');
                localStorage.setItem('theme', 'light');
            }

            // Update particle colors
            this.updateParticleColors();
        });
    }

    // Navigation Management
    setupNavigation() {
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Mobile menu toggle
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Handle internal page links
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const offsetTop = target.offsetTop - 80; // Account for fixed nav
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }

                // Close mobile menu after click
                mobileMenu.classList.add('hidden');
            });
        });

        // Active navigation highlighting
        window.addEventListener('scroll', () => {
            this.updateActiveNavigation();
        });
    }

    updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-blue-500');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-blue-500');
            }
        });
    }

    // Animation Setup
    setupAnimations() {
        // Animate elements on page load
        anime({
            targets: '.hero-title',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 1000,
            easing: 'easeOutExpo',
            delay: 500
        });

        anime({
            targets: '.hero-subtitle',
            translateY: [30, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutExpo',
            delay: 1000
        });

        anime({
            targets: '.hero-content p',
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 600,
            easing: 'easeOutExpo',
            delay: 1500
        });

        anime({
            targets: '.hero-content .btn-primary, .hero-content .inline-flex',
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 600,
            easing: 'easeOutExpo',
            delay: 2000
        });
    }

    // Particle System
    setupParticles() {
        const container = document.getElementById('particle-container');
        if (!container) return;

        // Create canvas for particles
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        container.appendChild(canvas);

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.radius = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.isDarkMode ? 
                    `rgba(255, 255, 255, ${this.opacity})` : 
                    `rgba(79, 124, 255, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Create particles
        for (let i = 0; i < 50; i++) {
            this.particles.push(new Particle());
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw particles
            this.particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            // Draw connections
            this.drawConnections(ctx);

            requestAnimationFrame(animate);
        };
        animate();
    }

    drawConnections(ctx) {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    ctx.strokeStyle = this.isDarkMode ?
                        `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})` :
                        `rgba(79, 124, 255, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }

    updateParticleColors() {
        this.particles.forEach(particle => {
            // Colors will be updated in the next draw cycle
        });
    }

    // Typewriter Effect
    setupTypewriter() {
        const typedElement = document.getElementById('typed-text');
        if (!typedElement) return;

        const options = {
            strings: [
                'Software Engineer',
                'AI/ML Specialist',
                'Computer Vision Enthusiast',
                'Innovation Developer'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        };

        new Typed('#typed-text', options);
    }

    // Counter Animations
    setupCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        };

        // Intersection Observer for counters
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Skill Bar Animations
    setupSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        const animateSkillBar = (bar) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, 500);
        };

        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBar(entry.target);
                    skillObserver.unobserve(entry.target);
                }
            });
        });

        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
    }

    // Scroll-triggered Animations
    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll('.card-hover, section > div > div');

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        translateY: [30, 0],
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'easeOutExpo',
                        delay: Math.random() * 200
                    });
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(element => {
            scrollObserver.observe(element);
        });
    }

    // Utility Methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Form Validation (for contact page)
    validateForm(formData) {
        const errors = {};
        
        if (!formData.name || formData.name.trim().length < 2) {
            errors.name = 'Name must be at least 2 characters long';
        }
        
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }
        
        if (!formData.subject || formData.subject.trim().length < 5) {
            errors.subject = 'Subject must be at least 5 characters long';
        }
        
        if (!formData.message || formData.message.trim().length < 10) {
            errors.message = 'Message must be at least 10 characters long';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutExpo'
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInExpo',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
    } else {
        // Resume animations when page becomes visible
        if (window.portfolioApp) {
            window.portfolioApp.setupParticles();
        }
    }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioApp;
}