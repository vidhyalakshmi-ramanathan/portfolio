// 1. Notched Hero Cutouts, Sticky Scroll Navbar, Scrollspy & Radial Menu
const stickyNavbar = document.getElementById('stickyNavbar');
const navLinks = document.querySelectorAll('.nav-link');
const radialInstances = [
  document.getElementById('heroRadial'),
  document.getElementById('stickyRadial')
].filter(Boolean);

function closeAllRadialMenus() {
  radialInstances.forEach(function (radialEl) {
    radialEl.classList.remove('is-open');
    const trigger = radialEl.querySelector('.radial-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
}

function updateActiveSection(activeSec) {
  navLinks.forEach(function (link) {
    link.classList.toggle('is-active', link.getAttribute('data-section') === activeSec);
  });

  radialInstances.forEach(function (radialEl) {
    const items = Array.from(radialEl.querySelectorAll('.fan-item'));
    const visible = items.filter(function (item) {
      const isCurrent = item.getAttribute('data-section') === activeSec;
      item.classList.toggle('is-current', isCurrent);
      return !isCurrent;
    });

    const startAngle = 8;
    const endAngle = 84;
    const step = visible.length > 1 ? (endAngle - startAngle) / (visible.length - 1) : 0;

    visible.forEach(function (item, idx) {
      item.style.setProperty('--angle', (startAngle + idx * step) + 'deg');
      item.style.setProperty('--radius', '136px');
      item.style.setProperty('--delay', (idx * 40) + 'ms');
    });
  });
}

updateActiveSection('home');

radialInstances.forEach(function (radialEl) {
  const trigger = radialEl.querySelector('.radial-trigger');
  if (!trigger) return;

  trigger.addEventListener('click', function (e) {
    e.stopPropagation();
    const willOpen = !radialEl.classList.contains('is-open');
    closeAllRadialMenus();
    if (willOpen) {
      radialEl.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', function (e) {
  const clickedInside = radialInstances.some(function (r) { return r.contains(e.target); });
  if (!clickedInside) closeAllRadialMenus();
});

document.querySelectorAll('.nav-link, .fan-item').forEach(function (link) {
  link.addEventListener('click', function () {
    const targetSec = link.getAttribute('data-section');
    if (targetSec) updateActiveSection(targetSec);
    closeAllRadialMenus();

    setTimeout(function () {
      if (targetSec !== 'home' && typeof activeTabKey !== 'undefined' && activeTabKey !== 'who') {
        selectCodeTab('who', false);
      }
      if (targetSec !== 'experience' && typeof window.resetExperienceSection === 'function') {
        window.resetExperienceSection();
      }
    }, 500);
  });
});

const heroWrapper = document.getElementById('home');
const heroGrid = heroWrapper ? heroWrapper.querySelector('.hero-grid') : null;
const heroParticleCanvas = document.getElementById('particle-canvas');

let lastScrollY = window.scrollY;
let isNavClickScrolling = false;

// Pause auto-hide briefly when user clicks a navbar link so it doesn't flicker mid-jump
document.querySelectorAll('.nav-link, .fan-item').forEach(function (link) {
  link.addEventListener('click', function () {
    isNavClickScrolling = true;
    setTimeout(function () {
      isNavClickScrolling = false;
      lastScrollY = window.scrollY;
    }, 700);
  });
});

function handleNavbarScroll() {
  const currentScrollY = window.scrollY;
  const scrollDelta = currentScrollY - lastScrollY;
  const heroHeight = heroWrapper ? heroWrapper.offsetHeight : 600;
  const pastHeroZone = currentScrollY > Math.max(120, heroHeight - 160);

  if (stickyNavbar) {
    if (!pastHeroZone) {
      // At the top hero section: keep sticky navbar hidden so the notched cutout shines
      stickyNavbar.classList.remove('is-visible');
      stickyNavbar.setAttribute('aria-hidden', 'true');
      closeAllRadialMenus();
    } else if (!isNavClickScrolling) {
      if (scrollDelta < -6) {
        // Scrolling UP past hero -> reveal sticky navbar
        stickyNavbar.classList.add('is-visible');
        stickyNavbar.setAttribute('aria-hidden', 'false');
      } else if (scrollDelta > 8) {
        // Scrolling DOWN -> hide sticky navbar & close mobile radial menu
        stickyNavbar.classList.remove('is-visible');
        stickyNavbar.setAttribute('aria-hidden', 'true');
        closeAllRadialMenus();
      }
    }
  }

  // Reset Experience section when scrolling back up near top of hero
  if (currentScrollY < heroHeight * 0.35 && typeof window.resetExperienceSection === 'function') {
    window.resetExperienceSection();
  }

  lastScrollY = currentScrollY;
}


window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// Subtle Hero Scroll Parallax
let parallaxTicking = false;
window.addEventListener(
  'scroll',
  function () {
    if (!heroWrapper || !heroGrid || parallaxTicking) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    parallaxTicking = true;
    window.requestAnimationFrame(function () {
      const rect = heroWrapper.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const scrolled = Math.max(0, -rect.top);
        const progress = Math.min(scrolled / (heroWrapper.offsetHeight || 1), 1);

        heroGrid.style.transform = `translate3d(0, ${scrolled * 0.1}px, 0)`;
        heroGrid.style.opacity = String(1 - progress * 0.5);

        if (heroParticleCanvas) {
          heroParticleCanvas.style.transform = `translate3d(0, ${scrolled * 0.05}px, 0)`;
        }
      }
      parallaxTicking = false;
    });
  },
  { passive: true }
);

// Navbar Scrollspy
const sectionIds = ['home', 'experience', 'projects', 'skills', 'about', 'contact'];
const observedSections = sectionIds
  .map(function (id) { return document.getElementById(id); })
  .filter(Boolean);

if ('IntersectionObserver' in window && observedSections.length > 0) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          updateActiveSection(entry.target.id);
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );
  observedSections.forEach(function (sec) { observer.observe(sec); });
}

// Viewport-Exit Reset for Hero & Experience Tabs
if ('IntersectionObserver' in window) {
  const sectionResetObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          if (entry.target.id === 'home' && typeof activeTabKey !== 'undefined' && activeTabKey !== 'who') {
            selectCodeTab('who', false);
          }
          if (entry.target.id === 'experience' && typeof window.resetExperienceSection === 'function') {
            window.resetExperienceSection();
          }
        }
      });
    },
    { threshold: 0 }
  );

  ['home', 'experience'].forEach(function (id) {
    const sec = document.getElementById(id);
    if (sec) sectionResetObserver.observe(sec);
  });
}

