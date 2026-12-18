(function () {
      'use strict';

      /* Toast helper */
      const toast = document.getElementById('toast');
      let toastTimer;
      function notify(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
      }

      /* Theme toggle */
      const html = document.documentElement;
      const sun = document.getElementById('iconSun');
      const moon = document.getElementById('iconMoon');
      function applyTheme(t) {
        html.setAttribute('data-theme', t);
        localStorage.setItem('dev-portfolio-theme', t);
        sun.style.display = t === 'light' ? 'none' : 'block';
        moon.style.display = t === 'light' ? 'block' : 'none';
      }
      applyTheme(localStorage.getItem('dev-portfolio-theme') || 'dark');
      document.getElementById('themeBtn').addEventListener('click', () => {
        applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      });

      /* Mobile drawer */
      const menuBtn = document.getElementById('menuBtn');
      const drawer = document.getElementById('mobileDrawer');
      menuBtn.addEventListener('click', () => drawer.classList.toggle('open'));
      drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => drawer.classList.remove('open')));

      /* Active nav highlight on scroll */
      const navLinks = document.querySelectorAll('.nav-links a');
      const sections = document.querySelectorAll('section[id]');
      window.addEventListener('scroll', () => {
        const y = window.scrollY + 140;
        sections.forEach((sec) => {
          if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
            navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id));
          }
        });
      }, { passive: true });

      /* Typing roles */
      const typingEl = document.getElementById('typingText');
      const roles = [
        'C, C++ & Java Foundations',
        'Frontend Engineer (HTML, CSS, Bootstrap, JS & React)',
        'Problem Solver & CS Student'
      ];
      let r = 0, c = 0, del = false;
      function tick() {
        const cur = roles[r];
        typingEl.textContent = del ? cur.slice(0, --c) : cur.slice(0, ++c);
        if (!del && c === cur.length) { del = true; return setTimeout(tick, 1400); }
        if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
        setTimeout(tick, del ? 40 : 70);
      }
      tick();

      /* Animated counters & progress bars on intersection */
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll('[data-count]').forEach((el) => {
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = Math.max(1, Math.ceil(target / 26));
            const timer = setInterval(() => {
              cur += step;
              if (cur >= target) { el.textContent = target + suffix; clearInterval(timer); }
              else { el.textContent = cur + suffix; }
            }, 35);
          });
          entry.target.querySelectorAll('.progress-fill').forEach((bar) => {
            bar.style.width = bar.dataset.width;
          });
          io.unobserve(entry.target);
        });
      }, { threshold: 0.2 });
      document.querySelectorAll('#about, #courses').forEach((el) => io.observe(el));

      /* Filters */
      function setupFilter(barId, cardSel) {
        const bar = document.getElementById(barId);
        const btns = bar.querySelectorAll('.filter-btn');
        const cards = document.querySelectorAll(cardSel);
        btns.forEach((btn) => {
          btn.addEventListener('click', () => {
            btns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;
            cards.forEach((card) => {
              const cats = (card.dataset.cat || '').split(' ');
              card.classList.toggle('hidden', f !== 'all' && !cats.includes(f));
            });
          });
        });
      }
      setupFilter('courseFilters', '.course-card');
      setupFilter('projectFilters', '.project-card');

      /* Project modal */
      const projectData = {
        clones: {
          cat: 'Web Dev', title: 'Zando & ACLEDA Header Clones',
          desc: 'Responsive navigation interfaces modeled after commercial and banking layouts.',
          tags: ['HTML5', 'CSS3', 'Bootstrap', 'Flexbox'],
          points: ['Multi-column responsive alignment', 'Accessible hover & focus states', 'Mobile drawer readiness']
        },
        jsapps: {
          cat: 'Web Dev', title: 'Calculator, Counter & Student Table',
          desc: 'Vanilla JavaScript utilities featuring dynamic DOM rendering and localStorage.',
          tags: ['JavaScript', 'DOM', 'localStorage'],
          points: ['Keyboard-supported counter & calculator', 'Live table filtering & CRUD rows', 'Persistent browser storage']
        },
        binfile: {
          cat: 'C++', title: 'Binary File Manager',
          desc: 'Console record manager utilizing C++ binary file streams for persistence.',
          tags: ['C++', 'fstream', 'Binary I/O'],
          points: ['Direct binary read/write operations', 'Search, update, and delete workflows', 'Structured menu navigation']
        },
        arraylist: {
          cat: 'C++', title: 'Custom ArrayList<T> Template',
          desc: 'Generic dynamic array implemented without std::vector.',
          tags: ['C++', 'Templates', 'Memory'],
          points: ['Automatic capacity doubling', 'Sorting, searching & element removal', 'Clean RAII-minded structure']
        },
        oop: {
          cat: 'C++', title: 'ATM & MediaPlayer OOP',
          desc: 'Object-oriented simulations showcasing inheritance and polymorphism.',
          tags: ['C++', 'OOP', 'Virtual Functions'],
          points: ['Multiple-inheritance ATM flow', 'Polymorphic media playback classes', 'Encapsulated state & methods']
        },
        java: {
          cat: 'Java', title: 'Array & Matrix Processor',
          desc: 'Java console programs for 1D/2D array processing in NetBeans.',
          tags: ['Java', '2D Arrays', 'NetBeans'],
          points: ['Matrix traversal & arithmetic', 'Input validation with Scanner', 'Modular helper methods']
        }
      };

      const projModal = document.getElementById('projModal');
      document.querySelectorAll('.project-card').forEach((card) => {
        card.addEventListener('click', () => {
          const d = projectData[card.dataset.key];
          if (!d) return;
          document.getElementById('pmCat').textContent = d.cat;
          document.getElementById('pmTitle').textContent = d.title;
          document.getElementById('pmDesc').textContent = d.desc;
          document.getElementById('pmTags').innerHTML = d.tags.map((t) => `<span class="pill">${t}</span>`).join('');
          document.getElementById('pmPoints').innerHTML = d.points.map((p) => `<li>${p}</li>`).join('');
          projModal.classList.add('open');
        });
      });
      document.getElementById('projClose').addEventListener('click', () => projModal.classList.remove('open'));
      projModal.addEventListener('click', (e) => { if (e.target === projModal) projModal.classList.remove('open'); });

      /* Print CV */
      document.getElementById('printCvBtn').addEventListener('click', () => window.print());

      /* Quick Customize + localStorage */
      const PROFILE_KEY = 'dev-portfolio-profile-v1';
      const defaults = {
        name: 'Sreyleak Lam',
        role: 'CS Student & Web Developer',
        email: 'sreyleak.lam@example.com',
        phone: '+855 12 345 678',
        location: 'Phnom Penh, Cambodia',
        github: 'github.com/sreyleaklam',
        university: 'Your University Name',
        grad: 'Expected 2027'
      };

      function getProfile() {
        try { return { ...defaults, ...JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') }; }
        catch { return { ...defaults }; }
      }

      function paintProfile(p) {
        const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
        set('navName', p.name);
        set('heroName', p.name);
        set('footerName', p.name);
        set('codeName', `"${p.name}"`);
        set('codeLoc', `"${p.location}"`);
        set('cvName', p.name);
        set('cvRole', p.role);
        set('cvEmail', p.email);
        set('cvPhone', p.phone);
        set('cvLocation', p.location);
        set('cvGithub', p.github);
        set('cvUniversity', p.university);
        set('cvGradYear', p.grad);
        set('contactEmail', p.email);
        set('contactLocation', p.location);
        set('contactGithub', p.github);
        const mail = document.getElementById('heroEmailLink');
        if (mail) mail.href = `mailto:${p.email}`;
      }

      function fillCustForm(p) {
        document.getElementById('fName').value = p.name;
        document.getElementById('fRole').value = p.role;
        document.getElementById('fEmail').value = p.email;
        document.getElementById('fPhone').value = p.phone;
        document.getElementById('fLoc').value = p.location;
        document.getElementById('fGithub').value = p.github;
        document.getElementById('fUni').value = p.university;
        document.getElementById('fGrad').value = p.grad;
      }

      paintProfile(getProfile());

      const custModal = document.getElementById('custModal');
      const openCust = () => { fillCustForm(getProfile()); custModal.classList.add('open'); };
      document.getElementById('openCustomize').addEventListener('click', openCust);
      document.getElementById('cvCustomizeBtn').addEventListener('click', openCust);
      document.getElementById('custClose').addEventListener('click', () => custModal.classList.remove('open'));
      custModal.addEventListener('click', (e) => { if (e.target === custModal) custModal.classList.remove('open'); });

      document.getElementById('custForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const updated = {
          name: document.getElementById('fName').value.trim() || defaults.name,
          role: document.getElementById('fRole').value.trim() || defaults.role,
          email: document.getElementById('fEmail').value.trim() || defaults.email,
          phone: document.getElementById('fPhone').value.trim() || defaults.phone,
          location: document.getElementById('fLoc').value.trim() || defaults.location,
          github: document.getElementById('fGithub').value.trim() || defaults.github,
          university: document.getElementById('fUni').value.trim() || defaults.university,
          grad: document.getElementById('fGrad').value.trim() || defaults.grad
        };
        localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
        paintProfile(updated);
        custModal.classList.remove('open');
        notify('Profile & CV saved!');
      });

      document.getElementById('resetProfileBtn').addEventListener('click', () => {
        localStorage.removeItem(PROFILE_KEY);
        paintProfile(defaults);
        fillCustForm(defaults);
        notify('Reset to defaults.');
      });

      /* Contact form validation */
      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cName').value.trim();
        const email = document.getElementById('cEmail').value.trim();
        const msg = document.getElementById('cMessage').value.trim();
        let ok = true;

        document.getElementById('errName').textContent = name ? '' : 'Please enter your name.';
        if (!name) ok = false;

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        document.getElementById('errEmail').textContent = emailOk ? '' : 'Please enter a valid email.';
        if (!emailOk) ok = false;

        document.getElementById('errMsg').textContent = msg.length >= 5 ? '' : 'Please write a short message.';
        if (msg.length < 5) ok = false;

        if (!ok) return;
        e.target.reset();
        notify('Message sent! Thank you.');
      });
    })();