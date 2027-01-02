// Vishwash Dhull — Modern Porcelain, Obsidian & Emerald Portfolio Interactivity

(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Social Profile Links (WhatsApp & Instagram)
  const SOCIAL_LINKS = {
    whatsapp:
      "https://wa.me/918684850069?text=Hi%20Vishwash%2C%20I%20reviewed%20your%20US%20Healthcare%20RCM%20portfolio%20and%20would%20like%20to%20connect.",
    instagram: "https://www.instagram.com/_mr.dhull_/"
  };

  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.getAttribute("data-social");
    if (SOCIAL_LINKS[key]) {
      el.setAttribute("href", SOCIAL_LINKS[key]);
    }
  });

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

  // Interactive RCM Workbench Data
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

  // Skill Bar Animation
  const skillFills = document.querySelectorAll(".s-fill");
  const animateSkills = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    skillFills.forEach((bar) => {
      const rect = bar.getBoundingClientRect();
      if (rect.top < vh + 60 && bar.style.width === "") {
        bar.style.width = bar.getAttribute("data-width") || "90%";
      }
    });
  };
  window.addEventListener("scroll", animateSkills, { passive: true });
  animateSkills();

  // Scroll Reveal + Active Nav Highlight
  const revealEls = document.querySelectorAll(".reveal");
  const revealVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      if (!el.classList.contains("in-view")) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh - 10) {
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
      { threshold: 0.04 }
    );
    revealEls.forEach((el) => obs.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav a[href^='#']");
  window.addEventListener(
    "scroll",
    () => {
      let currentId = "";
      const pos = window.scrollY + 140;
      sections.forEach((sec) => {
        if (pos >= sec.offsetTop) currentId = sec.getAttribute("id");
      });
      navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );

  // Copy Buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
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
        formStatus.textContent = "Opening your email client with the pre-filled inquiry...";
      }
      window.location.href = `mailto:Vishudhull2@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Interactive Portfolio Chat Widget
  const chatWidget = document.getElementById("chatWidget");
  const chatFab = document.getElementById("chatFab");
  const chatClose = document.getElementById("chatClose");
  const openChatInline = document.getElementById("openChatInline");
  const openChatHero = document.getElementById("openChatHero");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  function setChatOpen(open) {
    if (!chatWidget || !chatFab) return;
    chatWidget.classList.toggle("open", open);
    chatWidget.setAttribute("aria-hidden", String(!open));
    chatFab.setAttribute("aria-expanded", String(open));
    if (open && chatInput) {
      setTimeout(() => chatInput.focus(), 100);
    }
  }

  if (chatFab) {
    chatFab.addEventListener("click", () => {
      const isOpen = chatWidget && chatWidget.classList.contains("open");
      setChatOpen(!isOpen);
    });
  }
  if (chatClose) chatClose.addEventListener("click", () => setChatOpen(false));
  if (openChatInline) openChatInline.addEventListener("click", () => setChatOpen(true));
  if (openChatHero) openChatHero.addEventListener("click", () => setChatOpen(true));

  function appendChatMessage(sender, text, handoffMessage) {
    if (!chatMessages) return;
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg ${sender}`;

    const p = document.createElement("p");
    p.textContent = text;
    msgDiv.appendChild(p);

    if (handoffMessage) {
      const actions = document.createElement("div");
      actions.className = "chat-handoff";

      const wa = document.createElement("a");
      wa.href = `https://wa.me/918684850069?text=${encodeURIComponent(handoffMessage)}`;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.textContent = "Continue on WhatsApp";

      const em = document.createElement("a");
      em.className = "email-link";
      em.href = `mailto:Vishudhull2@gmail.com?subject=${encodeURIComponent("Portfolio Chat Message")}&body=${encodeURIComponent(handoffMessage)}`;
      em.textContent = "Send via Email";

      actions.appendChild(wa);
      actions.appendChild(em);
      msgDiv.appendChild(actions);
    }

    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  const quickReplies = {
    skills: {
      q: "Tell me about your eCW & TriZetto skills.",
      a: "I execute direct UB-04 (837I) institutional billing in eClinicalWorks (eCW), audit form locators (FL 4, 42, 67, 80/81), and resolve 277CA/999 clearinghouse rejections via TriZetto within strict SLAs.",
      handoff: "Hi Vishwash, I'd like to discuss an eCW / TriZetto RCM opportunity."
    },
    denials: {
      q: "What denials do you handle?",
      a: "At Total RCM Solutions, I handle all claim payment denials including prior authorization (CO-197), policy termination (CO-27), contractual underpayments, NCCI edits, timely filing, plus self-service portal benefit checks.",
      handoff: "Hi Vishwash, we have an opening focused on RCM denials and AR follow-up."
    },
    availability: {
      q: "What are your shift & interview details?",
      a: "I am based in Rohtak, Haryana, ready for US shift operations, and available for immediate interviews. Reach me at +91 86848 50069 or Vishudhull2@gmail.com.",
      handoff: "Hi Vishwash, are you available for a quick interview?"
    },
    whatsapp: {
      q: "I want to chat on WhatsApp.",
      a: "Click below to start a live WhatsApp chat directly with me (+91 86848 50069).",
      handoff: "Hi Vishwash, I saw your RCM portfolio and want to connect regarding an opportunity."
    }
  };

  document.querySelectorAll(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-q");
      const item = quickReplies[key];
      if (!item) return;
      appendChatMessage("user", item.q);
      setTimeout(() => appendChatMessage("bot", item.a, item.handoff), 180);
    });
  });

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      appendChatMessage("user", text);
      chatInput.value = "";
      setTimeout(() => {
        appendChatMessage(
          "bot",
          "Thanks for reaching out! Send this message directly to Vishwash on WhatsApp or Email using the buttons below:",
          text
        );
      }, 220);
    });
  }
})();
