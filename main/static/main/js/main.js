// =============================================
// RITCHE MAE CUIZON — Portfolio JS v2
// =============================================

document.addEventListener('DOMContentLoaded', () => {

    // ── PAGE LOADER ──
    const loader = document.getElementById('pageLoader');
    window.addEventListener('load', () => {
        setTimeout(() => loader.classList.add('hidden'), 1000);
    });
    setTimeout(() => loader.classList.add('hidden'), 2500);

    // ── CURSOR GLOW ──
    const glow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top  = e.clientY + 'px';
    });

    // ── PARTICLES ──
    const pContainer = document.getElementById('particles');
    const pColors  = ['#f48fb1','#e91e8c','#c2185b','#f8bbd0','#fce4ec','#f06292'];
    const pSymbols = ['✿','♡','✦','❋','⋆','✽','◌'];
    for (let i = 0; i < 22; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        if (Math.random() > 0.55) {
            p.textContent = pSymbols[Math.floor(Math.random() * pSymbols.length)];
            p.style.fontSize = (Math.random() * 14 + 9) + 'px';
            p.style.background = 'none';
            p.style.color = pColors[Math.floor(Math.random() * pColors.length)];
            p.style.width = 'auto'; p.style.height = 'auto';
        } else {
            const sz = Math.random() * 9 + 4;
            p.style.width = sz + 'px'; p.style.height = sz + 'px';
            p.style.background = pColors[Math.floor(Math.random() * pColors.length)];
        }
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 14 + 9) + 's';
        p.style.animationDelay    = (Math.random() * 12) + 's';
        pContainer.appendChild(p);
    }

    // ── DARK MODE ──
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'light';
    root.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => { themeToggle.style.transform = ''; }, 400);
    });

    // ── NAVBAR SCROLL ──
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        navbar.classList.toggle('scrolled', sy > 50);
        backToTop.classList.toggle('show', sy > 400);
        updateActiveLink();
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ── HAMBURGER / MOBILE MENU ──
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobOverlay = document.getElementById('mobOverlay');
    const mobClose   = document.getElementById('mobClose');

    function openMenu() {
        mobileMenu.classList.add('open');
        mobOverlay.classList.add('show');
        const [s1,,s3] = hamburger.querySelectorAll('span');
        hamburger.querySelectorAll('span')[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        hamburger.querySelectorAll('span')[1].style.opacity  = '0';
        hamburger.querySelectorAll('span')[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    }
    function closeMenu() {
        mobileMenu.classList.remove('open');
        mobOverlay.classList.remove('show');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
    hamburger.addEventListener('click', openMenu);
    mobClose.addEventListener('click', closeMenu);
    mobOverlay.addEventListener('click', closeMenu);
    document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', closeMenu));

    // ── ACTIVE NAV LINK ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    function updateActiveLink() {
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    }

    // ── INTERSECTION OBSERVER (animations) ──
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const delay = parseFloat(entry.target.dataset.delay || 0) * 1000;
            setTimeout(() => {
                entry.target.classList.add('visible');
                entry.target.querySelectorAll('.skill-fill').forEach(f => {
                    f.style.width = f.dataset.width + '%';
                });
            }, delay);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

    // Also trigger skill bars when skills section appears
    new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            setTimeout(() => {
                entry.target.querySelectorAll('.skill-fill').forEach(f => {
                    f.style.width = f.dataset.width + '%';
                });
            }, 400);
        });
    }, { threshold: 0.2 }).observe(document.querySelector('.skills') || document.body);

    // ── COUNTER ANIMATION ──
    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 1600;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = Math.floor(current);
            if (current >= target) clearInterval(timer);
        }, 16);
    }
    new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
        });
    }, { threshold: 0.5 }).observe(document.querySelector('.hero-stats') || document.body);

    // ── TYPING ANIMATION ──
    const typedEl = document.getElementById('typedText');
    if (typedEl) {
        const words = ['Python coding 🐍', 'Django projects 🌐', 'problem solving 💡', 'building cool stuff ✨', 'learning new things 📚'];
        let wi = 0, ci = 0, deleting = false;
        function type() {
            const word = words[wi];
            if (!deleting) {
                typedEl.textContent = word.substring(0, ci + 1);
                ci++;
                if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
            } else {
                typedEl.textContent = word.substring(0, ci - 1);
                ci--;
                if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
            }
            setTimeout(type, deleting ? 55 : 90);
        }
        setTimeout(type, 1500);
    }

    // ── SMOOTH SCROLL ──
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const t = document.querySelector(a.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ── FORM ──
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', () => {
            const btn = document.getElementById('submitBtn');
            if (btn) {
                btn.querySelector('.btn-text').style.display = 'none';
                btn.querySelector('.btn-loading').style.display = 'inline';
                btn.disabled = true; btn.style.opacity = '0.8';
            }
        });
    }

    // ── AUTO-HIDE ALERTS ──
    document.querySelectorAll('.alert').forEach(a => {
        setTimeout(() => {
            a.style.opacity = '0'; a.style.transform = 'translateY(-8px)';
            a.style.transition = 'all 0.4s';
            setTimeout(() => a.remove(), 400);
        }, 4500);
    });

    // Initial call
    updateActiveLink();
});
