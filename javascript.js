// ============================================
// NAVIGATION & SMOOTH SCROLLING
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeSmoothScroll();
    initializeScrollSpyNav();
    initializeResume();
    initializeScrollAnimations();
});

// Mobile Menu Toggle
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger) return;
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth Scroll Behavior
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// SCROLL SPY - ACTIVE NAV LINK INDICATOR
// ============================================

function initializeScrollSpyNav() {
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// RESUME DOWNLOAD FUNCTIONALITY
// ============================================

function initializeResume() {
    const resumeBtn = document.getElementById('resumeBtn');
    
    if (!resumeBtn) return;
    
    resumeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create resume content as PDF text
        // This is a fallback - in production, you would link to actual resume file
        const resumeContent = generateResumeContent();
        
        // For demonstration, we'll create a downloadable text file
        // In production, you would use a library like jsPDF or link to a hosted PDF
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
        element.setAttribute('download', 'Abish_M_Resume.txt');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        
        // Show toast notification
        showNotification('Resume downloading...', 'success');
    });
}

// Generate Resume Content
function generateResumeContent() {
    return `
ABISH M
Frontend Developer | Java Developer | Fresher

Contact Information:
Email: abishmathi7@gmail.com
Phone: +91 6382978921
Location: Kanyakumari, Tamil Nadu
GitHub: github.com/Abish-M
Availability: Immediately Available

PROFESSIONAL SUMMARY:
Motivated Computer Science graduate (B.E., 2025) with hands-on experience in HTML, CSS, JavaScript, Java, MySQL, and responsive UI design, backed by a 4-month internship at Kodnest Technologies. Delivered two live web projects demonstrating end-to-end frontend development skills. Strong problem-solver with excellent team collaboration and communication abilities.

TECHNICAL SKILLS:

Frontend:
- HTML5, CSS3, JavaScript (ES6)
- Responsive Design
- Bootstrap

Programming:
- Java (Core)
- Python (Basic)

Database & Backend:
- MySQL, SQL, JDBC

Tools & Frameworks:
- Git, GitHub
- REST API (Basic)
- React.js (Learning)
- Spring Boot (Learning)

Soft Skills:
- Problem Solving
- Team Collaboration
- Communication
- Manual Testing & Usability Testing

EXPERIENCE:

Software Development Intern
Kodnest Technologies | Bengaluru, Karnataka
November 2025 – March 2026

- Developed and tested web application features using Java, MySQL, and frontend technologies
- Debugged and resolved issues across the stack, improving reliability and code quality
- Collaborated with senior engineers following professional development workflows
- Gained exposure to manual testing, usability testing, and technical documentation

PROJECTS:

1. Auto Booking Website (Live Project)
- Built a full auto-rickshaw booking web app using HTML, CSS, and JavaScript
- Implemented travel detail form fields with client-side validation
- Designed responsive layouts for desktop and mobile devices
- Applied JavaScript logic for dynamic state management

2. Fashion Store Website (Live Project)
- Designed a responsive e-commerce storefront
- Built product grid layouts with discounts and promotional features
- Ensured cross-browser compatibility and optimized CSS
- Applied semantic HTML and clean CSS architecture

EDUCATION:

Bachelor of Engineering (B.E.) - Computer Science
Amrita College of Engineering and Technology
2021 – 2025 | CGPA: 7.56

Higher Secondary Education (12th)
S.L.B. Govt. Hr. Sec. School, Nagercoil
2021 | 74.93%

Secondary Education (10th)
S.L.B. Govt. Hr. Sec. School, Nagercoil
2019 | 57.8%

Keywords: Frontend Development, Web Development, HTML, CSS, JavaScript, Java, MySQL, 
Responsive Design, Bootstrap, Full Stack, Entry Level, Fresher, Immediate Joiner
    `;
}

// ============================================
// SCROLL ANIMATIONS - FADE IN ON SCROLL
// ============================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe skill cards
    document.querySelectorAll('.skill-category').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Observe project cards
    document.querySelectorAll('.project-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Observe stat cards
    document.querySelectorAll('.stat-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Observe timeline items
    document.querySelectorAll('.timeline-content, .education-content').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Observe contact methods
    document.querySelectorAll('.contact-method').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ============================================
// NOTIFICATIONS / TOAST
// ============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 500;
        z-index: 9999;
        animation: slideInDown 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInDown 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ============================================
// COPY EMAIL & CONTACT FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to contact links
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', function(e) {
            // Allow default behavior (opens email client)
            // But you could show a notification here
        });
    });
});

// ============================================
// KEYBOARD NAVIGATION SUPPORT
// ============================================

document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// ============================================
// PERFORMANCE: LAZY LOADING FOR IMAGES (if added in future)
// ============================================

if ('IntersectionObserver' in window) {
    let imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================
// UTILITY: ACTIVE STATE FOR NAV LINKS
// ============================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 250) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

updateActiveNavLink();

// ============================================
// FORM VALIDATION (if contact form added in future)
// ============================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ============================================
// COUNTER ANIMATION FOR STATS (Optional Enhancement)
// ============================================

function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                // Extract number from text
                const numberMatch = finalValue.match(/\d+/);
                if (numberMatch) {
                    const number = parseInt(numberMatch[0]);
                    const duration = 1000; // ms
                    const increment = number / (duration / 16);
                    let current = 0;
                    
                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            target.textContent = finalValue;
                            clearInterval(counter);
                            target.classList.add('animated');
                        } else {
                            target.textContent = Math.floor(current) + '+';
                        }
                    }, 16);
                }
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

animateCounters();

// ============================================
// PREVENT SPAM CLICKING
// ============================================

function debounce(func, wait) {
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

// ============================================
// DETECT MOBILE DEVICE
// ============================================

function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// ============================================
// CONSOLE MESSAGE FOR DEVELOPER
// ============================================

console.log('%c Welcome to Abish M Portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c Built with HTML, CSS & JavaScript', 'color: #ec4899; font-size: 14px;');
console.log('%c Made with ❤️ by Abish M', 'color: #10b981; font-size: 12px;');

// ============================================
// INITIALIZE ALL ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    console.log('Portfolio loaded successfully');
    
    // Add loading animation
    document.body.style.animation = 'fadeInUp 0.8s ease-out';
});

// ============================================
// GRACEFUL FALLBACKS
// ============================================

// Check for CSS Grid support
if (!CSS.supports('display', 'grid')) {
    document.body.classList.add('no-grid');
    console.warn('CSS Grid not supported');
}

// Check for Flexbox support
if (!CSS.supports('display', 'flex')) {
    document.body.classList.add('no-flex');
    console.warn('Flexbox not supported');
}

// ============================================
// EXPORT FOR FUTURE USE
// ============================================

// These functions can be exported/used elsewhere
window.PortfolioUtils = {
    showNotification,
    validateEmail,
    validatePhone,
    isMobileDevice,
    debounce
};