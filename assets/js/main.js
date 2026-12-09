/* ============================================================
   Farhan Ahmed — Digital Marketer Portfolio Website
   Designed & developed by srmsami.fl
   File: assets/js/main.js  (Vanilla JavaScript, no dependencies)
   ============================================================ */
(function () {
  "use strict";

  /* Arm reveal animations only when JS is active; content stays visible without JS */
  document.body.classList.add("js-reveal");

  /* ---------- Current year in footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Sticky navbar shadow on scroll ---------- */
  var navbar = document.querySelector(".navbar");
  function onScrollNav() {
    if (!navbar) return;
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- Active nav link by current file ---------- */
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === page) link.classList.add("active");
  });

  /* ---------- Close mobile menu after click ---------- */
  var navCollapse = document.getElementById("mainNav");
  document.querySelectorAll(".navbar .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
  /* Fail-safe: if the observer never fires (headless render, lazy context),
     make all content visible shortly after load instead of leaving it blank. */
  window.addEventListener("load", function () {
    setTimeout(function () {
      document.querySelectorAll(".reveal:not(.in)").forEach(function (el) { el.classList.add("in"); });
      counters.forEach(function (el) { if (!el.dataset.done) animateCount(el); });
    }, 900);
  });

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) { cObserver.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Skill bars ---------- */
  var skillFills = document.querySelectorAll(".skill-bar .fill");
  if ("IntersectionObserver" in window) {
    var sObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.getAttribute("data-width");
            sObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    skillFills.forEach(function (el) { sObserver.observe(el); });
  } else {
    skillFills.forEach(function (el) { el.style.width = el.getAttribute("data-width"); });
  }

  /* ---------- Portfolio filter ---------- */
  var filterBtns = document.querySelectorAll("[data-filter]");
  var projectCards = document.querySelectorAll("[data-category]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var filter = btn.getAttribute("data-filter");
      projectCards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;
        card.style.display = match ? "" : "none";
      });
    });
  });

  /* ---------- Missing image graceful fallback ---------- */
  function buildFallback(label) {
    var box = document.createElement("div");
    box.className = "img-ph";
    box.setAttribute("role", "img");
    box.innerHTML =
      '<div class="text-center"><i class="bi bi-image"></i><div class="fw-semibold">' +
      (label || "Farhan Ahmed") + "</div></div>";
    return box;
  }
  document.querySelectorAll("img[data-fb]").forEach(function (img) {
    function replace() {
      var ph = buildFallback(img.getAttribute("data-fb"));
      /* keep banner/background positioning classes on the placeholder */
      if (img.classList.contains("banner-bg") || img.classList.contains("bg")) {
        ph.className = "img-ph " + (img.classList.contains("banner-bg") ? "banner-bg" : "bg");
        ph.innerHTML = "";
      }
      img.parentNode.insertBefore(ph, img);
      img.style.display = "none";
    }
    img.addEventListener("error", replace);
    if (img.complete && img.naturalWidth === 0) replace();
  });

  /* ---------- Contact / appointment form -> WhatsApp ---------- */
  var contactForm = document.getElementById("appointmentForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      var g = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var lines = [
        "নমস্কার ফারহান ভাই,",
        "",
        "আমি একটি নতুন প্রজেক্ট / অ্যাপয়েন্টমেন্টের জন্য আপনার সাথে যোগাযোগ করছি।",
        "",
        "• নাম: " + g("cf-name"),
        "• ইমেইল: " + (g("cf-email") || "—"),
        "• ফোন: " + g("cf-phone"),
        "• সার্ভিস: " + g("cf-service"),
        "• বাজেট: " + (g("cf-budget") || "—"),
        "• পছন্দসই তারিখ: " + (g("cf-date") || "—"),
        "• বিস্তারিত: " + g("cf-message"),
        "",
        "অনুগ্রহ করে সময় দিয়ে উত্তর দিবেন। ধন্যবাদ।"
      ];
      var url = "https://wa.me/8801844690828?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
      var note = document.getElementById("formNote");
      if (note) {
        note.classList.remove("d-none");
        note.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      contactForm.reset();
    });
  }

  /* ---------- Back to top ---------- */
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 480) toTop.classList.add("show");
      else toTop.classList.remove("show");
    }, { passive: true });
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Year badge on WhatsApp link (decorative) ---------- */
  document.querySelectorAll("a[href^='https://wa.me/']").forEach(function (a) {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });
})();
