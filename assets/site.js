(() => {
  const page = document.body.dataset.page || "home";
  const navigation = [
    ["Home", "index.html", "home"],
    ["Features", "features.html", "features"],
    ["Pricing", "pricing.html", "pricing"],
    ["Support", "support.html", "support"],
    ["About", "about.html", "about"]
  ];

  const header = document.querySelector("#site-header");
  if (header) {
    const links = navigation.map(([label, href, key]) =>
      `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`
    ).join("");
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="Main Mailler home">
          <img src="assets/logo.svg" alt="" width="42" height="42">
          <span>Main Mailler</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
          <span class="toggle-label">Menu</span>
        </button>
        <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
          ${links}
          <a class="button" href="https://webmail.mainmailler.com/webmail/">Access Webmail</a>
        </nav>
      </div>`;
    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      toggle.querySelector(".toggle-label").textContent = open ? "Close" : "Menu";
    });
    header.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.querySelector(".toggle-label").textContent = "Menu";
        toggle.focus();
      }
    });
  }

  const footer = document.querySelector("#site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand footer-brand" href="index.html">
              <img src="assets/logo.svg" alt="" width="42" height="42">
              <span>Main Mailler</span>
            </a>
            <p>Professional email for clear, confident business communication.</p>
          </div>
          <nav class="footer-col" aria-label="Company">
            <h2>Company</h2><ul>
              <li><a href="about.html">About Us</a></li><li><a href="features.html">Features</a></li><li><a href="contact.html">Contact Us</a></li>
            </ul>
          </nav>
          <nav class="footer-col" aria-label="Resources">
            <h2>Resources</h2><ul>
              <li><a href="faq.html">FAQ</a></li><li><a href="support.html">Support</a></li><li><a href="status.html">Service Status</a></li>
            </ul>
          </nav>
          <nav class="footer-col" aria-label="Legal">
            <h2>Legal</h2><ul>
              <li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms of Service</a></li><li><a href="acceptable-use.html">Acceptable Use</a></li>
            </ul>
          </nav>
          <nav class="footer-col" aria-label="Account">
            <h2>Account</h2><ul>
              <li><a href="https://webmail.mainmailler.com/webmail/">Access Webmail</a></li>
            </ul>
          </nav>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} Main Mailler. All rights reserved.</p>
          <p>Professional email hosting for clear, confident business communication.</p>
        </div>
      </div>`;
  }

  document.querySelectorAll("[data-static-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const notice = form.querySelector("[data-form-notice]");
      if (notice) {
        notice.textContent = "This form is not connected and your message was not sent. Please check back after a verified contact method is published.";
        notice.setAttribute("role", "status");
      }
    });
  });

  const search = document.querySelector("#faq-search");
  if (search) {
    const items = [...document.querySelectorAll(".faq-item")];
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase();
      items.forEach(item => {
        item.hidden = !item.textContent.toLocaleLowerCase().includes(query);
      });
    });
  }
  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const answer = document.getElementById(button.getAttribute("aria-controls"));
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      answer.hidden = expanded;
      button.querySelector(".faq-indicator").textContent = expanded ? "+" : "−";
    });
  });
})();
