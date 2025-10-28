document.addEventListener('DOMContentLoaded', () => {

    /* ======================================================= */
    /* 1. UI CONTROL: THEME & MOBILE MENU TOGGLES (Same as before) */
    /* ======================================================= */

    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar'); // New: Get the navbar element

    // Theme Logic (Set Theme based on preference or dark default)
    function setTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        }
    }
    const savedTheme = localStorage.getItem('theme');
    setTheme(savedTheme || 'dark'); 
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    // Mobile Menu Logic
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const menuIcon = menuToggle.querySelector('i');
        menuIcon.classList.toggle('fa-bars');
        menuIcon.classList.toggle('fa-times');
    });
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => { if (navMenu.classList.contains('open')) menuToggle.click(); });
    });


    /* ======================================================= */
    /* 2. DYNAMIC NAVBAR SHRINK ON SCROLL (New Professional Feature) */
    /* ======================================================= */

    function handleNavbarScroll() {
        // Add the 'scrolled' class when the user scrolls past 50 pixels
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleNavbarScroll);


    /* ======================================================= */
    /* 3. ADVANCED ANIMATION: PARALLAX SCROLL EFFECT (Same) */
    /* ======================================================= */

    const parallaxBg = document.querySelector('.parallax-bg');
    function handleParallax() {
        if (parallaxBg) {
            const scrollPosition = window.scrollY;
            const speedFactor = 0.3;
            parallaxBg.style.transform = `translateY(${scrollPosition * speedFactor}px)`;
        }
    }
    window.addEventListener('scroll', handleParallax);


    /* ======================================================= */
    /* 4. SCROLL-BASED INTERACTIVITY (Scroll Reveal) (Same) */
    /* ======================================================= */

    const scrollRevealElements = document.querySelectorAll('.scroll-reveal, .fade-in, .timeline-item');
    const skillGroups = document.querySelectorAll('.skill-group');

    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    };
    const sectionObserver = new IntersectionObserver(observerCallback, observerOptions);
    scrollRevealElements.forEach(element => sectionObserver.observe(element));

    // Skill Bar Logic (kept for completeness, though using icon grid now)
    const skillObserverOptions = { root: null, rootMargin: '0px', threshold: 0.5 };
    const skillObserverCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target.querySelector('.skill-bar');
                const level = entry.target.dataset.level;
                if (skillBar) {
                    skillBar.style.width = `${level}%`;
                }
                observer.unobserve(entry.target);
            }
        });
    };
    const skillObserver = new IntersectionObserver(skillObserverCallback, skillObserverOptions);
    skillGroups.forEach(group => skillObserver.observe(group));


    /* ======================================================= */
    /* 5. SMOOTH SCROLL (Same) */
    /* ======================================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});