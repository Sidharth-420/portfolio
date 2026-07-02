/**
 * JavaScript Interactions for Sidharth's DevOps Portfolio
 * Author: Sidharth / Antigravity AI
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // Preloader Screen
  // ==========================================================================
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    }, 800); // Small delay to enjoy the animation loading
  });

  // Backup in case load event takes too long
  setTimeout(() => {
    if (preloader.style.visibility !== "hidden") {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    }
  }, 3000);

  // ==========================================================================
  // Theme Manager (Dark / Light Theme Toggle)
  // ==========================================================================
  const themeToggle = document.getElementById("checkbox");
  const currentTheme = localStorage.getItem("theme");

  // Default theme is dark
  if (currentTheme) {
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (currentTheme === "light") {
      themeToggle.checked = true;
    }
  } else {
    // If no preference, check system preference
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      document.documentElement.setAttribute("data-theme", "light");
      themeToggle.checked = true;
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }

  themeToggle.addEventListener("change", (e) => {
    if (e.target.checked) {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });

  // ==========================================================================
  // Typing Effect
  // ==========================================================================
  const typedTextSpan = document.querySelector(".typed-text");
  const textArray = [
    "DevOps Engineer",
    "Cloud Enthusiast",
    "Linux Learner",
    "AWS Student",
    "Automation Enthusiast"
  ];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const newTextDelay = 2000; // Delay between words
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      if(!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      typedTextSpan.classList.remove("typing");
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if(!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      typedTextSpan.classList.remove("typing");
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingSpeed + 500);
    }
  }

  if (typedTextSpan) {
    setTimeout(type, newTextDelay);
  }

  // ==========================================================================
  // Navbar Scrolled Effect & Scroll Progress Bar
  // ==========================================================================
  const navbar = document.querySelector(".navbar-custom");
  const scrollProgressBar = document.getElementById("scrollProgressBar");

  window.addEventListener("scroll", () => {
    // Navbar background switch
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Scroll progress line calculation
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = scrolled + "%";
    }

    // Back to top button visibility
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
      if (window.scrollY > 300) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    }
  });

  // ==========================================================================
  // Back to Top Action
  // ==========================================================================
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ==========================================================================
  // Active Navigation Highlight & Reveal Animations (Scroll Spy)
  // ==========================================================================
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link-custom");

  // Options for intersection observers
  const sectionObserverOptions = {
    root: null,
    threshold: 0.25, // Activate when 25% is visible
    rootMargin: "-80px 0px 0px 0px" // Adjust for fixed header
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, sectionObserverOptions);

  sections.forEach((section) => {
    navObserver.observe(section);
  });

  // Reveal elements on scroll
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserverOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, revealObserverOptions);

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // ==========================================================================
  // Skill Bars & Skill Circles Intersection Observer
  // ==========================================================================
  const skillsSection = document.getElementById("skills");
  const skillBars = document.querySelectorAll(".skill-progress-bar");
  const skillCircles = document.querySelectorAll(".circle-progress");

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Animate linear progress bars
        skillBars.forEach((bar) => {
          const val = bar.getAttribute("data-progress");
          bar.style.width = val + "%";
        });

        // Animate circular progress rings
        skillCircles.forEach((circle) => {
          const val = parseInt(circle.getAttribute("data-progress"), 10);
          const radius = 45; // Match circle svg configuration
          const circumference = 2 * Math.PI * radius; // ~282.74
          const offset = circumference - (val / 100) * circumference;
          circle.style.strokeDashoffset = offset;
        });

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  // ==========================================================================
  // Counter / Statistics Animation
  // ==========================================================================
  const statsSection = document.getElementById("about");
  const statNumbers = document.querySelectorAll(".stat-number");

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.getAttribute("data-target"), 10);
          const duration = 2000; // Animation duration in ms
          const stepTime = Math.max(Math.floor(duration / target), 30);
          let start = 0;

          const timer = setInterval(() => {
            start += Math.ceil(target / (duration / stepTime));
            if (start >= target) {
              stat.textContent = target + "+";
              clearInterval(timer);
            } else {
              stat.textContent = start;
            }
          }, stepTime);
        });

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ==========================================================================
  // Terminal Logs Animation (Hero Section pipeline simulation)
  // ==========================================================================
  const terminalLines = [
    "$ agy deploy --env production",
    "[INFO] Initializing Terraform configuration...",
    "[INFO] Creating AWS Resources: EC2 Instance, IAM Role, VPC subnet",
    "[SUCCESS] Infrastructure created successfully.",
    "$ docker build -t webapp:latest .",
    "[INFO] Building Docker container layers...",
    "[SUCCESS] Container image tagged and uploaded to AWS ECR.",
    "$ kubectl apply -f k8s/deployment.yaml",
    "[INFO] Creating Kubernetes pods and load balancer services...",
    "[SUCCESS] App deployed: 3 replicas running.",
    "[INFO] Running security compliance audits...",
    "[SUCCESS] All checks passed. Pipeline execution complete."
  ];

  const terminalBody = document.getElementById("terminal-body");
  if (terminalBody) {
    let lineIdx = 0;
    
    function appendTerminalLine() {
      if (lineIdx < terminalLines.length) {
        const p = document.createElement("p");
        p.textContent = terminalLines[lineIdx];
        
        // Color-code output
        if (terminalLines[lineIdx].startsWith("$")) {
          p.style.color = "var(--accent-cyan)";
        } else if (terminalLines[lineIdx].includes("[SUCCESS]")) {
          p.style.color = "var(--accent-green)";
        } else if (terminalLines[lineIdx].includes("[INFO]")) {
          p.style.color = "var(--text-secondary)";
        }
        
        terminalBody.appendChild(p);
        
        // Scroll to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
        
        lineIdx++;
        setTimeout(appendTerminalLine, 1200 + Math.random() * 800);
      } else {
        // Reset console terminal
        setTimeout(() => {
          terminalBody.innerHTML = "";
          lineIdx = 0;
          appendTerminalLine();
        }, 5000);
      }
    }
    
    appendTerminalLine();
  }

  // ==========================================================================
  // Contact Form Validation
  // ==========================================================================
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("formName");
      const email = document.getElementById("formEmail");
      const message = document.getElementById("formMessage");
      let isValid = true;

      // Reset styles
      [name, email, message].forEach((el) => {
        el.classList.remove("is-invalid", "is-valid");
      });

      // Name validate
      if (name.value.trim() === "") {
        name.classList.add("is-invalid");
        isValid = false;
      } else {
        name.classList.add("is-valid");
      }

      // Email validate
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.classList.add("is-invalid");
        isValid = false;
      } else {
        email.classList.add("is-valid");
      }

      // Message validate
      if (message.value.trim() === "") {
        message.classList.add("is-invalid");
        isValid = false;
      } else {
        message.classList.add("is-valid");
      }

      if (isValid) {
        // Show success alert
        if (formStatus) {
          formStatus.className = "alert alert-success mt-3 d-block";
          formStatus.textContent = "Thank you! Your message has been sent successfully.";
        }
        contactForm.reset();
        
        // Reset validation styling after 3 seconds
        setTimeout(() => {
          [name, email, message].forEach((el) => {
            el.classList.remove("is-valid");
          });
          if (formStatus) {
            formStatus.className = "alert d-none";
          }
        }, 5000);
      } else {
        if (formStatus) {
          formStatus.className = "alert alert-danger mt-3 d-block";
          formStatus.textContent = "Please fill out all the fields correctly.";
        }
      }
    });
  }
});
