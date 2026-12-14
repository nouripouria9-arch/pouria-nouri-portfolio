(() => {
  const root = document.documentElement;
  const langBtn = document.getElementById('lang');
  const themeBtn = document.getElementById('theme');
  const menuBtn = document.getElementById('menu');
  const nav = document.getElementById('nav');
  const toast = document.getElementById('toast');
  let toastTimer;

  const readPreference = (key, fallback) => {
    try { return localStorage.getItem(key) || fallback; }
    catch (_) { return fallback; }
  };
  const savePreference = (key, value) => {
    try { localStorage.setItem(key, value); }
    catch (_) { /* Storage may be disabled; the current session still works. */ }
  };

  let lang = readPreference('pn-language', 'fa') === 'en' ? 'en' : 'fa';
  let theme = readPreference('pn-theme', 'dark') === 'light' ? 'light' : 'dark';

  const notify = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  };

  function setLanguage(next) {
    lang = next === 'en' ? 'en' : 'fa';
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-fa][data-en]').forEach((element) => {
      element.innerHTML = element.dataset[lang];
    });
    langBtn.textContent = lang === 'fa' ? 'EN' : 'FA';
    langBtn.setAttribute('aria-label', lang === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی');
    menuBtn.setAttribute('aria-label', lang === 'fa' ? 'باز کردن منو' : 'Open navigation menu');
    document.title = lang === 'fa'
      ? 'پوریا نوری | دانشجوی مهندسی کامپیوتر'
      : 'Pouria Nouri | Computer Engineering Student';
    savePreference('pn-language', lang);
  }

  function setTheme(next) {
    theme = next === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    themeBtn.textContent = theme === 'dark' ? '☼' : '☾';
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'تغییر به پوسته تاریک');
    savePreference('pn-theme', theme);
  }

  langBtn.addEventListener('click', () => setLanguage(lang === 'fa' ? 'en' : 'fa'));
  themeBtn.addEventListener('click', () => setTheme(theme === 'dark' ? 'light' : 'dark'));

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...nav.querySelectorAll('a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.hash === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => { section.classList.add('reveal'); observer.observe(section); });
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  function updateScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    document.getElementById('progress').style.width = percent + '%';
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 420);
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  } else {
    sections.forEach((section) => section.classList.add('visible'));
  }

  // Copy email addresses with a secure-clipboard path and a browser fallback.
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      try {
        if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard API unavailable');
        await navigator.clipboard.writeText(value);
        notify(lang === 'fa' ? 'نشانی ایمیل کپی شد' : 'Email address copied');
      } catch (_) {
        const field = document.createElement('textarea');
        field.value = value;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        notify(copied
          ? (lang === 'fa' ? 'نشانی ایمیل کپی شد' : 'Email address copied')
          : (lang === 'fa' ? 'کپی خودکار ممکن نبود؛ ایمیل را انتخاب کنید' : 'Copy unavailable; please select the address'));
      }
    });
  });

  // Harmless Easter egg: type POURIA anywhere outside an editable field.
  let typed = '';
  window.addEventListener('keydown', (event) => {
    if (event.target.matches('input, textarea, [contenteditable="true"]')) return;
    typed = (typed + event.key.toUpperCase()).slice(-6);
    if (typed === 'POURIA') {
      notify(lang === 'fa' ? 'همیشه در حال یادگیری ✦' : 'Always learning ✦');
      if (document.body.animate) {
        document.body.animate(
          [{ filter: 'brightness(1)' }, { filter: 'brightness(1.2)' }, { filter: 'brightness(1)' }],
          { duration: 700 }
        );
      }
      typed = '';
    }
  });


  // Load the optimized profile portrait. The original JPEG remains the fallback.
  const profilePhoto = document.getElementById('profile-photo');
  const portraitLink = document.getElementById('portrait-link');
  if (profilePhoto && portraitLink) {
    const photoParts = [
      'assets/images/profile-photo-1.b64',
      'assets/images/profile-photo-2.b64',
      'assets/images/profile-photo-3.b64',
      'assets/images/profile-photo-4.b64'
    ];
    Promise.all(photoParts.map(async (path) => {
      const response = await fetch(path);
      if (!response.ok) throw new Error('Portrait asset could not be loaded');
      return (await response.text()).trim();
    })).then((parts) => {
      const binary = atob(parts.join(''));
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }
      const imageUrl = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }));
      profilePhoto.src = imageUrl;
      portraitLink.href = imageUrl;
    }).catch(() => {
      // Keep the original JPEG visible if the optimized portrait cannot be loaded.
    });
  }

  setLanguage(lang);
  setTheme(theme);
})();