// 2. Kinetic Typography + Subtle Auto-Ripple Cue
function initKineticHeading(el, defaultMode) {
  const mode = el.getAttribute('data-physics') || defaultMode || 'magnetic';
  const rawText = el.getAttribute('data-text') || el.textContent.trim();
  el.setAttribute('aria-label', rawText);
  el.innerHTML = '';

  const chars = rawText.split('').map(function (letter, idx) {
    const span = document.createElement('span');
    span.className = 'char';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = letter === ' ' ? '\u00A0' : letter;
    span.dataset.index = idx;
    el.appendChild(span);
    return span;
  });

  function resetChars() {
    chars.forEach(function (c) {
      c.classList.remove('is-hovered', 'jelly-pop');
      c.style.transform = '';
      c.style.animationDelay = '';
    });
  }

  function applyPhysics(hoverIdx) {
    chars.forEach(function (c, i) {
      const dist = Math.abs(i - hoverIdx);
      const dir = i < hoverIdx ? 1 : -1;
      c.classList.toggle('is-hovered', dist === 0);

      if (mode === 'bounce') {
        if (dist === 0) c.style.transform = 'translateY(-15px)';
        else if (dist === 1) c.style.transform = 'translateY(-7px)';
        else if (dist === 2) c.style.transform = 'translateY(-2px)';
        else c.style.transform = '';
      } else if (mode === 'scale') {
        if (dist === 0) c.style.transform = 'scaleY(1.56)';
        else if (dist === 1) c.style.transform = 'scaleY(1.18)';
        else if (dist === 2) c.style.transform = 'scaleY(1.06)';
        else c.style.transform = '';
      } else if (mode === 'tilt') {
        if (dist === 0) c.style.transform = 'skewX(-16deg) translateY(-4px)';
        else if (dist === 1) c.style.transform = 'skewX(-9deg) translateY(-2px)';
        else if (dist === 2) c.style.transform = 'skewX(-4deg)';
        else c.style.transform = '';
      } else if (mode === 'magnetic') {
        if (dist === 0) {
          c.style.transform = 'scale(1.12) translateY(-3px)';
        } else if (dist <= 3) {
          const pull = (4 - dist) * 2.2 * dir;
          c.style.transform = 'translateX(' + pull + 'px)';
        } else {
          c.style.transform = '';
        }
      } else if (mode === 'jelly') {
        if (dist <= 2) {
          c.classList.remove('jelly-pop');
          void c.offsetWidth;
          c.style.animationDelay = dist * 45 + 'ms';
          c.classList.add('jelly-pop');
        }
      }
    });
  }

  function playIntroRipple() {
    chars.forEach(function (c, i) {
      setTimeout(function () {
        c.classList.add('is-hovered');
        c.style.transform = 'translateY(-7px)';
        setTimeout(function () {
          c.classList.remove('is-hovered');
          c.style.transform = '';
        }, 240);
      }, i * 38);
    });
  }

  chars.forEach(function (span, idx) {
    span.addEventListener('mouseenter', function () {
      applyPhysics(idx);
    });
  });

  el.addEventListener('mouseleave', resetChars);

  return { el: el, playIntroRipple: playIntroRipple };
}

