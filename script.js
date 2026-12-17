// Vishwash Dhull Multi-Page Portfolio Interactivity
// Theme Toggle, Mobile Drawer, Interactive UB-04 Inspector, Denial Playbook, Competency Filter, Copy & Mailto

(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Persist theme preference (defaults to Clean Executive Light mode)
  const savedTheme = localStorage.getItem("vd-portfolio-theme-v2");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else {
    root.setAttribute("data-theme", "light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "light";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("vd-portfolio-theme-v2", next);
    });
  }

  // Mobile navigation drawer
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Inject top scroll-progress bar & navbar elevation on scroll
  const navbar = document.querySelector(".navbar");
  let progressBar = null;
  if (navbar) {
    progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    navbar.appendChild(progressBar);
  }

  // Hero staggered entrance classes
  const heroSelectors = [
    ".hero-content .status-pill",
    ".hero-content h1",
    ".hero-content .hero-subtitle",
    ".hero-content .hero-cta",
    ".hero-content .hero-meta"
  ];
  heroSelectors.forEach((sel, idx) => {
    const el = document.querySelector(sel);
    if (el) el.classList.add("hero-anim", `hero-anim-${idx + 1}`);
  });
  const heroCard = document.querySelector(".hero-card");
  if (heroCard) heroCard.classList.add("hero-card-anim");

  // Generic tab-inspector initializer (supports UB-04 Inspector & Denial Playbook)
  function initTabInspector(tabSelector, dataMap, badgeId, titleId, descId, checksId) {
    const tabs = document.querySelectorAll(tabSelector);
    if (!tabs.length) return;

    const badgeEl = document.getElementById(badgeId);
    const titleEl = document.getElementById(titleId);
    const descEl = document.getElementById(descId);
    const checksEl = document.getElementById(checksId);

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-tab");
        const item = dataMap[key];
        if (!item) return;

        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");

        if (badgeEl) badgeEl.textContent = item.badge;
        if (titleEl) titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.desc;
        if (checksEl) {
          checksEl.innerHTML = item.checks.map((c) => `<li>${c}</li>`).join("");
        }

        const panel = badgeEl ? badgeEl.closest(".inspector-panel") : null;
        if (panel) {
          panel.classList.remove("panel-animate");
          void panel.offsetWidth;
          panel.classList.add("panel-animate");
        }
      });
    });
  }

  // UB-04, eCW & TriZetto Inspector Data
  const ub04Data = {
    fl4: {
      badge: "UB-04 Form Locator 4",
      title: "Type of Bill (TOB) & Frequency Validation",
      desc: "Verifies facility type, bill classification, and claim frequency digit before 837I submission inside eClinicalWorks (eCW).",
      checks: [
        "Confirm 4-digit Type of Bill accurately reflects inpatient, outpatient, or ASC facility setting.",
        "Apply frequency digits accurately (7 = Replacement/Corrected Claim, 8 = Void/Cancel) during reprocessing.",
        "Cross-check Statement Covers Period (FL 6) and Discharge Status (FL 17) to eliminate front-end payer edits."
      ]
    },
    fl42: {
      badge: "UB-04 Form Locators 42–47",
      title: "Revenue Codes, HCPCS/CPT & Unit Alignment",
      desc: "Audits facility revenue codes alongside CPT/HCPCS procedures, surgical modifiers, and contractual charge units.",
      checks: [
        "Validate Revenue Code (FL 42) pairing with corresponding CPT/HCPCS procedure codes (FL 44) and service dates (FL 45).",
        "Verify ASC & surgical modifiers (59, RT/LT, 73/74) and NCCI bundling rules prior to transmission.",
        "Confirm service units (FL 46) and total charges (FL 47) reconcile cleanly with payer fee schedules."
      ]
    },
    fl67: {
      badge: "UB-04 Form Locators 67–70",
      title: "ICD-10 Principal & Secondary Diagnosis Pointers",
      desc: "Ensures clinical diagnosis coding supports medical necessity and institutional payer coverage policies.",
      checks: [
        "Verify Principal Diagnosis (FL 67) and secondary diagnosis codes (FL 67A–Q) match clinical documentation and operative notes.",
        "Validate Present on Admission (POA) indicators and Admitting Diagnosis (FL 69) where required by Medicare/WPS.",
        "Audit medical necessity alignment to prevent CO-50 / CO-167 denials before claim release."
      ]
    },
    fl80: {
      badge: "UB-04 Form Locators 39–41 & 80–81",
      title: "Value, Condition, Occurrence Codes & Remarks",
      desc: "Audits institutional supplemental locators required for Medicare, COB, and complex surgical/facility billing.",
      checks: [
        "Confirm Occurrence Codes (FL 31–34), Value Codes (FL 39–41), and Condition Codes (FL 18–28) are populated accurately.",
        "Check Attending/Operating Provider NPIs (FL 76–77) and Taxonomy details against payer enrollment records.",
        "Populate Remarks (FL 80) and Code-Code fields (FL 81) for secondary COB, prior auth numbers, or appeal context."
      ]
    },
    trizetto: {
      badge: "TriZetto & eCW Clearinghouse Ops",
      title: "TriZetto Rejection Triage & 837I Clean Claim Release",
      desc: "Monitors clearinghouse and payer edit reports across TriZetto and eClinicalWorks (eCW) to fix front-end rejections fast.",
      checks: [
        "Work TriZetto clearinghouse rejection queues and 277CA/999 acknowledgement edits to resolve demographic, subscriber ID, NPI, and UB-04 locator errors.",
        "Scrub institutional 837I claims in eCW prior to transmission to maximize first-pass acceptance.",
        "Resubmit corrected claims within strict turnaround SLAs and verify active benefits via payer portals."
      ]
    }
  };

  // Denial & Benefit Verification Playbook Data (expertise.html)
  const denialPlaybookData = {
    auth: {
      badge: "CO-197 • Prior Authorization Denials",
      title: "Authorization (Auth) Denial Investigation & Overturn",
      desc: "Structured verification of pre-certification/authorization requirements, approved CPT units, and date spans.",
      checks: [
        "Cross-check approved authorization numbers against billed CPT/HCPCS codes, rendering provider NPI, and Date of Service (DOS).",
        "Confirm via payer portals whether the service required prior auth under the patient’s specific plan benefits.",
        "Coordinate retro-authorization requests, auth number corrections on UB-04/CMS-1500, or formal appeals with clinical notes."
      ]
    },
    policy: {
      badge: "CO-27 • Policy Termination Denials",
      title: "Policy Terminated / Inactive Coverage Resolution",
      desc: "Audits coverage effective and termination dates via payer portals to rescue revenue on termed-policy denials.",
      checks: [
        "Verify exact policy effective and termination dates on WPS/Medicare and commercial payer portals against the DOS.",
        "Check for active secondary, replacement, or employer group policy coverage and update Coordination of Benefits (COB).",
        "Submit corrected claims to active payers or escalate confirmed post-term coverage to patient billing per protocol."
      ]
    },
    trizettoDenial: {
      badge: "TriZetto • Front-End & Payer Rejections",
      title: "Clearinghouse Rejection Resolution via TriZetto",
      desc: "Eliminates revenue delays caused by clearinghouse scrubbing failures and payer front-end rejections.",
      checks: [
        "Audit daily TriZetto rejection reports (277CA/999) for invalid TOB, missing subscriber details, NPI/taxonomy mismatches, or diagnosis pointer edits.",
        "Correct claim data inside eClinicalWorks (eCW) and retransmit clean 837I/837P batches within SLA targets.",
        "Track recurring rejection patterns by payer to prevent repeat front-end edits."
      ]
    },
    benefits: {
      badge: "Self-Service Payer Portals",
      title: "End-to-End Benefit & Eligibility Verification",
      desc: "Independently verifies patient coverage and out-of-pocket benefit structures directly on payer portals.",
      checks: [
        "Verify active policy status, effective/term dates, plan type (HMO/PPO/Medicare/Medicaid), and COB primacy via portals.",
        "Check remaining annual deductible, copay, coinsurance percentage, and out-of-pocket maximums.",
        "Confirm prior authorization rules, referral requirements, and facility/ASC benefit coverage before claim adjudication."
      ]
    },
    appeals: {
      badge: "CO-50 / CO-29 • Appeals & Variance",
      title: "Medical Necessity, Timely Filing & Contractual Audits",
      desc: "Prepares clinical appeal packages and audits payer remittance against contractual fee schedules.",
      checks: [
        "Compile operative notes, medical records, and proof of timely filing (clearinghouse acceptance logs) for formal payer appeals.",
        "Audit EOB/835 ERA payments against contractual allowables to dispute underpayments and improper NCCI bundling.",
        "Track appeal follow-ups in Excel aging trackers to drive down 60/90/120+ day AR balances."
      ]
    }
  };

  initTabInspector("[data-inspector='ub04'] .insp-tab", ub04Data, "inspBadge", "inspTitle", "inspDesc", "inspChecks");
  initTabInspector("[data-inspector='denials'] .insp-tab", denialPlaybookData, "denialBadge", "denialTitle", "denialDesc", "denialChecks");

  // Competency category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const compCards = document.querySelectorAll(".comp-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      compCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.classList.toggle("hidden", target !== "all" && category !== target);
      });
    });
  });

  // Active nav link highlight, scroll progress bar & navbar shadow on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

  const handleScroll = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 18);
    }
    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
    if (sections.length && navAnchors.length) {
      let currentId = "";
      const scrollPos = window.scrollY + 130;

      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.getAttribute("id");
        }
      });

      navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Staggered scroll-reveal animation for grids, pipelines & cards
  const staggerGroups = [
    ".rcm-pipeline .pipe-step",
    ".benefit-grid .benefit-card",
    ".competency-grid .comp-card",
    ".case-grid .case-card",
    ".contact-cards > *"
  ];

  staggerGroups.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el, idx) => {
      el.style.setProperty("--reveal-delay", `${Math.min(idx, 5) * 75}ms`);
    });
  });

  const revealTargets = document.querySelectorAll(
    ".pipe-step, .manager-card, .inspector-shell, .benefit-card, .comp-card, .timeline-card, .case-card, .info-panel, .contact-card, .contact-portrait-card, .contact-form"
  );

  if ("IntersectionObserver" in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  // Quick Copy buttons for email & phone
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        btn.textContent = "Select";
      }
    });
  });

  // Contact form -> mailto handoff
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const org = document.getElementById("senderOrg").value.trim();
      const msg = document.getElementById("senderMsg").value.trim();

      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${name}${org ? ` (${org})` : ""}`
      );
      const body = encodeURIComponent(
        `Hi Vishwash,\n\n${msg}\n\nBest regards,\n${name}${org ? `\n${org}` : ""}`
      );

      if (formStatus) {
        formStatus.textContent = "Opening your email client with the pre-filled inquiry...";
      }

      window.location.href = `mailto:Vishudhull2@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
