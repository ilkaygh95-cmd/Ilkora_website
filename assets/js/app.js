/* ==========================================================================
   ILKORA — Digital Design & Creative Studio
   Vanilla JavaScript Application (Zero dependencies, zero build step)
   - Persian RTL default with full English LTR switching (persisted)
   - Dark mode default with Light mode switching (persisted)
   - Complete verbatim Stitch content across all pages
   - Portfolio rendering, Project Details Modal, Login Gate & Contact Form
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_LANG = "ilkora_lang";
  var STORAGE_THEME = "ilkora_theme";
  var STUDIO_EMAIL = "ilkaygh95@gmail.com";

  var ARROW_RIGHT_SVG =
    '<svg class="icon icon-directional" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  var SUN_SVG =
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  var MOON_SVG =
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  var PROJECTS = [
    {
      id: "monolith-editorial",
      image: "assets/images/study-editorial-platform.jpg",
      subject: "Website Design & Development",
      en: {
        title: "Monolith Editorial Platform",
        category: "Conceptual Study • Web Architecture",
        badge: "Conceptual Placeholder",
        desc: "A quiet, typography-led publishing platform designed for independent cultural journals and long-form reading.",
        details:
          "Conceptual studio exploration demonstrating how generous negative space, disciplined serif/sans pairing, and subtle frosted glass navigation support distraction-free reading across desktop and mobile."
      },
      fa: {
        title: "پلتفرم تحریریه مونولیت",
        category: "مطالعه مفهومی • معماری وب",
        badge: "نمونه مفهومی",
        desc: "یک پلتفرم نشر دیجیتال آرام و تایپوگرافی‌محور برای نشریات مستقل و مطالعه متون بلند.",
        details:
          "پژوهش مفهومی استودیو که نشان می‌دهد چگونه فضای خالی حساب‌شده، ترکیب دقیق فونت و ناوبری شیشه‌ای ملایم تجربه‌ای خوانا و بدون حواس‌پرتی را در دسکتاپ و موبایل فراهم می‌کند."
      }
    },
    {
      id: "atelier-identity",
      image: "assets/images/study-creative-identity.jpg",
      subject: "Personal Digital Presence",
      en: {
        title: "Vespera Personal Presence",
        category: "Conceptual Study • Personal Identity",
        badge: "Conceptual Placeholder",
        desc: "An understated digital portfolio and inquiry hub tailored for independent architects and creative directors.",
        details:
          "Conceptual study exploring modular case-study presentation, restrained burgundy interaction cues, and bilingual layout parity for independent practitioners."
      },
      fa: {
        title: "هویت دیجیتال وسپرا",
        category: "مطالعه مفهومی • پرسونال برندینگ",
        badge: "نمونه مفهومی",
        desc: "یک پورتفولیو و پایگاه ارتباطی مینیمال طراحی‌شده برای معماران مستقل و مدیران خلاقیت.",
        details:
          "مطالعه مفهومی برای نمایش ماژولار پروژه‌ها، جزئیات تعاملی زرشکی تیره و هم‌ترازی دو زبانه برای متخصصان مستقل."
      }
    },
    {
      id: "kinetix-system",
      image: "assets/images/study-interactive-system.jpg",
      subject: "Creative Digital Experiences",
      en: {
        title: "Aetheris Digital System",
        category: "Conceptual Study • Creative Tech",
        badge: "Conceptual Placeholder",
        desc: "A modern interactive product showcase pairing matte dark surfaces with tactile frosted-glass controls.",
        details:
          "Conceptual technology experience balancing performance, accessible contrast, and refined geometric structure for emerging digital ventures."
      },
      fa: {
        title: "سیستم دیجیتال اتریس",
        category: "مطالعه مفهومی • فناوری خلاقانه",
        badge: "نمونه مفهومی",
        desc: "ویترین تعاملی مدرن با ترکیب سطوح مات تیره و کنترل‌های شیشه‌ای مات.",
        details:
          "تجربه مفهومی فناوری که تعادل میان سرعت، کنتراست استاندارد و ساختار هندسی دقیق را برای کسب‌وکارهای دیجیتال به نمایش می‌گذارد."
      }
    }
  ];

  var I18N = {
    en: {
      page_title_studio: "ILKORA — Digital Design & Creative Studio",
      page_title_gate: "ILKORA — Welcome & Studio Access",
      page_title_about: "About — ILKORA Studio",
      page_title_services: "Services — ILKORA Studio",
      page_title_projects: "Projects — ILKORA Studio",
      page_title_contact: "Contact — ILKORA Studio",

      nav_home: "Home",
      nav_about: "About",
      nav_services: "Services",
      nav_projects: "Projects",
      nav_contact: "Contact",
      nav_portal: "Invitation",

      gate_label: "00 / Gate",
      letter_greeting: "Hey, welcome!",
      letter_line_1: "Everything starts with an idea.",
      letter_line_2: "Let's see what we can create.",
      enter_studio: "Enter ILKORA Studio",
      client_access_btn: "Studio Sign In",
      login_kicker: "Client & Collaborator Access",
      login_title: "Sign in to ILKORA",
      login_email: "Email",
      login_pass: "Access Key",
      login_submit: "Continue",

      hero_headline:
        "Designing Digital Experiences.<br>Building Meaningful Connections.",
      hero_subtext:
        "We bring ideas to life through thoughtful design, modern technology and digital solutions.",
      hero_cta_work: "Explore Our Work",
      hero_cta_connect: "Let's Connect",
      hero_card_kicker: "Independent Studio",
      hero_card_body:
        "Digital design, modern web architecture, and purposeful identity systems crafted for businesses, creators, and independent professionals.",
      hero_stat_1_label: "Focus",
      hero_stat_1_val: "Design & Tech",
      hero_stat_2_label: "Languages",
      hero_stat_2_val: "EN / فارسی",

      about_kicker: "Philosophy",
      about_title: "Thoughtful Ideas, Built to Endure",
      about_p1:
        "At ILKORA, we believe great digital experiences begin with thoughtful ideas.",
      about_p2:
        "We combine creative thinking, purposeful design and technology to create digital experiences that are both meaningful and functional.",
      about_p3:
        "Our approach focuses on understanding people, solving problems and building digital identities that stand out.",

      services_kicker: "Capabilities",
      services_title: "Studio Services",
      services_subtitle:
        "Focused digital craft tailored for businesses, creators, and independent professionals.",
      srv_1_num: "01",
      srv_1_title: "Website Design & Development",
      srv_1_desc:
        "Design and develop modern, responsive websites tailored to individual business needs.",
      srv_1_cta: "Start a Web Project",
      srv_2_num: "02",
      srv_2_title: "Business Digital Solutions",
      srv_2_desc:
        "Help businesses establish and improve their digital presence through practical and creative digital solutions.",
      srv_2_cta: "Explore Business Solutions",
      srv_3_num: "03",
      srv_3_title: "Personal Digital Presence",
      srv_3_desc:
        "Create professional online identities for freelancers, creators and independent professionals.",
      srv_3_cta: "Build Your Presence",
      srv_4_num: "04",
      srv_4_title: "Creative Digital Experiences",
      srv_4_desc:
        "Develop visually engaging and functional digital experiences that combine creativity and technology.",
      srv_4_cta: "Discuss a Concept",

      work_kicker: "Selected Work",
      work_title: "Conceptual Studio Studies",
      work_subtitle:
        "Conceptual directions demonstrating ILKORA's approach to typography, interaction, and digital architecture.",
      view_details: "View Concept Details",
      modal_cta: "Discuss a Similar Direction",

      process_kicker: "Methodology",
      process_title: "Our Process",
      proc_1_num: "01",
      proc_1_title: "Discovery",
      proc_1_desc: "Understanding the client's needs, goals and vision.",
      proc_2_num: "02",
      proc_2_title: "Strategy",
      proc_2_desc: "Planning the direction and defining the right solution.",
      proc_3_num: "03",
      proc_3_title: "Design",
      proc_3_desc: "Creating a thoughtful and distinctive visual experience.",
      proc_4_num: "04",
      proc_4_title: "Development",
      proc_4_desc:
        "Turning the approved design into a functional digital product.",
      proc_5_num: "05",
      proc_5_title: "Delivery",
      proc_5_desc: "Final review, refinement and project handover.",

      contact_kicker: "Connect",
      contact_title: "Let's Create Something Meaningful.",
      contact_subtext:
        "Have a project in mind or looking for a digital partner? Let's connect and explore what's possible.",
      contact_email_label: "Direct Email",
      contact_linkedin_label: "LinkedIn",
      contact_linkedin_val: "Selma Ghoreishi",
      form_name: "Name",
      form_email: "Email",
      form_subject: "Subject / Project Type",
      form_message: "Message",
      form_submit: "Send Inquiry",
      opt_web: "Website Design & Development",
      opt_business: "Business Digital Solutions",
      opt_personal: "Personal Digital Presence",
      opt_creative: "Creative Digital Experiences",
      opt_general: "General Inquiry",
      ph_name: "Your full name",
      ph_email: "you@domain.com",
      ph_message: "Tell us about your project, timeline, and goals...",
      ph_pass: "••••••••",

      footer_desc:
        "An independent digital design and creative technology studio crafting thoughtful, functional digital identities.",
      footer_nav_heading: "Navigation",
      footer_srv_heading: "Services",
      footer_connect_heading: "Connect",
      footer_copy: "© 2026 ILKORA Studio. All rights reserved.",
      footer_note: "Independent Digital Design & Creative Studio"
    },
    fa: {
      page_title_studio: "ILKORA — استودیو طراحی دیجیتال و خلاقیت",
      page_title_gate: "ILKORA — خوش‌آمدگویی و دسترسی استودیو",
      page_title_about: "درباره ما — استودیو ILKORA",
      page_title_services: "خدمات — استودیو ILKORA",
      page_title_projects: "پروژه‌ها — استودیو ILKORA",
      page_title_contact: "تماس — استودیو ILKORA",

      nav_home: "خانه",
      nav_about: "درباره ما",
      nav_services: "خدمات",
      nav_projects: "پروژه‌ها",
      nav_contact: "تماس",
      nav_portal: "دعوت‌نامه",

      gate_label: "۰۰ / ورودی",
      letter_greeting: "سلام، خوش آمدید!",
      letter_line_1: "همه‌چیز از یک ایده آغاز می‌شود.",
      letter_line_2: "بیایید ببینیم چه می‌توانیم خلق کنیم.",
      enter_studio: "ورود به استودیو ILKORA",
      client_access_btn: "ورود همکاران",
      login_kicker: "دسترسی کارفرما و همکاران",
      login_title: "ورود به ILKORA",
      login_email: "ایمیل",
      login_pass: "کلید دسترسی",
      login_submit: "ادامه",

      hero_headline:
        "طراحی تجربه‌های دیجیتال.<br>ساخت ارتباطات معنادار.",
      hero_subtext:
        "ما ایده‌ها را از طریق طراحی هدفمند، فناوری مدرن و راهکارهای دیجیتال به واقعیت تبدیل می‌کنیم.",
      hero_cta_work: "مشاهده آثار",
      hero_cta_connect: "شروع گفتگو",
      hero_card_kicker: "استودیو مستقل",
      hero_card_body:
        "طراحی دیجیتال، معماری مدرن وب و سیستم‌های هویت بصری هدفمند برای کسب‌وکارها، خالقان محتوا و متخصصان مستقل.",
      hero_stat_1_label: "تمرکز",
      hero_stat_1_val: "طراحی و فناوری",
      hero_stat_2_label: "زبان‌ها",
      hero_stat_2_val: "EN / فارسی",

      about_kicker: "فلسفه ما",
      about_title: "ایده‌های اندیشیده، ساخته برای ماندگاری",
      about_p1:
        "در ILKORA، ما باور داریم تجربه‌های دیجیتال بزرگ از ایده‌های حساب‌شده آغاز می‌شوند.",
      about_p2:
        "ما تفکر خلاقانه، طراحی هدفمند و فناوری را ترکیب می‌کنیم تا تجربه‌های دیجیتالی معنادار و کاربردی بسازیم.",
      about_p3:
        "رویکرد ما بر درک انسان‌ها، حل مسائل و ساخت هویت‌های دیجیتال متمایز متمرکز است.",

      services_kicker: "توانمندی‌ها",
      services_title: "خدمات استودیو",
      services_subtitle:
        "طراحی و توسعه دیجیتال متمرکز برای کسب‌وکارها، خالقان محتوا و متخصصان مستقل.",
      srv_1_num: "۰۱",
      srv_1_title: "طراحی و توسعه وب‌سایت",
      srv_1_desc:
        "طراحی و توسعه وب‌سایت‌های مدرن و واکنش‌گرا متناسب با نیازهای اختصاصی هر کسب‌وکار.",
      srv_1_cta: "شروع پروژه وب",
      srv_2_num: "۰۲",
      srv_2_title: "راهکارهای دیجیتال کسب‌وکار",
      srv_2_desc:
        "کمک به کسب‌وکارها برای ایجاد و ارتقای حضور دیجیتال از طریق راهکارهای خلاقانه و کاربردی.",
      srv_2_cta: "بررسی راهکارها",
      srv_3_num: "۰۳",
      srv_3_title: "حضور دیجیتال شخصی",
      srv_3_desc:
        "خلق هویت آنلاین حرفه‌ای برای فریلنسرها، خالقان اثر و متخصصان مستقل.",
      srv_3_cta: "ساخت هویت شخصی",
      srv_4_num: "۰۴",
      srv_4_title: "تجربه‌های خلاقانه دیجیتال",
      srv_4_desc:
        "توسعه تجربه‌های دیجیتال چشم‌نواز و کاربردی با ترکیب خلاقیت و فناوری.",
      srv_4_cta: "گفتگو درباره ایده",

      work_kicker: "آثار برگزیده",
      work_title: "مطالعات مفهومی استودیو",
      work_subtitle:
        "نمونه‌های مفهومی که رویکرد ILKORA به تایپوگرافی، تعامل و معماری دیجیتال را نمایش می‌دهند.",
      view_details: "مشاهده جزئیات کانسپت",
      modal_cta: "گفتگو درباره مسیر مشابه",

      process_kicker: "روش کار",
      process_title: "فرآیند ما",
      proc_1_num: "۰۱",
      proc_1_title: "کشف و شناخت",
      proc_1_desc: "درک نیازها، اهداف و چشم‌انداز کارفرما.",
      proc_2_num: "۰۲",
      proc_2_title: "استراتژی",
      proc_2_desc: "برنامه‌ریزی مسیر و تعریف راهکار مناسب.",
      proc_3_num: "۰۳",
      proc_3_title: "طراحی",
      proc_3_desc: "خلق یک تجربه بصری دقیق و متمایز.",
      proc_4_num: "۰۴",
      proc_4_title: "توسعه",
      proc_4_desc: "تبدیل طراحی تاییدشده به یک محصول دیجیتال کاربردی.",
      proc_5_num: "۰۵",
      proc_5_title: "تحویل",
      proc_5_desc: "بازبینی نهایی، ظریف‌کاری و تحویل پروژه.",

      contact_kicker: "ارتباط",
      contact_title: "بیایید چیزی معنادار بسازیم.",
      contact_subtext:
        "پروژه‌ای در ذهن دارید یا به دنبال یک شریک دیجیتال هستید؟ بیایید گفتگو کنیم و امکانات را بررسی کنیم.",
      contact_email_label: "ایمیل مستقیم",
      contact_linkedin_label: "لینکدین",
      contact_linkedin_val: "سلما قریشی",
      form_name: "نام",
      form_email: "ایمیل",
      form_subject: "موضوع / نوع پروژه",
      form_message: "پیام",
      form_submit: "ارسال درخواست",
      opt_web: "طراحی و توسعه وب‌سایت",
      opt_business: "راهکارهای دیجیتال کسب‌وکار",
      opt_personal: "حضور دیجیتال شخصی",
      opt_creative: "تجربه‌های خلاقانه دیجیتال",
      opt_general: "پرسش عمومی",
      ph_name: "نام و نام خانوادگی شما",
      ph_email: "you@domain.com",
      ph_message: "درباره پروژه، زمان‌بندی و اهداف خود بنویسید...",
      ph_pass: "••••••••",

      footer_desc:
        "یک استودیو مستقل طراحی دیجیتال و فناوری خلاق که هویت‌های دیجیتال کاربردی و معنادار می‌سازد.",
      footer_nav_heading: "ناوبری",
      footer_srv_heading: "خدمات",
      footer_connect_heading: "ارتباط",
      footer_copy: "© ۲۰۲۶ استودیو ILKORA. تمامی حقوق محفوظ است.",
      footer_note: "استودیو مستقل طراحی دیجیتال و خلاقیت"
    }
  };

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_LANG);
      return saved === "en" || saved === "fa" ? saved : "fa";
    } catch (e) {
      return "fa";
    }
  }

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_THEME);
      return saved === "light" || saved === "dark" ? saved : "dark";
    } catch (e) {
      return "dark";
    }
  }

  var currentLang = getSavedLang();
  var currentTheme = getSavedTheme();
  var activeModalProject = null;

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", currentTheme === "dark");
    var iconWrap = document.getElementById("theme-icon");
    if (iconWrap) {
      iconWrap.innerHTML = currentTheme === "dark" ? SUN_SVG : MOON_SVG;
    }
    try {
      localStorage.setItem(STORAGE_THEME, currentTheme);
    } catch (e) {
      /* storage optional */
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "fa";
    var html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === "fa" ? "rtl" : "ltr";

    var langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = currentLang === "fa" ? "EN" : "FA";
    }

    var dict = I18N[currentLang];
    var pageKey = document.body.getAttribute("data-page-title-key");
    if (pageKey && dict[pageKey]) {
      document.title = dict[pageKey];
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (key === "hero_headline") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    }

    var phNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < phNodes.length; j++) {
      var pEl = phNodes[j];
      var pKey = pEl.getAttribute("data-i18n-placeholder");
      if (dict[pKey] !== undefined) {
        pEl.setAttribute("placeholder", dict[pKey]);
      }
    }

    renderPortfolio();
    if (activeModalProject) {
      populateModal(activeModalProject);
    }

    try {
      localStorage.setItem(STORAGE_LANG, currentLang);
    } catch (e) {
      /* storage optional */
    }
  }

  function renderPortfolio() {
    var grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    var ctaText = I18N[currentLang].view_details;
    grid.innerHTML = PROJECTS.map(function (p) {
      var t = p[currentLang];
      return (
        '<article class="project-card matte-burgundy-glass matte-burgundy-glass-hover">' +
        '<div>' +
        '<div class="project-media">' +
        '<img src="' +
        p.image +
        '" alt="' +
        t.title +
        '" loading="lazy">' +
        '<span class="project-badge">' +
        t.badge +
        "</span>" +
        "</div>" +
        '<div class="project-body">' +
        '<span class="text-label-sm project-category">' +
        t.category +
        "</span>" +
        '<h3 class="text-title-lg">' +
        t.title +
        "</h3>" +
        '<p class="text-body-md muted">' +
        t.desc +
        "</p>" +
        "</div>" +
        "</div>" +
        '<div class="project-footer">' +
        '<button type="button" class="text-action" data-open-project="' +
        p.id +
        '">' +
        "<span>" +
        ctaText +
        "</span>" +
        ARROW_RIGHT_SVG +
        "</button>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    var btns = grid.querySelectorAll("[data-open-project]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var id = this.getAttribute("data-open-project");
        openProjectModal(id);
      });
    }
  }

  function populateModal(project) {
    var t = project[currentLang];
    var cat = document.getElementById("modal-category");
    var title = document.getElementById("modal-title");
    var img = document.getElementById("modal-image");
    var details = document.getElementById("modal-details");
    if (cat) cat.textContent = t.category;
    if (title) title.textContent = t.title;
    if (img) {
      img.src = project.image;
      img.alt = t.title;
    }
    if (details) details.textContent = t.details;
  }

  function openProjectModal(id) {
    var project = null;
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].id === id) {
        project = PROJECTS[i];
        break;
      }
    }
    if (!project) return;
    activeModalProject = project;
    populateModal(project);
    var modal = document.getElementById("project-modal");
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeProjectModal() {
    var modal = document.getElementById("project-modal");
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
    activeModalProject = null;
  }

  function selectSubject(value) {
    var sel = document.getElementById("form-subject-input");
    if (sel && value) {
      sel.value = value;
    }
  }

  function inquireFromModal() {
    var targetSubject = activeModalProject
      ? activeModalProject.subject
      : "Creative Digital Experiences";
    closeProjectModal();
    var contactSection = document.getElementById("contact");
    if (contactSection) {
      selectSubject(targetSubject);
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href =
        "contact.html?subject=" + encodeURIComponent(targetSubject);
    }
  }

  function toggleMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    if (menu) menu.hidden = !menu.hidden;
  }

  function closeMobileMenu() {
    var menu = document.getElementById("mobile-menu");
    if (menu) menu.hidden = true;
  }

  function toggleLoginPanel() {
    var panel = document.getElementById("login-panel");
    if (!panel) return;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      var emailInput = panel.querySelector('input[type="email"]');
      if (emailInput) emailInput.focus();
    }
  }

  function applyQuerySubject() {
    try {
      var params = new URLSearchParams(window.location.search);
      var subject = params.get("subject");
      if (subject) {
        selectSubject(subject);
      }
    } catch (e) {
      /* ignore URLSearchParams errors */
    }
  }

  function wireEvents() {
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(currentLang === "fa" ? "en" : "fa");
      });
    }

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }

    var menuBtn = document.getElementById("mobile-menu-btn");
    if (menuBtn) {
      menuBtn.addEventListener("click", toggleMobileMenu);
    }

    var mobileLinks = document.querySelectorAll("#mobile-menu a");
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener("click", closeMobileMenu);
    }

    var subjectTriggers = document.querySelectorAll("[data-select-subject]");
    for (var j = 0; j < subjectTriggers.length; j++) {
      subjectTriggers[j].addEventListener("click", function () {
        var val = this.getAttribute("data-select-subject");
        if (val) selectSubject(val);
      });
    }

    var modal = document.getElementById("project-modal");
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeProjectModal();
      });
    }

    var modalCloseBtn = document.getElementById("modal-close-btn");
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    var modalCtaBtn = document.getElementById("modal-cta-btn");
    if (modalCtaBtn) {
      modalCtaBtn.addEventListener("click", inquireFromModal);
    }

    var loginToggleBtns = document.querySelectorAll("[data-toggle-login]");
    for (var k = 0; k < loginToggleBtns.length; k++) {
      loginToggleBtns[k].addEventListener("click", toggleLoginPanel);
    }

    var loginForm = document.getElementById("studio-login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var feedback = document.getElementById("login-feedback");
        if (!feedback) return;
        feedback.className = "feedback feedback-welcome";
        feedback.innerHTML =
          currentLang === "fa"
            ? 'خوش آمدید — <a href="index.html">ورود به استودیو ILKORA</a>'
            : 'Welcome — <a href="index.html">Continue to ILKORA Studio</a>';
        feedback.hidden = false;
      });
    }

    var contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        var btn = document.getElementById("form-submit-btn");
        var feedback = document.getElementById("form-feedback");
        var name = document.getElementById("form-name-input").value.trim();
        var email = document.getElementById("form-email-input").value.trim();
        var subject = document.getElementById("form-subject-input").value;
        var message = document.getElementById("form-message-input").value.trim();

        if (btn) btn.disabled = true;
        if (feedback) feedback.hidden = true;

        try {
          var res = await fetch(
            "https://formsubmit.co/ajax/" + STUDIO_EMAIL,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
              },
              body: JSON.stringify({
                name: name,
                email: email,
                _subject: "[ILKORA Inquiry] " + subject,
                message: message
              })
            }
          );
          if (!res.ok) throw new Error("Request failed");
          if (feedback) {
            feedback.className = "feedback feedback-success";
            feedback.textContent =
              currentLang === "fa"
                ? "پیام شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم."
                : "Thank you. Your inquiry has been sent and we will respond shortly.";
            feedback.hidden = false;
          }
          contactForm.reset();
        } catch (err) {
          if (feedback) {
            feedback.className = "feedback feedback-error";
            feedback.innerHTML =
              currentLang === "fa"
                ? 'ارسال فرم در این محیط امکان‌پذیر نشد. لطفاً مستقیماً به <a href="mailto:' +
                  STUDIO_EMAIL +
                  '">' +
                  STUDIO_EMAIL +
                  "</a> ایمیل بزنید."
                : 'Unable to submit right now. Please email us directly at <a href="mailto:' +
                  STUDIO_EMAIL +
                  '">' +
                  STUDIO_EMAIL +
                  "</a>.";
            feedback.hidden = false;
          }
        } finally {
          if (btn) btn.disabled = false;
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeProjectModal();
        closeMobileMenu();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    applyQuerySubject();
    wireEvents();
  });
})();