const kineticHeadings = Array.from(document.querySelectorAll('.kinetic-title')).map(function (heading) {
  return initKineticHeading(heading, 'magnetic');
});

if ('IntersectionObserver' in window) {
  const titleObserver = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const item = kineticHeadings.find(function (k) { return k.el === entry.target; });
          if (item) {
            setTimeout(item.playIntroRipple, 350);
          }
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  kineticHeadings.forEach(function (item) { titleObserver.observe(item.el); });
}

// 3. Type -> Backspace -> Retype Role Animation
const typewriterEl = document.getElementById('typewriterText');
const roles = [
  'Software Engineer',
  'Golang Developer',
  'Full-Stack Developer',
  'Frontend Developer'
];

let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;

function runTypewriter() {
  if (!typewriterEl) return;

  const currentWord = roles[roleIdx];

  if (!isDeleting) {
    charIdx++;
    typewriterEl.textContent = currentWord.slice(0, charIdx);

    if (charIdx === currentWord.length) {
      isDeleting = true;
      setTimeout(runTypewriter, 1600);
      return;
    }
    setTimeout(runTypewriter, 75);
  } else {
    charIdx--;
    typewriterEl.textContent = currentWord.slice(0, charIdx);

    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(runTypewriter, 120);
      return;
    }
    setTimeout(runTypewriter, 42);
  }
}

runTypewriter();

// 4. Interactive Go Code Profile Card (who.go / now.go / offclock.go)
const goCodeDisplay = document.getElementById('goCodeDisplay');
const outputText = document.getElementById('outputText');
const statusBadge = document.getElementById('statusBadge');
const codeTabs = document.querySelectorAll('.code-tab');
const runCodeBtn = document.getElementById('runCodeBtn');

