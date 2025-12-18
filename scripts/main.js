/**
 * Lever Pioneer - Main JavaScript
 * Handles animations, interactions, and functionality
 */

import { translations } from './translations.js';

document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initNavbar();
    initScrollAnimations();
    initStatsCounter();
    initContactForm();
    initSmoothScroll();
});

/**
 * Initialize language based on saved preference or default to Arabic
 */
function initLanguage() {
    const savedLang = localStorage.getItem('language') || 'ar';
    setLanguage(savedLang);

    const langSwitcher = document.getElementById('langSwitcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('click', () => {
            const currentLang = document.documentElement.lang;
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            setLanguage(newLang);
        });
    }
}

/**
 * Set the application language, update DOM attributes and translations
 */
function setLanguage(lang) {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('language', lang);

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const attr = el.getAttribute('data-i18n-attr');
        const translation = translations[lang][key];

        if (translation) {
            if (attr) {
                el.setAttribute(attr, translation);
            } else {
                // If it's a button or contains html
                if (el.tagName === 'BUTTON' || el.querySelector('.text-gradient')) {
                    el.innerHTML = translation;
                } else {
                    el.textContent = translation;
                }
            }
        }
    });

    // Handle special cases like form placeholders if not using data-i18n-attr
    const messageArea = document.getElementById('message');
    if (messageArea) {
        messageArea.placeholder = translations[lang]['placeholder-message'];
    }
}

/**
 * Navbar scroll effect
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

/**
 * Scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .stagger-children');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * Animated number counter for statistics
 */
function initStatsCounter() {
    const statsNumbers = document.querySelectorAll('.stats-number[data-target]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-target'));
                animateCounter(target, targetValue);
                observer.unobserve(target);
            }
        });
    }, {
        threshold: 0.5
    });

    statsNumbers.forEach(el => observer.observe(el));
}

/**
 * Animate a counter from 0 to target value
 */
function animateCounter(element, target) {
    const duration = 2000; // 2 seconds
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        const current = Math.floor(start + (target - start) * easeOutQuart);

        // Format large numbers with K suffix
        if (target >= 1000) {
            element.textContent = formatNumber(current);
        } else {
            element.textContent = current + '+';
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            // Final value
            if (target >= 1000) {
                element.textContent = formatNumber(target);
            } else {
                element.textContent = target + '+';
            }
        }
    }

    requestAnimationFrame(update);
}

/**
 * Format large numbers (17000 -> 17K+)
 */
function formatNumber(num) {
    if (num >= 1000) {
        return Math.floor(num / 1000) + 'K+';
    }
    return num.toString();
}

/**
 * Contact form handling
 */
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            // Show loading state
            submitBtn.innerHTML = '⏳ Sending...';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Show success
            submitBtn.innerHTML = '✓ Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            // Reset form
            form.reset();

            // Reset button after delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        });
    }
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    const navLinks = document.querySelector('.nav-links');
                    if (navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                    }
                }
            }
        });
    });
}

/**
 * Parallax effect for hero section (optional enhancement)
 */
function initParallax() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image-container');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;

        if (heroImage && scrolled < hero.offsetHeight) {
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });
}

/**
 * Theme toggle (optional - can be enabled later)
 */
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');

    if (toggle) {
        toggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            localStorage.setItem('theme',
                document.body.classList.contains('light-theme') ? 'light' : 'dark'
            );
        });

        // Check saved preference
        if (localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-theme');
        }
    }
}

/**
 * Cursor trail effect (optional premium enhancement)
 */
function initCursorTrail() {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    document.body.appendChild(trail);

    document.addEventListener('mousemove', (e) => {
        trail.style.left = e.pageX + 'px';
        trail.style.top = e.pageY + 'px';
    });
}

// Console welcome message
console.log('%c🏗️ Lever Pioneer Elevators', 'font-size: 24px; font-weight: bold; color: #f59e0b;');
console.log('%cProfessional Installation, Operation & Maintenance', 'font-size: 14px; color: #94a3b8;');
console.log('%cServing Riyadh, Jeddah & Egypt', 'font-size: 12px; color: #60a5fa;');
