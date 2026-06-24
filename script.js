/* =====================================================
   HIREME – Landing Page Scripts
   ===================================================== */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', onScroll, { passive: true });

// ---- Mobile menu toggle ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Scroll-reveal animations ----
const revealElements = document.querySelectorAll(
  '.problem-card, .feature-card, .step, .user-card, .testimonial-card, ' +
  '.section-title, .section-sub, .section-label, .dashboard-mockup'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * (Array.from(entry.target.parentElement?.children || []).indexOf(entry.target)));
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));

// ---- Animated counter for hero stats ----
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat strong');
      const targets = [50000, 98, 120];
      const suffixes = ['K+', '%', '+'];
      stats.forEach((stat, i) => {
        const num = targets[i];
        if (i === 0) {
          // Special case for 50K+
          let startVal = 0;
          const dur = 1600;
          const startTime = performance.now();
          const tick = (now) => {
            const p = Math.min((now - startTime) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            const val = Math.floor(ease * 50);
            stat.textContent = val + 'K+';
            if (p < 1) requestAnimationFrame(tick);
            else stat.textContent = '50K+';
          };
          requestAnimationFrame(tick);
        } else {
          let startVal = 0;
          const dur = 1600;
          const startTime = performance.now();
          const suffix = suffixes[i];
          const tick = (now) => {
            const p = Math.min((now - startTime) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            const val = Math.floor(ease * num);
            stat.textContent = val + suffix;
            if (p < 1) requestAnimationFrame(tick);
            else stat.textContent = num + suffix;
          };
          requestAnimationFrame(tick);
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ---- Progress bar animations on dashboard scroll ----
const fbObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.fb-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.transition = 'width 1s cubic-bezier(0.4,0,0.2,1)';
          bar.style.width = width;
        }, 200);
      });
      entry.target.querySelectorAll('.chart-bar').forEach((bar, i) => {
        const height = bar.style.height;
        bar.style.height = '0%';
        setTimeout(() => {
          bar.style.transition = `height 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 80}ms`;
          bar.style.height = height;
        }, 200);
      });
      fbObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const dashboardMockup = document.querySelector('.dashboard-mockup');
if (dashboardMockup) fbObserver.observe(dashboardMockup);

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
);

sections.forEach(section => activeObserver.observe(section));

// Add active nav style
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--cyan) !important; }`;
document.head.appendChild(style);

/* =====================================================
   AUTH MODAL
   ===================================================== */

const authOverlay = document.getElementById('authOverlay');
const authClose   = document.getElementById('authClose');
const authTabs    = document.querySelectorAll('.auth-tab');
const authTitle   = document.getElementById('authTitle');
const authSub     = authOverlay.querySelector('.auth-sub');
const authForm    = document.getElementById('authForm');
const nameGroup   = document.getElementById('nameGroup');
const submitText  = authOverlay.querySelector('.submit-text');
const submitLoader = authOverlay.querySelector('.submit-loader');
const forgotLink  = document.getElementById('forgotLink');
const togglePw    = document.getElementById('togglePw');
const pwInput     = document.getElementById('authPassword');

let currentTab = 'signin';

// ---- Open modal ----
function openModal(mode = 'signin') {
  authOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchTab(mode);
  // Focus first visible input after animation
  setTimeout(() => {
    const first = authForm.querySelector('input:not([style*="none"])') ||
                  authOverlay.querySelector('#authEmail');
    first && first.focus();
  }, 350);
}

// ---- Close modal ----
function closeModal() {
  authOverlay.classList.remove('open');
  document.body.style.overflow = '';
  clearErrors();
  // Hide success if visible
  const suc = authOverlay.querySelector('.auth-success');
  if (suc) { suc.classList.remove('show'); authForm.style.display = ''; }
}

// ---- Tab switching ----
function switchTab(tab) {
  currentTab = tab;
  authTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));

  if (tab === 'signup') {
    authTitle.textContent = 'Create Account';
    authSub.textContent   = 'Start your interview journey today — it\'s free';
    nameGroup.style.display = '';
    submitText.textContent  = 'Create Account';
    forgotLink.style.visibility = 'hidden';
    pwInput.setAttribute('autocomplete', 'new-password');
  } else {
    authTitle.textContent = 'Welcome Back';
    authSub.textContent   = 'Sign in to continue your interview journey';
    nameGroup.style.display = 'none';
    submitText.textContent  = 'Sign In';
    forgotLink.style.visibility = 'visible';
    pwInput.setAttribute('autocomplete', 'current-password');
  }
  clearErrors();
}

// ---- Bind trigger buttons ----
document.querySelectorAll('[data-auth]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(btn.dataset.auth || 'signin');
  });
});

// ---- Tab click ----
authTabs.forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

// ---- Close actions ----
authClose.addEventListener('click', closeModal);

authOverlay.addEventListener('click', (e) => {
  if (e.target === authOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && authOverlay.classList.contains('open')) closeModal();
});

// ---- Toggle password visibility ----
togglePw.addEventListener('click', () => {
  const isText = pwInput.type === 'text';
  pwInput.type = isText ? 'password' : 'text';
  togglePw.innerHTML = isText
    ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
    : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
});

// ---- Validation helpers ----
function showError(input, msg) {
  clearFieldError(input);
  input.classList.add('error');
  const err = document.createElement('span');
  err.className = 'field-error';
  err.style.cssText = 'font-size:0.75rem;color:#f87171;margin-top:0.2rem;display:block';
  err.textContent = msg;
  input.closest('.form-group').appendChild(err);
}
function clearFieldError(input) {
  input.classList.remove('error');
  const existing = input.closest('.form-group')?.querySelector('.field-error');
  if (existing) existing.remove();
}
function clearErrors() {
  authForm.querySelectorAll('input').forEach(i => clearFieldError(i));
}

// ---- Form submit ----
authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const email    = document.getElementById('authEmail');
  const password = document.getElementById('authPassword');
  const name     = document.getElementById('authName');
  let valid = true;

  if (currentTab === 'signup' && !name.value.trim()) {
    showError(name, 'Please enter your full name'); valid = false;
  }
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showError(email, 'Please enter a valid email address'); valid = false;
  }
  if (password.value.length < 6) {
    showError(password, 'Password must be at least 6 characters'); valid = false;
  }
  if (!valid) return;

  // Simulate loading
  submitText.style.display   = 'none';
  submitLoader.style.display = 'flex';
  authForm.querySelectorAll('input, button').forEach(el => el.disabled = true);

  setTimeout(() => {
    submitText.style.display   = '';
    submitLoader.style.display = 'none';
    authForm.querySelectorAll('input, button').forEach(el => el.disabled = false);

    // Show success
    authForm.style.display = 'none';
    const suc = authOverlay.querySelector('.auth-success');
    if (suc) suc.classList.add('show');

    // Auto-close after 2.2s
    setTimeout(closeModal, 2200);
  }, 1500);
});

// ---- Social button click (demo) ----
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const provider = btn.className.split(' ').find(c => c !== 'social-btn');
    btn.style.opacity = '0.6';
    btn.style.pointerEvents = 'none';
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 0.8s linear infinite"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Connecting…`;

    setTimeout(() => {
      btn.style.opacity = '';
      btn.style.pointerEvents = '';
      // Reset button label
      const labels = {
        google:    'Continue with Google',
        github:    'Continue with GitHub',
        linkedin:  'Continue with LinkedIn',
        microsoft: 'Continue with Microsoft'
      };
      // Restore button (in a real app you'd redirect to OAuth)
      closeModal();
    }, 1400);
  });
});