const profileSnippets = {
  who: {
    code:
      '<span class="tok-kw">type</span> <span class="tok-type">Engineer</span> <span class="tok-kw">struct</span> {\n' +
      '    Name       <span class="tok-type">string</span> <span class="tok-cmt">// Vidhyalakshmi</span>\n' +
      '    Role       <span class="tok-type">string</span> <span class="tok-cmt">// Software Engineer</span>\n' +
      '    LookingFor <span class="tok-type">string</span> <span class="tok-cmt">// Backend roles</span>\n' +
      '}',
    output: "Hey, I'm Vidhya. Software engineer, aspiring backend dev, and a work in progress."
  },
  now: {
    code:
      '<span class="tok-kw">var</span> Current = []<span class="tok-type">string</span>{\n' +
      '    <span class="tok-str">"Learning DSA (It\'s complicated 😅)"</span>,\n' +
      '    <span class="tok-str">"Getting into backend development — New territory"</span>,\n' +
      '    <span class="tok-str">"Making friends with Go — Getting acquainted"</span>,\n' +
      '}',
    output: 'Currently learning. Occasionally debugging my life, too.'
  },
  offclock: {
    code:
      '<span class="tok-kw">type</span> <span class="tok-type">OutsideWork</span> <span class="tok-kw">struct</span> {\n' +
      '    Art     <span class="tok-type">string</span> <span class="tok-cmt">// Sketching when brain has too many tabs open</span>\n' +
      '    Company <span class="tok-type">string</span> <span class="tok-cmt">// Coffee, music, cinema</span>\n' +
      '    Reading <span class="tok-type">string</span> <span class="tok-cmt">// Just getting started</span>\n' +
      '}\n\n' +
      '<span class="tok-kw">var</span> Languages = <span class="tok-kw">map</span>[<span class="tok-type">string</span>]<span class="tok-type">string</span>{\n' +
      '    <span class="tok-str">"English"</span>:   <span class="tok-str">"Comfortable"</span>,\n' +
      '    <span class="tok-str">"Hindi"</span>:     <span class="tok-str">"A little"</span>,\n' +
      '    <span class="tok-str">"French"</span>:    <span class="tok-str">"Bonjour is doing most of the work"</span>,\n' +
      '    <span class="tok-str">"Spanish"</span>:   <span class="tok-str">"Coming next 😅"</span>,\n' +
      '    <span class="tok-str">"Malayalam"</span>: <span class="tok-str">"Coming next 😅"</span>,\n' +
      '}',
    output: 'More sketchbooks, fewer tabs — and one language at a time. Or maybe five.'
  }
};

let activeTabKey = 'who';

function selectCodeTab(key, animate = true) {
  const item = profileSnippets[key];
  if (!item || !goCodeDisplay) return;

  const prevHeight = goCodeDisplay.offsetHeight;
  activeTabKey = key;
  goCodeDisplay.innerHTML = item.code;

  if (animate) {
    goCodeDisplay.style.height = 'auto';
    const nextHeight = goCodeDisplay.offsetHeight;
    goCodeDisplay.style.height = prevHeight + 'px';
    goCodeDisplay.offsetHeight;
    goCodeDisplay.style.height = nextHeight + 'px';
  } else {
    goCodeDisplay.style.height = 'auto';
  }

  codeTabs.forEach(function (tab) {
    const isMatch = tab.getAttribute('data-tab') === key;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });

  if (statusBadge) statusBadge.textContent = 'ready';
  if (outputText) outputText.textContent = 'go run ' + key + '.go';
}

function executeActiveTab() {
  const item = profileSnippets[activeTabKey];
  if (!item || !outputText) return;

  if (statusBadge) statusBadge.textContent = 'running...';
  outputText.textContent = 'compiling ' + activeTabKey + '.go...';

  setTimeout(function () {
    if (statusBadge) statusBadge.textContent = 'exit 0';
    outputText.textContent = item.output;
  }, 240);
}

if (goCodeDisplay) {
  goCodeDisplay.addEventListener('transitionend', function (e) {
    if (e.propertyName === 'height') {
      goCodeDisplay.style.height = 'auto';
    }
  });

  selectCodeTab('who', false);

  codeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      selectCodeTab(tab.getAttribute('data-tab'), true);
    });
  });

  if (runCodeBtn) {
    runCodeBtn.addEventListener('click', executeActiveTab);
  }
}

// 5. Smooth, Unhurried Text Reveal on Scroll
const revealItems = document.querySelectorAll('.reveal-text');
if ('IntersectionObserver' in window && revealItems.length > 0) {
  const revealObserver = new IntersectionObserver(
    function (entries, obs) {
      let batchIndex = 0;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay = batchIndex * 150;
          batchIndex++;
          setTimeout(function () {
            entry.target.classList.add('is-revealed');
          }, delay);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
  );
  revealItems.forEach(function (el) { revealObserver.observe(el); });
} else {
  revealItems.forEach(function (el) { el.classList.add('is-revealed'); });
}
