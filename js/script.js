/* =========================================================
   Mohammed AbdAlazim — Cybersecurity Student Portfolio
   js/script.js
   Interactivity: theme toggle, EN/AR language switch,
   scroll reveal, navigation, scroll progress, copy email,
   contact form.
   ========================================================= */

(() => {
  "use strict";

  const root = document.documentElement;
  const STORE = { theme: "maa-theme", lang: "maa-lang" };

  /* ---------------------------------------------------------
     1. TRANSLATIONS
     Arabic meaning mirrors the English content exactly.
  --------------------------------------------------------- */
  const I18N = {
    /* locale resolver is attached right after the dictionaries */
    en: {
      "brand.name": "Mohammed AbdAlazim",
      "nav.role": "Cybersecurity Student",
      "nav.about": "About",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.interests": "Interests",
      "nav.contact": "Contact",

      "hero.badge": "Cybersecurity Student — Beni Suef National University",
      "hero.role": "Cybersecurity Student",
      "hero.lead":
        "A Cybersecurity student at Beni Suef National University with career interests in Penetration Testing and Red Team.",
      "hero.viewProjects": "View Projects",
      "hero.contactMe": "Contact Me",
      "hero.scroll": "Scroll",
      "hero.badgeField": "Cybersecurity",

      "about.tag": "01 — About",
      "about.title": "About Me",
      "about.bioTitle": "Professional Biography",
      "about.bio1":
        "I am Mohammed Ahmed Sayed AbdAlazim, a Cybersecurity student at the Faculty of Computers and Artificial Intelligence, Beni Suef National University, expected to graduate in 2028.",
      "about.bio2":
        "My current technical level is beginner, and I am building my foundations step by step in networking, Linux, and cryptography. My main interests are Penetration Testing and Red Team work, which I study and practice through academic coursework and personal learning projects.",
      "about.factsTitle": "Academic Information",
      "about.fullName": "Full Name",
      "about.university": "University",
      "about.faculty": "Faculty",
      "about.field": "Field",
      "about.graduation": "Expected Graduation",

      "edu.university": "Beni Suef National University",
      "edu.faculty": "Computers and Artificial Intelligence",
      "edu.department": "Cybersecurity",

      "education.tag": "02 — Education",
      "education.title": "Education",
      "education.facultyLabel": "Faculty:",
      "education.deptLabel": "Department:",
      "education.gradLabel": "Expected Graduation:",
      "education.status": "Currently Studying",

      "skills.tag": "03 — Skills",
      "skills.title": "Technical Skills",
      "skills.sub":
        "An overview of the technologies I am currently learning as a beginner cybersecurity student.",
      "skills.prog": "Programming Languages",
      "skills.cyber": "Cybersecurity",
      "skills.os": "Operating Systems",
      "skills.tools": "Tools",
      "skills.learning": "Learning",
      "skills.levelLabel": "Overall Skill Level",
      "skills.levelValue": "Beginner",
      "skills.levelNote":
        "I am at the beginning of my learning path and continuously working to improve these skills through university courses and self-study.",

      "skill.netsec": "Network Security",
      "skill.linux": "Linux Administration",
      "skill.crypto": "Cryptography",

      "projects.tag": "04 — Projects",
      "projects.title": "Academic & Personal Projects",
      "projects.notUploaded": "Not uploaded yet",
      "projects.noRepoNote": "Repository will be published later",
      "projects.published": "Public repository",
      "projects.linguardDesc": "A Python-based tool designed to scan Linux systems.",
      "projects.cryptoDesc":
        "An interactive, animated cryptography lab (DES, SHA-1, RSA, Diffie-Hellman, RC4, ChaCha20) with step-by-step execution visualization and encrypt/decrypt modes.",
      "projects.viewRepo": "View on GitHub",

      "interests.tag": "05 — Career Interests",
      "interests.title": "Career Interests",
      "interests.sub":
        "Areas of offensive security I am actively learning and working toward as a student.",
      "interests.pentest": "Penetration Testing",
      "interests.redteam": "Red Team",
      "interests.pentestText":
        "I am interested in learning how to assess systems and web applications for security weaknesses, and I study the fundamentals of penetration testing as part of my academic path.",
      "interests.redteamText":
        "I am drawn to the offensive side of security and the way red team operations are planned and executed. I am currently building the technical foundations needed to move in this direction.",

      "contact.tag": "06 — Contact",
      "contact.title": "Get in Touch",
      "contact.sub":
        "Feel free to reach out for academic discussion, learning, or collaboration opportunities.",
      "contact.email": "Email",
      "contact.linkedinValue": "Mohammed AbdAlazim",
      "contact.copyEmail": "Copy email address",
      "contact.copied": "Email address copied to clipboard!",
      "contact.copyFailed": "Could not copy automatically — please copy the email manually.",
      "contact.formTitle": "Send a Message",
      "contact.nameLabel": "Name",
      "contact.namePh": "Your name",
      "contact.emailLabel": "Email",
      "contact.emailPh": "you@example.com",
      "contact.subjectLabel": "Subject",
      "contact.subjectPh": "Subject",
      "contact.messageLabel": "Message",
      "contact.messagePh": "Write your message here...",
      "contact.send": "Send Message",
      "contact.formNote":
        "This form is an interface only — please use the email address above to reach me directly.",
      "contact.success": "Opening your email app. Your message is kept here in case you need to copy it.",
      "contact.invalid": "Please complete the required fields correctly.",

      "footer.backTop": "Back to top",
      "footer.copyright": "© {year} Mohammed AbdAlazim. All rights reserved.",
      "footer.sub": "Cybersecurity Student — Beni Suef National University",

      "a11y.skip": "Skip to content",
      "aria.themeDark": "Switch to dark mode",
      "aria.themeLight": "Switch to light mode",
      "aria.lang": "Switch language to Arabic",
      "aria.menu": "Open menu",
      "aria.close": "Close menu"
    },

    ar: {
      "brand.name": "محمد عبد العظيم",
      "nav.role": "طالب أمن سيبراني",
      "nav.about": "نبذة عني",
      "nav.education": "التعليم",
      "nav.skills": "المهارات",
      "nav.projects": "المشاريع",
      "nav.interests": "الاهتمامات",
      "nav.contact": "تواصل",

      "hero.badge": "طالب أمن سيبراني — جامعة بني سويف الوطنية",
      "hero.role": "طالب أمن سيبراني",
      "hero.lead":
        "طالب أمن سيبراني في جامعة بني سويف الوطنية، واهتماماتي المهنية موجهة نحو اختبار الاختراق والفريق الأحمر.",
      "hero.viewProjects": "عرض المشاريع",
      "hero.contactMe": "تواصل معي",
      "hero.scroll": "انزل للأسفل",
      "hero.badgeField": "الأمن السيبراني",

      "about.tag": "01 — نبذة عني",
      "about.title": "نبذة عني",
      "about.bioTitle": "النبذة المهنية",
      "about.bio1":
        "أنا محمد أحمد سيد عبد العظيم، طالب أمن سيبراني بكلية الحاسبات والذكاء الاصطناعي في جامعة بني سويف الوطنية، ومن المتوقع تخرجي في عام 2028.",
      "about.bio2":
        "مستواي التقني الحالي مبتدئ، وأبني قواعدي الأساسية خطوة بخطوة في الشبكات ولينكس والتشفير. اهتماماتي الرئيسية هي اختبار الاختراق والعمل ضمن الفريق الأحمر، حيث أدرسهما وأتدرب عليهما من خلال المساقات الدراسية ومشاريع تعلم شخصية.",
      "about.factsTitle": "المعلومات الأكاديمية",
      "about.fullName": "الاسم الكامل",
      "about.university": "الجامعة",
      "about.faculty": "الكلية",
      "about.field": "المجال",
      "about.graduation": "سنة التخرج المتوقعة",

      "edu.university": "جامعة بني سويف الوطنية",
      "edu.faculty": "الحاسبات والذكاء الاصطناعي",
      "edu.department": "الأمن السيبراني",

      "education.tag": "02 — التعليم",
      "education.title": "التعليم",
      "education.facultyLabel": "الكلية:",
      "education.deptLabel": "القسم:",
      "education.gradLabel": "سنة التخرج المتوقعة:",
      "education.status": "أدرس حاليًا",

      "skills.tag": "03 — المهارات",
      "skills.title": "المهارات التقنية",
      "skills.sub": "نظرة عامة على التقنيات التي أتعلمها حاليًا كطالب مبتدئ في الأمن السيبراني.",
      "skills.prog": "لغات البرمجة",
      "skills.cyber": "الأمن السيبراني",
      "skills.os": "أنظمة التشغيل",
      "skills.tools": "الأدوات",
      "skills.learning": "قيد التعلم",
      "skills.levelLabel": "المستوى العام للمهارات",
      "skills.levelValue": "مبتدئ",
      "skills.levelNote":
        "أنا في بداية مسار التعلم، وأعمل باستمرار على تطوير هذه المهارات من خلال المساقات الجامعية والتعلم الذاتي.",

      "skill.netsec": "أمن الشبكات",
      "skill.linux": "إدارة لينكس",
      "skill.crypto": "التشفير",

      "projects.tag": "04 — المشاريع",
      "projects.title": "المشاريع الأكاديمية والشخصية",
      "projects.notUploaded": "لم يُرفع بعد",
      "projects.noRepoNote": "سيتم نشر المستودع لاحقًا",
      "projects.published": "مستودع عام",
      "projects.linguardDesc": "أداة مبنية بلغة بايثون مصممة لمسح أنظمة لينكس.",
      "projects.cryptoDesc":
        "مختبر تفاعلي ومتحرك للتشفير (DES, SHA-1, RSA, Diffie-Hellman, RC4, ChaCha20) يعرض خطوات التنفيذ بشكل مرئي مع أوضاع التشفير وفك التشفير.",
      "projects.viewRepo": "المشاهدة على GitHub",

      "interests.tag": "05 — الاهتمامات المهنية",
      "interests.title": "الاهتمامات المهنية",
      "interests.sub": "مجالات الأمن الهجومي التي أتعلمها وأسعى للعمل فيها كطالب.",
      "interests.pentest": "اختبار الاختراق",
      "interests.redteam": "الفريق الأحمر",
      "interests.pentestText":
        "أنا مهتم بتعلم كيفية فحص الأنظمة وتطبيقات الويب للكشف عن نقاط الضعف الأمنية، وأدرس أساسيات اختبار الاختراق كجزء من مساري الأكاديمي.",
      "interests.redteamText":
        "أنا منجذب نحو الجانب الهجومي في الأمن السيبراني وطريقة تخطيط وتنفيذ عمليات الفريق الأحمر، وأقوم حاليًا ببناء الأسس التقنية اللازمة للتقدم في هذا الاتجاه.",

      "contact.tag": "06 — تواصل",
      "contact.title": "تواصل معي",
      "contact.sub": "لا تتردد في التواصل من أجل نقاش أكاديمي أو تعلم أو فرص تعاون.",
      "contact.email": "البريد الإلكتروني",
      "contact.linkedinValue": "محمد عبد العظيم",
      "contact.copyEmail": "نسخ البريد الإلكتروني",
      "contact.copied": "تم نسخ البريد الإلكتروني بنجاح!",
      "contact.copyFailed": "تعذر النسخ تلقائيًا — يرجى نسخ البريد يدويًا.",
      "contact.formTitle": "إرسال رسالة",
      "contact.nameLabel": "الاسم",
      "contact.namePh": "اسمك",
      "contact.emailLabel": "البريد الإلكتروني",
      "contact.emailPh": "you@example.com",
      "contact.subjectLabel": "الموضوع",
      "contact.subjectPh": "الموضوع",
      "contact.messageLabel": "الرسالة",
      "contact.messagePh": "اكتب رسالتك هنا...",
      "contact.send": "إرسال الرسالة",
      "contact.formNote":
        "هذا النموذج واجهة فقط — يرجى استخدام البريد الإلكتروني الموضح أعلاه للتواصل معي مباشرة.",
      "contact.success": "جارٍ فتح تطبيق البريد. احتفظنا برسالتك هنا لو احتجت تنسخها.",
      "contact.invalid": "يرجى إكمال الحقول المطلوبة بشكل صحيح.",

      "footer.backTop": "العودة للأعلى",
      "footer.copyright": "© {year} محمد عبد العظيم. جميع الحقوق محفوظة.",
      "footer.sub": "طالب أمن سيبراني — جامعة بني سويف الوطنية",

      "a11y.skip": "تخطَّ إلى المحتوى",
      "aria.themeDark": "التبديل إلى الوضع الداكن",
      "aria.themeLight": "التبديل إلى الوضع الفاتح",
      "aria.lang": "التبديل إلى اللغة الإنجليزية",
      "aria.menu": "فتح القائمة",
      "aria.close": "إغلاق القائمة"
    }
  };

  // Locale resolver — defined BEFORE it is used by applyTheme() below.
  I18N.get = (key) => {
    const locale = root.getAttribute("lang") === "ar" ? "ar" : "en";
    return (I18N[locale] && I18N[locale][key]) || key;
  };

  const CONTACT_EMAIL = "mohmedahmedabdalazim10@gmail.com";

  /* ---------------------------------------------------------
     1.5 MOTION ENGINE
     Cipher scramble · live terminal · card tilt · counters ·
     cursor glow · magnetic buttons · scroll-to-top ring.
  --------------------------------------------------------- */
  const Motion = (() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = () => mqReduce.matches;

    root.classList.add("js-motion");

    /* --- A. Cipher scramble (decode-in text) --- */
    const POOL = "#!@$%^*()_+-=[]{}|;:/.~0123456789ABCDEF";
    const state = new Map();
    const played = new WeakSet();

    const esc = (c) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : c);

    function st(el) {
      let s = state.get(el);
      if (!s) { s = { target: el.textContent.trim(), raf: 0 }; state.set(el, s); }
      return s;
    }
    function setTarget(el, text) { st(el).target = text; }

    function play(el) {
      const s = st(el);
      const final = s.target;
      // Arabic glyphs mixed with a Latin cipher pool read badly — keep RTL text clean.
      const latin = !/[\u0600-\u06FF]/.test(final);
      if (reduced() || !final || !latin) {
        el.textContent = final;
        played.add(el);
        return;
      }
      cancelAnimationFrame(s.raf);
      played.add(el);

      const chars = final.split("");
      const plan = chars.map((c, i) => {
        const begin = Math.min(22, i * 0.85 + Math.random() * 9);
        return { c, begin, end: begin + 7 + Math.random() * 15 };
      });
      const maxFrame = plan.reduce((m, p) => Math.max(m, p.end), 0) + 2;

      let frame = 0;
      const run = () => {
        let html = "", done = 0;
        for (let i = 0; i < plan.length; i++) {
          const p = plan[i];
          if (p.c === " ") { html += "&nbsp;"; done++; continue; }
          if (frame >= p.end) { html += esc(p.c); done++; }
          else html += '<span class="scr">' + POOL[(Math.random() * POOL.length) | 0] + "</span>";
        }
        el.innerHTML = html;
        frame++;
        if (done === plan.length || frame > maxFrame) {
          el.textContent = final;
          s.raf = 0;
          return;
        }
        s.raf = requestAnimationFrame(run);
      };
      run();
    }

    function syncTargets() {
      document.querySelectorAll("[data-scramble]").forEach((el) => {
        const s = st(el);
        cancelAnimationFrame(s.raf);
        s.raf = 0;
        const was = played.has(el);
        const canonical = el.hasAttribute("data-i18n")
          ? el.textContent.trim()
          : (el.getAttribute("data-text") || s.target);
        setTarget(el, canonical);
        if (was) play(el);
      });
    }

    /* --- B. Live terminal typing --- */
    const term = document.getElementById("term");
    const termBody = document.getElementById("termBody");
    let timers = [];
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function showAllLines() {
      if (!termBody) return;
      clearTimers();
      termBody.querySelectorAll(".term__line").forEach((l) => {
        l.classList.add("is-shown");
        const t = l.querySelector(".type");
        if (t) t.textContent = t.getAttribute("data-text") || "";
      });
      if (term) term.setAttribute("data-state", "done");
    }

    function runTerminal() {
      if (!termBody || !term) return;
      if (reduced()) { showAllLines(); return; }

      clearTimers();
      term.setAttribute("data-state", "typing");
      const lines = Array.from(termBody.querySelectorAll(".term__line"));
      lines.forEach((l) => {
        l.classList.remove("is-shown");
        const t = l.querySelector(".type");
        if (t) t.textContent = "";
      });

      let clock = 260;
      lines.forEach((line) => {
        const node = line.querySelector(".type");
        if (!node) return;
        const text = node.getAttribute("data-text") || "";

        if (line.getAttribute("data-kind") === "out") {
          clock += 190;
          timers.push(setTimeout(() => {
            node.textContent = text;
            line.classList.add("is-shown");
          }, clock));
        } else {
          const per = 32;
          const start = clock;
          for (let i = 1; i <= text.length; i++) {
            timers.push(setTimeout(() => { node.textContent = text.slice(0, i); }, start + i * per));
          }
          clock += text.length * per + 240;
        }
      });

      timers.push(setTimeout(() => term.setAttribute("data-state", "done"), clock + 240));
    }

    /* --- C. Tilt + spotlight --- */
    function attachTilt(el) {
      if (!mqFine.matches) return;
      let raf = 0;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        if (reduced() || raf) return;
        el.classList.add("is-tilting");
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.transform =
            "perspective(950px) rotateX(" + ((0.5 - py) * 5).toFixed(2) + "deg) rotateY(" +
            ((px - 0.5) * 6).toFixed(2) + "deg) translateY(-6px)";
        });
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        cancelAnimationFrame(raf);
        raf = 0;
        el.classList.remove("is-tilting");
        el.style.transform = "";
      });
    }

    /* --- D. Magnetic buttons --- */
    function attachMagnet(el) {
      if (!mqFine.matches) return;
      el.addEventListener("pointermove", (e) => {
        if (reduced()) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      }, { passive: true });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    }

    /* --- E. Count-up numbers --- */
    const counted = new WeakSet();
    function countUp(el) {
      if (counted.has(el)) return;
      counted.add(el);
      const to = parseInt(el.getAttribute("data-to") || el.textContent, 10);
      if (!to || !isFinite(to)) return;
      if (reduced()) { el.textContent = String(to); return; }
      const from = to - 28;
      const dur = 1200;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(from + (to - from) * eased));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    /* --- F. Cursor ambient glow --- */
    const glow = document.getElementById("cursorGlow");
    function attachCursor() {
      if (!glow || reduced() || !mqFine.matches) return;
      let x = window.innerWidth / 2, y = window.innerHeight / 2, tx = x, ty = y, raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(() => {
          raf = 0;
          x += (tx - x) * 0.1;
          y += (ty - y) * 0.1;
          glow.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
          if (Math.abs(tx - x) > 0.6 || Math.abs(ty - y) > 0.6) loop();
        });
      };
      window.addEventListener("pointermove", (e) => {
        tx = e.clientX; ty = e.clientY;
        glow.classList.add("is-on");
        if (!raf) loop();
      }, { passive: true });
    }

    /* --- G. Floating back-to-top + progress ring --- */
    const toTop = document.getElementById("toTop");
    const toTopBar = document.getElementById("toTopBar");
    const CIRC = 119.4;
    function onScroll() {
      if (!toTop) return;
      const y = window.scrollY || window.pageYOffset;
      toTop.classList.toggle("is-shown", y > 620);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (toTopBar) toTopBar.style.strokeDashoffset = String(CIRC * (1 - p));
    }
    if (toTop) {
      toTop.setAttribute("aria-label", I18N.get("footer.backTop"));
      toTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
      });
    }

    /* --- H. Theme swap with view transition + flash --- */
    function withTransition(fn) {
      if (typeof document.startViewTransition === "function" && !reduced()) {
        document.startViewTransition(fn);
      } else {
        fn();
      }
    }
    function flash(el) {
      if (!el || reduced()) return;
      el.classList.remove("is-flash");
      void el.offsetWidth;
      el.classList.add("is-flash");
    }
    function flip(el) {
      if (!el || reduced()) return;
      el.classList.remove("is-swapping");
      void el.offsetWidth;
      el.classList.add("is-swapping");
    }

    /* --- I. Reveal hook --- */
    function onReveal(el) {
      if (!el) return;
      if (el.hasAttribute("data-scramble") && !played.has(el)) play(el);
      el.querySelectorAll("[data-scramble]").forEach((n) => {
        if (!played.has(n)) play(n);
      });
      el.querySelectorAll(".count").forEach(countUp);
      if (el.classList.contains("count")) countUp(el);
    }

    function init() {
      document.querySelectorAll("[data-tilt]").forEach(attachTilt);
      document.querySelectorAll("[data-magnetic]").forEach(attachMagnet);
      attachCursor();
      // Scroll and resize are driven from the main onScroll() handler below
      onScroll();

      // Hero name decodes on first paint
      const heroName = document.querySelector(".hero__name[data-scramble]");
      if (heroName) { setTarget(heroName, heroName.textContent.trim()); play(heroName); }

      runTerminal();
    }

    return {
      init, onScroll, onReveal, play, setTarget, syncTargets,
      withTransition, flash, flip, reduced, showAllLines
    };
  })();

  /* ---------------------------------------------------------
     2. ELEMENTS
  --------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const navLinks = document.getElementById("navLinks");
  const burger = document.getElementById("burger");
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const langCode = document.getElementById("langCode");
  const progress = document.querySelector("#scrollProgress span");
  const anchors = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navItems = Array.from(document.querySelectorAll(".nav__link"));
  const contactForm = document.getElementById("contactForm");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const themeColorMeta = document.getElementById("themeColorMeta");
  const toastEl = document.getElementById("toast");
  const toTop = document.getElementById("toTop");

  let toastTimer = 0;
  function showToast(msg) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2600);
  }

  /* ---------------------------------------------------------
     3. THEME (dark default)
  --------------------------------------------------------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "light" ? "#f5f7fb" : "#080a0f");
    }
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? I18N.get("aria.themeDark") : I18N.get("aria.themeLight")
    );
    try { localStorage.setItem(STORE.theme, theme); } catch (e) {}
  }

  const storedTheme = (() => {
    try { return localStorage.getItem(STORE.theme); } catch (e) { return null; }
  })();

  applyTheme(storedTheme === "light" ? "light" : "dark");

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    Motion.withTransition(() => applyTheme(next));
    Motion.flash(themeToggle);
  });

  /* ---------------------------------------------------------
     4. LANGUAGE (English default) + RTL support
  --------------------------------------------------------- */
  function translate(lang) {
    const dict = I18N[lang];
    const isAr = lang === "ar";

    root.setAttribute("lang", isAr ? "ar" : "en");
    root.setAttribute("dir", isAr ? "rtl" : "ltr");
    document.title = isAr
      ? "محمد أحمد سيد عبد العظيم — طالب أمن سيبراني"
      : "Mohammed AbdAlazim — Cybersecurity Student";

    // Text nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      let value = dict[key];
      if (key === "footer.copyright") value = value.replace("{year}", new Date().getFullYear());
      el.textContent = value;
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.getAttribute("data-i18n-ph");
      if (key in dict) el.setAttribute("placeholder", dict[key]);
    });

    // Language button label
    if (langCode) langCode.textContent = isAr ? "AR" : "EN";
    langToggle.setAttribute("aria-label", dict["aria.lang"]);
    langToggle.setAttribute("title", "EN / AR");

    // Accessibility labels
    themeToggle.setAttribute(
      "aria-label",
      root.getAttribute("data-theme") === "dark" ? dict["aria.themeDark"] : dict["aria.themeLight"]
    );
    burger.setAttribute("aria-label", navLinks.classList.contains("is-open") ? dict["aria.close"] : dict["aria.menu"]);
    if (copyEmailBtn) {
      copyEmailBtn.setAttribute("aria-label", dict["contact.copyEmail"]);
      copyEmailBtn.setAttribute("title", dict["contact.copyEmail"]);
    }

    // Decode-in for section tags + flip the language badge
    Motion.syncTargets();
    Motion.flip(langCode);

    if (toTop) toTop.setAttribute("aria-label", dict["footer.backTop"]);

    try { localStorage.setItem(STORE.lang, lang); } catch (e) {}
  }

  const storedLang = (() => {
    try { return localStorage.getItem(STORE.lang); } catch (e) { return null; }
  })();

  translate(storedLang === "ar" ? "ar" : "en");

  langToggle.addEventListener("click", () => {
    const next = root.getAttribute("lang") === "ar" ? "en" : "ar";
    Motion.flash(langToggle);
    if (!Motion.reduced()) {
      document.body.classList.add("is-translating");
      setTimeout(() => document.body.classList.remove("is-translating"), 190);
    }
    translate(next);
  });

  /* ---------------------------------------------------------
     5. MOBILE NAVIGATION
  --------------------------------------------------------- */
  function closeMenu() {
    navLinks.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", I18N.get("aria.menu"));
    document.body.style.removeProperty("overflow");
  }

  burger.addEventListener("click", () => {
    const open = !navLinks.classList.contains("is-open");
    navLinks.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? I18N.get("aria.close") : I18N.get("aria.menu"));
    document.body.style.overflow = open ? "hidden" : "";
  });

  document.addEventListener("click", (e) => {
    if (!navLinks.classList.contains("is-open")) return;
    if (e.target.closest(".nav__links") || e.target.closest(".burger")) return;
    closeMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("is-open")) closeMenu();
  });

  /* ---------------------------------------------------------
     6. SMOOTH ANCHOR SCROLLING
     (CSS handles it; JS adds offset-aware fallback + closes menu)
  --------------------------------------------------------- */
  anchors.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      const offset = header.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: top < 0 ? 0 : top, behavior: reduced ? "auto" : "smooth" });
      history.replaceState(null, "", href);
    });
  });

  /* ---------------------------------------------------------
     7. HEADER STATE + SCROLL PROGRESS + ACTIVE LINK
  --------------------------------------------------------- */
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 10);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

    // active section
    const probe = y + header.offsetHeight + 90;
    let currentId = sections.length ? sections[0].id : null;
    sections.forEach((sec) => {
      if (sec.offsetTop <= probe) currentId = sec.id;
    });
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      currentId = sections.length ? sections[sections.length - 1].id : currentId;
    }
    navItems.forEach((item) => {
      const active = item.getAttribute("href") === "#" + currentId;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "location");
      else item.removeAttribute("aria-current");
    });

    Motion.onScroll();
  }

  let rafPending = false;
  window.addEventListener("scroll", () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => { onScroll(); rafPending = false; });
  }, { passive: true });

  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------------------------------------------------------
     8. SCROLL REVEAL ANIMATIONS
  --------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  function revealNow(el) {
    const delay = parseInt(el.getAttribute("data-delay") || "0", 10);
    el.style.transitionDelay = delay * 90 + "ms";
    el.classList.add("is-visible");
    Motion.onReveal(el);
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealNow(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach(revealNow);
  }

  /* ---------------------------------------------------------
     8.5 COPY EMAIL BUTTON
  --------------------------------------------------------- */
  if (copyEmailBtn) {
    let copyTimer = 0;
    const writeClipboard = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (!ok) throw new Error("Copy failed");
    };

    copyEmailBtn.addEventListener("click", async () => {
      const value = copyEmailBtn.getAttribute("data-copy") || CONTACT_EMAIL;
      try {
        await writeClipboard(value);
        copyEmailBtn.classList.add("is-copied");
        showToast(I18N.get("contact.copied"));
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => copyEmailBtn.classList.remove("is-copied"), 2000);
      } catch (e) {
        showToast(I18N.get("contact.copyFailed"));
      }
    });
  }

  /* ---------------------------------------------------------
     9. CONTACT FORM (HTML only — no backend)
  --------------------------------------------------------- */
  if (contactForm) {
    // The existing helper note doubles as the validation / status line
    const note = contactForm.querySelector(".form-note");
    const name = contactForm.querySelector("#cfName");
    const email = contactForm.querySelector("#cfEmail");
    const message = contactForm.querySelector("#cfMessage");
    const requiredFields = [name, email, message];

    const isFieldValid = (field) =>
      field.value.trim().length > 0 &&
      (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()));

    requiredFields.forEach((field) => {
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true" && isFieldValid(field)) {
          field.removeAttribute("aria-invalid");
          if (requiredFields.every(isFieldValid) && note.classList.contains("is-error")) {
            note.classList.remove("is-error");
            note.textContent = I18N.get("contact.formNote");
          }
        }
      });
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let firstInvalid = null;
      requiredFields.forEach((field) => {
        const ok = isFieldValid(field);
        if (ok) {
          field.removeAttribute("aria-invalid");
        } else {
          field.setAttribute("aria-invalid", "true");
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (firstInvalid) {
        note.classList.remove("is-success");
        note.classList.add("is-error");
        note.textContent = I18N.get("contact.invalid");
        if (!Motion.reduced()) {
          contactForm.classList.remove("is-shake");
          void contactForm.offsetWidth;
          contactForm.classList.add("is-shake");
        }
        firstInvalid.focus();
        return;
      }

      const subject = contactForm.querySelector("#cfSubject").value.trim();
      const body =
        `${I18N.get("contact.nameLabel")}: ${name.value.trim()}\n` +
        `${I18N.get("contact.emailLabel")}: ${email.value.trim()}\n\n` +
        message.value.trim();

      note.classList.remove("is-error");
      note.classList.add("is-success");
      note.textContent = I18N.get("contact.success");

      // Keep the user's input intact in case no default email client is configured
      window.location.href =
        `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject || "Portfolio contact")}` +
        `&body=${encodeURIComponent(body)}`;
    });
  }

  /* ---------------------------------------------------------
     10. INIT
  --------------------------------------------------------- */
  onScroll();
  Motion.init();

  // If the visitor prefers reduced motion, settle everything instantly
  if (Motion.reduced()) Motion.showAllLines();
})();
