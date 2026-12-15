/* ==========================================================================
   main.js  --  small helpers for the site, plain JavaScript only.

   The site works without this file (all content is in the HTML). The script
   only adds a few conveniences:

     1. Light / dark button   (every page)
     2. Typing effect on logo (every page)
     3. Footer year           (every page)
     4. Back-to-top button    (every page)
     5. Publication filter    (research.html)
     6. Copy BibTeX button    (research.html)
     7. Contact form          (others.html)

   The <script> tag sits at the end of <body>, so the HTML already exists
   when this runs. Each block first checks if its element is on the current
   page, because all the pages share this one file.
   ========================================================================== */


/* ==== 1. Light / dark button ============================================
   theme.js (loaded in <head>) has already set data-bs-theme on <html>.
   Here the button flips it, remembers the choice, and keeps its own icon
   and label in step. The icon shows what you get when you click: a moon
   while the page is light, a sun while it is dark. */
var themeButton = document.getElementById("themeToggle");

function showTheme(theme) {
  var icon = themeButton.querySelector("i");
  var other = theme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-bs-theme", theme);

  icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon";
  themeButton.setAttribute("aria-label", "Switch to " + other + " mode");
}

if (themeButton) {
  showTheme(document.documentElement.getAttribute("data-bs-theme"));

  themeButton.addEventListener("click", function () {
    var now = document.documentElement.getAttribute("data-bs-theme");
    var next = now === "dark" ? "light" : "dark";

    showTheme(next);

    // same reason as in theme.js: storage may be blocked, that is fine,
    // the choice then just lasts until the page is left
    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      return;
    }
  });
}


/* ==== 2. Typing effect on the logo ======================================
   The full name is written in the HTML. I read it, empty the element and
   put it back one character at a time. The blinking bar is drawn by CSS
   (.is-typing / .is-done in style.css) and stops after a few blinks, so
   nothing keeps moving while someone reads the page. */
var brandText = document.getElementById("brandText");

if (brandText) {
  var fullName = brandText.textContent;
  var calmMode = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (calmMode) {
    // no animation wanted: just show the name
    brandText.classList.add("is-ready");
  } else {
    var typedCount = 0;

    brandText.textContent = "";
    brandText.classList.add("is-ready", "is-typing");

    var typeTimer = setInterval(function () {
      typedCount = typedCount + 1;
      brandText.textContent = fullName.slice(0, typedCount);

      if (typedCount === fullName.length) {
        clearInterval(typeTimer);
        brandText.classList.remove("is-typing");
        brandText.classList.add("is-done");
      }
    }, 90);
  }
}


/* ==== 3. Footer year ====================================================
   Writes the current year into <span id="year"> so I never have to update
   the copyright line by hand. */
var yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


/* ==== 4. Back-to-top button =============================================
   The button is hidden in the HTML. Show it once the visitor has scrolled
   down about one screen, hide it again near the top. */
var topButton = document.getElementById("backToTop");

if (topButton) {
  window.addEventListener("scroll", function () {
    topButton.hidden = window.scrollY < 600;
  });

  topButton.addEventListener("click", function () {
    // people who turned off animations get an instant jump instead
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}


/* ==== 5. Publication filter =============================================
   Each button has data-filter="conference" (or journal, preprint, all) and
   each paper has data-type="...". Clicking a button hides the papers whose
   type does not match. A year block with no visible paper is hidden too,
   so there are no empty "2025" headings left over. */
var filterButtons = document.querySelectorAll(".filter-btn");
var papers = document.querySelectorAll(".pub");
var yearGroups = document.querySelectorAll(".year-group");
var filterStatus = document.getElementById("filterStatus");

function filterPapers(type) {
  var shown = 0;

  papers.forEach(function (paper) {
    var match = type === "all" || paper.dataset.type === type;

    paper.hidden = !match;

    if (match) {
      shown = shown + 1;
    }
  });

  yearGroups.forEach(function (group) {
    var visiblePapers = group.querySelectorAll(".pub:not([hidden])");

    group.hidden = visiblePapers.length === 0;
  });

  // this paragraph has aria-live, so screen readers announce the new count
  if (filterStatus) {
    filterStatus.textContent = "Showing " + shown + " of " + papers.length + " publications.";
  }
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // move the "active" look (and aria-pressed) to the clicked button
    filterButtons.forEach(function (other) {
      other.classList.remove("is-active");
      other.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    filterPapers(button.dataset.filter);
  });
});

if (filterButtons.length > 0) {
  filterPapers("all");
}


/* ==== 6. Copy BibTeX ====================================================
   A copy button has data-copy="bib-1"; that is the id of the <pre> holding
   the BibTeX entry. The button text changes for 2 seconds as feedback. */
var copyButtons = document.querySelectorAll("[data-copy]");

copyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var source = document.getElementById(button.dataset.copy);

    if (!source || !navigator.clipboard) {
      return;   // very old browser: the text can still be selected by hand
    }

    navigator.clipboard.writeText(source.textContent.trim()).then(function () {
      var oldText = button.textContent;

      button.textContent = "Copied!";

      setTimeout(function () {
        button.textContent = oldText;
      }, 2000);
    });
  });
});


/* ==== 7. Contact form ===================================================
   GitHub Pages only serves static files, there is no server-side code that
   could receive a form (week 10: web server vs. what a static host does).
   So instead of posting the data, I build a "mailto:" link from the fields
   and open the visitor's own e-mail program with the message filled in. */
var contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    var status = document.getElementById("formStatus");

    event.preventDefault();

    // let the browser check "required" and the e-mail format first;
    // .was-validated is the Bootstrap class that shows the red hints
    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      status.textContent = "Please fill in the highlighted fields.";
      return;
    }

    var name = document.getElementById("contactName").value;
    var email = document.getElementById("contactEmail").value;
    var topic = document.getElementById("contactTopic").value;
    var message = document.getElementById("contactMessage").value;

    var subject = "[" + topic + "] Message from " + name;
    var body = message + "\n\n" + name + "\n" + email;

    // encodeURIComponent keeps spaces and line breaks intact inside a URL
    window.location.href = "mailto:" + contactForm.dataset.mailto +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    status.textContent = "Your e-mail program should open now. Thank you!";
  });

  contactForm.addEventListener("reset", function () {
    contactForm.classList.remove("was-validated");
    document.getElementById("formStatus").textContent = "";
  });
}
