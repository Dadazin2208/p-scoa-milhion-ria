document.addEventListener('DOMContentLoaded', () => {
    
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.12
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Remove will-change after transition completes to save memory
                setTimeout(() => {
                    entry.target.style.willChange = 'auto';
                }, 1000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.reveal');
    animatedElements.forEach(el => {
        el.style.willChange = 'opacity, transform';
        observer.observe(el);
    });

    // Custom Cursor Logic
    const cursor = document.getElementById('custom-cursor');
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    
    if (cursor && !isMobile) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        });

        const clickables = document.querySelectorAll('a, button, .hover-trigger, .card, .premium-card');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // Scroll Progress Indicator
    const scrollProgress = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        if (scrollProgress) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollProgress.style.width = scrolled + '%';
        }
    });

    // Apple Style Parallax with RequestAnimationFrame
    let scrollY = window.scrollY;
    let ticking = false;

    const layer0 = document.querySelectorAll('.layer-0');
    const layer1 = document.querySelectorAll('.layer-1');
    const layer3 = document.querySelectorAll('.layer-3');

    // Add Will Change
    if (!isMobile) {
        [...layer0, ...layer1, ...layer3].forEach(el => el.style.willChange = 'transform');
    }

    function updateParallax() {
        if (!isMobile) {
            layer0.forEach(el => {
                el.style.transform = `translate3d(0, ${scrollY * 0.15}px, 0)`;
            });
            layer1.forEach(el => {
                el.style.transform = `translate3d(0, ${scrollY * 0.3}px, 0)`;
            });
            layer3.forEach(el => {
                el.style.transform = `translate3d(0, ${scrollY * -0.08}px, 0)`;
            });
        }
        
        // Navbar Scrolled Effect
        const nav = document.querySelector('.navbar');
        if (nav) {
            if (scrollY > 60) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
        
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });
    
    // Trigger initially
    updateParallax();
    
    // Hero Entrance Sequence
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('.hero-text .reveal');
        heroReveals.forEach(el => el.classList.add('visible'));
        const heroImg = document.querySelector('.hero-image');
        if(heroImg) setTimeout(() => heroImg.classList.add('loaded'), 200);
    }, 100);

    // 3D Tilt Effect on Hero Image
    const heroImgContainer = document.querySelector('.hero-image');
    const heroImgObj = document.getElementById('hero-img');

    if (heroImgContainer && heroImgObj) {
        // Apply perspective to the container
        heroImgContainer.style.perspective = '1000px';
        
        const handleTilt = (e) => {
            const rect = heroImgContainer.getBoundingClientRect();
            
            let clientX, clientY;
            if (e.type.includes('touch')) {
                clientX = e.touches[0].clientX;
                clientY = e.touches[0].clientY;
            } else {
                clientX = e.clientX;
                clientY = e.clientY;
            }
            
            // Calculate cursor position relative to the center of the image container
            const x = clientX - rect.left - rect.width / 2;
            const y = clientY - rect.top - rect.height / 2;
            
            // Clamp the values to keep the rotation within bounds even if pointer goes outside
            const clampedX = Math.max(-1, Math.min(1, x / (rect.width / 2)));
            const clampedY = Math.max(-1, Math.min(1, y / (rect.height / 2)));
            
            // Calculate tilt angles (max 15 degrees)
            const tiltX = -clampedY * 15; 
            const tiltY = clampedX * 15;
            
            // Apply 3D rotation and a slight scale up
            heroImgObj.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.05)`;
            heroImgObj.style.transition = 'transform 0.1s ease-out';
        };
        
        const resetTilt = () => {
            // Reset rotation and scale on mouse leave / touch end
            heroImgObj.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
            heroImgObj.style.transition = 'transform 0.5s ease-out';
        };

        // Attach events
        heroImgContainer.addEventListener('mousemove', handleTilt);
        heroImgContainer.addEventListener('mouseleave', resetTilt);
        heroImgContainer.addEventListener('touchmove', handleTilt, { passive: true });
        heroImgContainer.addEventListener('touchend', resetTilt);
    }
});
