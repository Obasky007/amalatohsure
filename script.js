// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initializeScrollProgress();
    initializeNavbar();
    initializeMobileMenu();
    initializeScrollReveal();
    initializeCounterAnimation();
    initializeGalleryLightbox();
    initializeSmoothScroll();
    initializeToastNotifications();
});

// ====== SCROLL PROGRESS ======
function initializeScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        progressBar.style.transform = `scaleX(${progress})`;
    });
}

// ====== NAVBAR SCROLL EFFECT ======
function initializeNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('py-0');
            navbar.querySelector('.nav-glass')?.classList.add('shadow-xl', 'shadow-black/10');
        } else {
            navbar.classList.remove('py-0');
            navbar.querySelector('.nav-glass')?.classList.remove('shadow-xl', 'shadow-black/10');
        }

        lastScroll = currentScroll;
    });
}

// ====== MOBILE MENU ======
function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (!mobileToggle || !mobileClose || !mobileMenu) return;

    function openMobileMenu() {
        mobileMenu.classList.remove('translate-y-full');
        mobileMenu.classList.add('translate-y-0');
        document.body.style.overflow = 'hidden';

        mobileLinks.forEach((link, i) => {
            setTimeout(() => {
                link.classList.remove('opacity-0', 'translate-x-4', 'translate-y-4');
                link.classList.add('opacity-100', 'translate-x-0', 'translate-y-0');
            }, 100 + i * 60);
        });
    }

    function closeMobileMenu() {
        mobileLinks.forEach(link => {
            link.classList.add('opacity-0', 'translate-x-4', 'translate-y-4');
            link.classList.remove('opacity-100', 'translate-x-0', 'translate-y-0');
        });

        mobileMenu.classList.add('translate-y-full');
        mobileMenu.classList.remove('translate-y-0');
        document.body.style.overflow = '';
    }

    mobileToggle.addEventListener('click', openMobileMenu);
    mobileClose.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

// ====== SCROLL REVEAL ======
function initializeScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 50);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
}

// ====== COUNTER ANIMATION ======
function initializeCounterAnimation() {
    const counterValues = document.querySelectorAll('.counter-value');
    if (counterValues.length === 0) return;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterValues.forEach(el => counterObserver.observe(el));
}

function animateCounter(element, target) {
    let current = 0;
    const duration = 2000;
    const fps = 60;
    const frameDuration = duration / fps;
    let elapsedFrames = 0;

    const timer = setInterval(() => {
        elapsedFrames++;
        const progress = elapsedFrames / fps;

        // Easing function (ease-out-cubic)
        const easeProgress = 1 - Math.pow(1 - progress, 3);

        current = target * easeProgress;

        if (elapsedFrames >= fps) {
            current = target;
            clearInterval(timer);
        }

        // Format the number with K+ suffix for thousands
        const displayValue = formatCounterNumber(Math.floor(current), target);
        element.textContent = displayValue;
    }, frameDuration);
}

function formatCounterNumber(current, target) {
    if (target >= 1000) {
        return (current / 1000).toFixed(current === target ? 0 : 1) + 'K+';
    }
    return current.toLocaleString();
}

// ====== GALLERY LIGHTBOX ======
function initializeGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    if (!lightbox || galleryItems.length === 0) return;

    function closeLightbox() {
        lightbox.classList.add('opacity-0', 'pointer-events-none');
        lightbox.classList.remove('opacity-100');
    }

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.remove('opacity-0', 'pointer-events-none');
                lightbox.classList.add('opacity-100');
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

// ====== SMOOTH SCROLL FOR ANCHOR LINKS ======
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ====== TOAST NOTIFICATION FOR ORDER BUTTONS ======
function showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-500';
    toast.style.cssText = 'background: rgba(200,149,108,0.95); color: #0F0A04; backdrop-filter: blur(12px); box-shadow: 0 8px 32px rgba(200,149,108,0.3);';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(10px)';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function initializeToastNotifications() {
    document.querySelectorAll('.meal-card').forEach(card => {
        card.addEventListener('click', () => {
            const name = card.querySelector('h3')?.textContent || 'this item';
            showToast(`${name} added! Redirecting to order...`);
        });
    });
}