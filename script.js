// Vishwash Dhull — Midnight Aubergine Bento Glassmorphism Interactivity

(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Bento Spotlight Cursor Follow
  document.querySelectorAll(".bento-tile").forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      tile.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Unified RCM Command Workbench Data (UB-04 & eCW + Denials & TriZetto)
  const workbenchData = {
    ub04: [
      {
        idx: "FL 4",
        label: "Type of Bill (TOB)",
        code: "UB-04 • FORM LOCATOR 4",
        title: "Type of Bill (TOB) & Frequency Validation",
        desc: "Verifies facility type, bill classification, and claim frequency digit before 837I submission inside eClinicalWorks (eCW).",
        checks: [
          "Confirm 4-digit Type of Bill accurately reflects inpatient, outpatient, or ASC facility setting.",
          "Apply frequency digits accurately (7 = Replacement/Corrected Claim, 8 = Void/Cancel) during reprocessing.",
          "Cross-check Statement Covers Period (FL 6) and Discharge Status (FL 17) to eliminate front-end payer edits."
        ]
      },
      {
        idx: "FL 42–47",
        label: "Revenue & HCPCS",
        code: "UB-04 • FORM LOCATORS 42–47",
        title: "Revenue Codes, HCPCS/CPT & Unit Alignment",
        desc: "Audits facility revenue codes alongside CPT/HCPCS procedures, surgical modifiers, and contractual charge units.",
        checks: [
          "Validate Revenue Code (FL 42) pairing with corresponding CPT/HCPCS codes (FL 44) and service dates (FL 45).",
          "Verify ASC & surgical modifiers (59, RT/LT, 73/74) and NCCI bundling rules prior to claim transmission.",
          "Confirm service units (FL 46) and total charges (FL 47) reconcile cleanly with payer fee schedules."
        ]
      },
      {
        idx: "FL 67",
        label: "ICD-10 & Pointers",
        code: "UB-04 • FORM LOCATORS 67–70",
        title: "ICD-10 Principal & Secondary Diagnosis Pointers",
        desc: "Ensures clinical diagnosis coding supports medical necessity and institutional payer coverage policies.",
        checks: [
          "Verify Principal Diagnosis (FL 67) and secondary diagnosis codes (FL 67A–Q) match clinical documentation and op notes.",
          "Validate Present on Admission (POA) indicators and Admitting Diagnosis (FL 69) where required by Medicare/WPS.",
          "Audit medical necessity alignment to prevent CO-50 / CO-167 denials before claim release."
        ]
      },
      {
        idx: "FL 80/81",
        label: "Remarks & Codes",
        code: "UB-04 • FL 39–41 & 80–81",
        title: "Value, Condition, Occurrence Codes & Remarks",
        desc: "Audits institutional supplemental locators required for Medicare, COB, and complex surgical/facility billing.",
        checks: [
          "Confirm Occurrence Codes (FL 31–34), Value Codes (FL 39–41), and Condition Codes (FL 18–28) are populated accurately.",
          "Check Attending/Operating Provider NPIs (FL 76–77) and Taxonomy details against payer enrollment records.",
          "Populate Remarks (FL 80) and Code-Code fields (FL 81) for secondary COB, prior auth numbers, or appeal context."
        ]
      },
      {
        idx: "eCW",
        label: "Direct 837I Scrub",
        code: "ECLINICALWORKS (ECW) • 837I",
        title: "Direct eCW Institutional Billing & Clean Claim Release",
        desc: "Executes end-to-end facility claim generation, scrubbing, and electronic transmission directly inside eClinicalWorks.",
        checks: [
          "Generate and scrub institutional 837I claims in eCW prior to batch release to maximize first-pass acceptance.",
          "Reconcile WPS/Medicare & commercial EOBs/835 ERAs for cash posting and contractual fee schedule accuracy.",
          "Route secondary/tertiary Coordination of Benefits (COB) claims promptly upon primary adjudication."
        ]
      }
    ],
    denials: [
      {
        idx: "CO-197",
        label: "Auth Denials",
        code: "CO-197 • PRIOR AUTHORIZATION",
        title: "Authorization (Auth) Denial Investigation & Overturn",
        desc: "Structured verification of pre-certification/authorization requirements, approved CPT units, and date spans.",
        checks: [
          "Cross-check approved authorization numbers against billed CPT/HCPCS codes, rendering NPI, and Date of Service (DOS).",
          "Confirm independently via payer portals whether prior auth was required under the patient’s specific plan benefits.",
          "Coordinate retro-authorization requests, auth corrections on UB-04/CMS-1500, or formal appeals with clinical notes."
        ]
      },
      {
        idx: "CO-27",
        label: "Policy Termination",
        code: "CO-27 • COVERAGE TERMINATED",
        title: "Policy Terminated / Inactive Coverage Resolution",
        desc: "Audits coverage effective and termination dates via payer portals to rescue revenue on termed-policy denials.",
        checks: [
          "Verify exact policy effective and termination dates on WPS/Medicare and commercial portals against the DOS.",
          "Check for active secondary, replacement, or employer group policy coverage and update Coordination of Benefits (COB).",
          "Submit corrected claims to active payers or escalate confirmed post-term coverage cleanly with audit notes."
        ]
      },
      {
        idx: "TriZetto",
        label: "Clearinghouse Rejections",
        code: "TRIZETTO • 277CA / 999 EDITS",
        title: "Clearinghouse Rejection Triage via TriZetto & eCW",
        desc: "Eliminates revenue delays caused by clearinghouse scrubbing failures and payer front-end rejections.",
        checks: [
          "Audit daily TriZetto rejection queues (277CA/999) for invalid TOB, subscriber ID, NPI/taxonomy, or diagnosis edits.",
          "Correct claim data inside eClinicalWorks (eCW) and retransmit clean 837I/837P batches within SLA targets.",
          "Track recurring rejection patterns by payer to prevent repeat front-end edits."
        ]
      },
      {
        idx: "PORTAL",
        label: "Benefit Verification",
        code: "SELF-SERVICE • PAYER PORTALS",
        title: "Independent Portal Benefit & Eligibility Verification",
        desc: "Independently verifies patient coverage and out-of-pocket benefit structures directly on payer portals.",
        checks: [
          "Verify active policy status, effective/term dates, plan type (HMO/PPO/Medicare), and COB primacy via portals.",
          "Check remaining annual deductible, copay, coinsurance percentage, and out-of-pocket maximums.",
          "Confirm prior authorization rules and facility/ASC benefit coverage before claim adjudication."
        ]
      },
      {
        idx: "PAYMENT",
        label: "All Claim Payment Denials",
        code: "EOB / 835 • PAYMENT DENIALS",
        title: "End-to-End Claim Payment Denials, Appeals & NCCI Edits",
        desc: "Handles every denial surfaced during claim payment & remittance posting to recover underpaid or denied revenue.",
        checks: [
          "Audit EOB/835 ERA payments against contractual allowables to resolve underpayments, CO-45, and NCCI bundling edits.",
          "Compile operative notes, medical records, and clearinghouse proof of timely filing for formal payer appeals.",
          "Maintain Excel VLOOKUP & aging trackers to drive down 60/90/120+ day AR balances."
        ]
      }
    ]
  };

  let currentMode = "ub04";
  let currentIndex = 0;

  const modeBtns = document.querySelectorAll(".mode-btn");
  const wbTabs = document.getElementById("wbTabs");
  const wbStage = document.getElementById("wbStage");
  const wbCode = document.getElementById("wbCode");
  const wbTitle = document.getElementById("wbTitle");
  const wbDesc = document.getElementById("wbDesc");
  const wbChecks = document.getElementById("wbChecks");

  function renderWorkbenchStage(animate = true) {
    const items = workbenchData[currentMode];
    const item = items[currentIndex] || items[0];
    if (!item) return;

    if (wbCode) wbCode.textContent = item.code;
    if (wbTitle) wbTitle.textContent = item.title;
    if (wbDesc) wbDesc.textContent = item.desc;
    if (wbChecks) {
      wbChecks.innerHTML = item.checks.map((c) => `<li>${c}</li>`).join("");
    }

    if (animate && wbStage) {
      wbStage.classList.remove("stage-anim");
      void wbStage.offsetWidth;
      wbStage.classList.add("stage-anim");
    }
  }

  function renderWorkbenchTabs() {
    if (!wbTabs) return;
    const items = workbenchData[currentMode];
    wbTabs.innerHTML = items
      .map(
        (item, idx) => `
      <button class="wb-tab ${idx === currentIndex ? "active" : ""}" type="button" data-idx="${idx}" role="tab" aria-selected="${idx === currentIndex}">
        <span class="wb-idx">${item.idx}</span>
        <span>${item.label}</span>
      </button>`
      )
      .join("");

    wbTabs.querySelectorAll(".wb-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentIndex = Number(btn.getAttribute("data-idx"));
        wbTabs.querySelectorAll(".wb-tab").forEach((b, i) => {
          b.classList.toggle("active", i === currentIndex);
          b.setAttribute("aria-selected", String(i === currentIndex));
        });
        renderWorkbenchStage(true);
      });
    });
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      if (!workbenchData[mode] || mode === currentMode) return;
      currentMode = mode;
      currentIndex = 0;

      modeBtns.forEach((b) => {
        const active = b.getAttribute("data-mode") === currentMode;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      renderWorkbenchTabs();
      renderWorkbenchStage(true);
    });
  });

  renderWorkbenchTabs();
  renderWorkbenchStage(false);

  // Scroll Progress Bar & Active Nav Highlight
  const progressBar = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav a[href^='#']");

  const handleScroll = () => {
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (sections.length && navAnchors.length) {
      let currentId = "";
      const pos = window.scrollY + 140;
      sections.forEach((sec) => {
        if (pos >= sec.offsetTop) {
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

  // Staggered Scroll Reveal
  const staggerSelectors = [
    ".day1-bento .feature-tile",
    ".benefit-bento .b-card",
    ".exp-stream .role-block"
  ];
  staggerSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el, idx) => {
      el.style.setProperty("--delay", `${Math.min(idx, 5) * 65}ms`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  const revealVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      if (!el.classList.contains("in-view")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh - 20) {
          el.classList.add("in-view");
        }
      }
    });
  };

  if ("IntersectionObserver" in window && revealEls.length) {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
    );
    revealEls.forEach((el) => obs.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Copy Email / Phone Buttons
  document.querySelectorAll(".copy-pill").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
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

  // Inquiry Form -> Mailto
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const org = document.getElementById("senderOrg").value.trim();
      const msg = document.getElementById("senderMsg").value.trim();

      const subject = encodeURIComponent(
        `Interview / Offer Inquiry from ${name}${org ? ` (${org})` : ""}`
      );
      const body = encodeURIComponent(
        `Hi Vishwash,\n\n${msg}\n\nBest regards,\n${name}${org ? `\n${org}` : ""}`
      );

      if (formStatus) {
        formStatus.textContent = "Opening your email client with the pre-filled message...";
      }
      window.location.href = `mailto:Vishudhull2@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
