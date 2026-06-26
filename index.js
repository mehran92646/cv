document.addEventListener('DOMContentLoaded', () => {
  // --- MOBILE NAV TOGGLE ---
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // --- NAVBAR SCROLL STATE ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- SCROLL ANIMATION OBSERVER ---
  const revealElements = document.querySelectorAll('.animate-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        revealObserver.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // --- SKILLS PROGRESS FILL ON INTERSECTION ---
  const skillFills = document.querySelectorAll('.skill-progress-fill');
  const skillsGrid = document.querySelector('.skills-grid');

  if (skillsGrid) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillFills.forEach(fill => {
            const val = fill.getAttribute('data-val');
            fill.style.width = `${val}%`;
          });
          skillsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsGrid);
  }

  // --- LANGUAGES PROGRESS CIRCLES ON INTERSECTION ---
  const langFills = document.querySelectorAll('.lang-circle-fill');
  const languagesRow = document.querySelector('.languages-row');

  if (languagesRow) {
    const langObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          langFills.forEach(fill => {
            const pct = parseInt(fill.getAttribute('data-pct'));
            const radius = 40; // Matching the SVG circle radius 'r'
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (pct / 100) * circumference;
            fill.style.strokeDashoffset = offset;
          });
          langObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    langObserver.observe(languagesRow);
  }

  // --- INTERACTIVE ACTIVE NAVBAR LINKS ---
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let currentSection = '';
    const scrollPos = window.scrollY + 120; // offset navigation height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // --- SKILLS FILTER TABS INTERACTION ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
          // Force a slight delay to allow observer transitions to play nice
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // --- CONTACT FORM SUBMISSION INTERACTION ---
  const contactForm = document.getElementById('portfolioContactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show visual spinner or loading
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending message...';

      // Mocking submission (simulate API response in 1.8 seconds)
      setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Simulate success state
        formStatus.className = 'form-status success';
        formStatus.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully. Muhammad Mehran will get back to you shortly.';
        
        // Reset form inputs
        contactForm.reset();

        // Clear notification after 6 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 6000);
      }, 1800);
    });
  }
});
