// ========================================
// Ora_chemy Dental Care & Implant Centre — Main JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {

    // ========== Preloader ==========
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });

    // Fallback: hide preloader after 3 seconds
    setTimeout(() => {
        if (preloader) preloader.classList.add('hidden');
    }, 3000);

    // ========== Navbar & Back To Top Scroll ==========
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar position & background styling
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Scroll back to top on click
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== Mobile Navigation Menu ==========
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile navigation when a link is clicked
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ========== Active Navigation Link Highlighting ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 180;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ========== Real-time Clinic Status Indicator ==========
    function updateClinicStatus() {
        const statusEl = document.getElementById('headerClinicStatus');
        if (!statusEl) return;

        const now = new Date();
        const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const currentTimeInMinutes = hours * 60 + minutes;

        // Operating Hours Schedule:
        // Morning: 10:00 AM (600) – 2:00 PM (840)
        // Evening: 4:00 PM (960) – 9:00 PM (1260)
        const morningStart = 10 * 60;
        const morningEnd = 14 * 60;
        const eveningStart = 16 * 60;
        const eveningEnd = 21 * 60;

        if (day === 0) {
            // Sunday is Closed
            statusEl.textContent = 'Closed Now (Sunday)';
            statusEl.className = 'status-indicator closed';
        } else {
            // Monday – Saturday Schedule
            const isMorningOpen = (currentTimeInMinutes >= morningStart && currentTimeInMinutes < morningEnd);
            const isEveningOpen = (currentTimeInMinutes >= eveningStart && currentTimeInMinutes < eveningEnd);

            if (isMorningOpen || isEveningOpen) {
                statusEl.textContent = 'Open Now';
                statusEl.className = 'status-indicator open';
            } else {
                statusEl.className = 'status-indicator closed';
                if (currentTimeInMinutes < morningStart) {
                    statusEl.textContent = 'Closed · Opens at 10:00 AM';
                } else if (currentTimeInMinutes >= morningEnd && currentTimeInMinutes < eveningStart) {
                    statusEl.textContent = 'Closed · Opens at 4:00 PM';
                } else {
                    statusEl.textContent = 'Closed · Opens tomorrow at 10:00 AM';
                }
            }
        }
    }

    updateClinicStatus();
    setInterval(updateClinicStatus, 60000); // Check every minute

    // ========== Animated Statistics Counter ==========
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
                const current = Math.floor(easeOut * target);

                counter.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // Trigger counter animation when the statistics are in viewport
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(heroStats);
    }

    // ========== Scroll Reveal Fade-in Animations ==========
    const fadeElements = document.querySelectorAll(
        '.service-card, .contact-card, .gallery-item, .feature-item, .about-content-col, .about-image-wrapper'
    );

    fadeElements.forEach(el => el.classList.add('fade-in'));

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ========== Lightbox Modal for Gallery ==========
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxImg && lightboxClose) {
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        lightboxClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLightbox();
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // ========== Parallax Hero Image Zoom ==========
    const heroBgImg = document.querySelector('.hero-bg-img');
    if (heroBgImg) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroBgImg.style.transform = `scale(${1 + scrollY * 0.00025}) translateY(${scrollY * 0.15}px)`;
            }
        }, { passive: true });
    }
});
