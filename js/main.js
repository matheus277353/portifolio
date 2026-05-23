/* ==========================================================================
   PORTFOLIO WEBSITE - MAIN CONTROLLER
   Author: Matheus Oliveira da Silva
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 01. PRELOADER & TEXT ANIMATION
  // --------------------------------------------------------------------------
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loader-text');
  
  if (loader) {
    // Simulate text typing in loader
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
        startHeroAnimations();
      }, 500);
    }, 1500);
  } else {
    startHeroAnimations();
  }

  // --------------------------------------------------------------------------
  // 02. HERO TYPING ANIMATION
  // --------------------------------------------------------------------------
  function startHeroAnimations() {
    const typedTextSpan = document.getElementById('typed-text');
    if (!typedTextSpan) return;

    const roles = [
      'Estudante de Ciência da Computação',
      'Entusiasta de Algoritmos & Estruturas',
      'C++ & Python Developer',
      'Full-Stack Developer'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // pause at the end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // pause before typing next word
      }

      setTimeout(type, typingSpeed);
    }

    setTimeout(type, 500);
  }

  // --------------------------------------------------------------------------
  // 03. CUSTOM CURSOR
  // --------------------------------------------------------------------------
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing) {
    document.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
      
      // Slight delay for the ring to create a premium lag effect
      setTimeout(() => {
        cursorRing.style.left = e.clientX + 'px';
        cursorRing.style.top = e.clientY + 'px';
      }, 50);
    });

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .project-card, .stat-card, .skill-tag');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '60px';
        cursorRing.style.height = '60px';
        cursorRing.style.borderColor = 'var(--neon-cyan)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '40px';
        cursorRing.style.height = '40px';
        cursorRing.style.borderColor = 'var(--neon-purple)';
      });
    });
  }

  // --------------------------------------------------------------------------
  // 04. FLOATING NAVBAR & SCROLL LINKS
  // --------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  });

  // Mobile menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('navbar__toggle--active');
      navLinks.classList.toggle('navbar__links--active');
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('navbar__toggle--active');
        navLinks.classList.remove('navbar__links--active');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 05. SCROLL REVEAL (Intersection Observer)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        // If skill bars, trigger fill animation
        if (entry.target.classList.contains('skills')) {
          animateSkillBars();
        }
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => {
    // Add internal class for fade-up/fade-in
    const animType = el.getAttribute('data-aos');
    el.classList.add(`reveal-${animType}`);
    observer.observe(el);
  });

  // Trigger skill bars animation
  function animateSkillBars() {
    const fills = document.querySelectorAll('.skill-bar__fill');
    fills.forEach(fill => {
      const targetWidth = fill.style.getPropertyValue('--target');
      fill.style.width = targetWidth;
    });
  }

  // Keep observing skills section specifically
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars();
        }
      });
    }, { threshold: 0.2 });
    skillsObserver.observe(skillsSection);
  }

  // --------------------------------------------------------------------------
  // 06. CONTACT FORM
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const submitBtnText = document.getElementById('form-submit-text');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      // Simulate sending animation
      submitBtnText.textContent = 'Enviando...';
      
      setTimeout(() => {
        submitBtnText.textContent = 'Enviar Mensagem';
        successMsg.removeAttribute('hidden');
        contactForm.reset();
        
        setTimeout(() => {
          successMsg.setAttribute('hidden', 'true');
        }, 5000);
      }, 1500);
    });
  }
});

// Custom simple styles for Reveal animation if AOS library isn't imported
const style = document.createElement('style');
style.textContent = `
  [data-aos] {
    opacity: 0;
    transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.8s ease;
  }
  .reveal-fade-up {
    transform: translateY(40px);
  }
  .reveal-fade-down {
    transform: translateY(-40px);
  }
  .reveal-fade-left {
    transform: translateX(40px);
  }
  .reveal-fade-right {
    transform: translateX(-40px);
  }
  .aos-animate {
    opacity: 1;
    transform: translate(0) !important;
  }
`;
document.head.appendChild(style);
