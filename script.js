// Madhouse Coffee Landing Page - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navigation background on scroll
    const nav = document.querySelector('.nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(26, 20, 16, 0.98)';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            nav.style.background = 'rgba(26, 20, 16, 0.95)';
            nav.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });

    // Observe menu items with delay
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });

    // Steam animation enhancement
    const steamContainers = document.querySelectorAll('.steam');
    setInterval(() => {
        steamContainers.forEach(steam => {
            steam.style.animationDuration = `${1.5 + Math.random()}s`;
        });
    }, 3000);

    // Menu item hover effect - create ripple
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function(e) {
            const ripple = document.createElement('div');
            ripple.classList.add('ripple');
            ripple.style.cssText = `
                position: absolute;
                width: 300px;
                height: 300px;
                background: radial-gradient(circle, rgba(201,162,39,0.15) 0%, transparent 70%);
                border-radius: 50%;
                pointer-events: none;
                transform: translate(-50%, -50%);
                z-index: 1;
            `;

            const rect = this.getBoundingClientRect();
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;

            this.style.position = 'relative';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Console Easter Egg
    console.log('%c☕ Madhouse Coffee ', 'background: #C9A227; color: #1a1410; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%cWelcome, coffee enthusiast! ', 'color: #9CA3AF; font-size: 14px;');
    console.log('%cP.S. We add an extra shot of joy for console visitors ☕️', 'color: #6B4423; font-style: italic;');

    // Performance: lazy load images if any are added later
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        // This browser supports native lazy loading
    }

    // Add loading state to order button (for future integration)
    const orderBtn = document.querySelector('.btn-primary');
    if (orderBtn) {
        orderBtn.addEventListener('click', function(e) {
            // This would trigger a modal or redirect in a full implementation
            console.log('Order flow would start here!');
        });
    }
});

// Add ripple effect CSS dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .ripple {
        animation: rippleEffect 0.6s ease-out forwards;
    }

    @keyframes rippleEffect {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);
