/* Maharashtra Tube Corporation — Interactive SPA, Logo Loader, My Journey Timeline, RFQ Cart & Weight Calculator */

let currentSlide = 0;
let slideTimer = null;
let homeFilter = "all";
let homeSearch = "";
let homeVisibleCount = 6;
let loaderTimer = null;
let isFirstLoad = true;
let calcMode = "pipe";

const RFQ_KEY = "mtc_rfq_basket_v1";
let rfqItems = [];
try {
  rfqItems = JSON.parse(localStorage.getItem(RFQ_KEY) || "[]");
} catch {
  rfqItems = [];
}

const appRoot = document.getElementById("appRoot");
const mainNav = document.getElementById("mainNav");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const pageLoader = document.getElementById("pageLoader");
const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
const toastEl = document.getElementById("appToast");

mobileMenuBtn.addEventListener("click", () => mainNav.classList.toggle("open"));
function closeMobileNav() { mainNav.classList.remove("open"); }

/* ---------- Scroll Progress + Sticky Header + Timeline Spine Fill ---------- */
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;
  siteHeader.classList.toggle("scrolled", scrollTop > 18);

  // Grow vertical spine on My Journey page
  const spineWrap = document.getElementById("timelineWrap");
  const spineFill = document.getElementById("timelineSpineFill");
  if (spineWrap && spineFill) {
    const rect = spineWrap.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.65;
    const progress = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
    spineFill.style.height = `${progress * 100}%`;
  }
}, { passive: true });

/* ---------- Animated MTC Logo Loader ---------- */
function showLogoLoader(durationMs = 520, onMidSwap = null) {
  if (loaderTimer) clearTimeout(loaderTimer);
  pageLoader.classList.remove("hidden");
  if (onMidSwap) {
    setTimeout(() => {
      onMidSwap();
      setupScrollReveal();
    }, 180);
  }
  loaderTimer = setTimeout(() => {
    pageLoader.classList.add("hidden");
  }, durationMs);
}

/* ---------- Toast Notification ---------- */
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* ---------- Scroll Reveal Observer & Animated Counters ---------- */
let revealObserver = null;
function setupScrollReveal() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        if (entry.target.dataset.countTarget) animateCounter(entry.target);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal, [data-count-target]").forEach((el) => {
    revealObserver.observe(el);
  });
}

function animateCounter(el) {
  const target = parseInt(el.dataset.countTarget, 10);
  const suffix = el.dataset.countSuffix || "";
  const start = performance.now();
  const dur = 1100;
  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ---------- Router ---------- */
function setActiveNav(route) {
  document.querySelectorAll(".nav-link[data-nav]").forEach((el) => {
    const target = el.getAttribute("data-nav");
    const isMatch =
      target === route ||
      (route === "category" && target === "products") ||
      (route === "product" && target === "products");
    el.classList.toggle("active", isMatch);
  });
}

function navigate(page, param = "") {
  closeMobileNav();
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }

  const hash = param ? `#${page}/${param}` : `#${page}`;
  if (window.location.hash !== hash) {
    history.pushState(null, "", hash);
  }

  showLogoLoader(540, () => {
    renderRoute(page, param);
    if (page === "about" && param) {
      setTimeout(() => {
        const el = document.getElementById(param);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 280);
    } else if (page === "journey" && param) {
      setTimeout(() => {
        const el = document.getElementById(param);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 280);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  });
}

function renderRoute(page, param = "") {
  setActiveNav(page);
  if (page === "about") renderAbout();
  else if (page === "journey") renderJourney();
  else if (page === "products") renderProductsOverview();
  else if (page === "category") renderCategory(param || "ms-pipes");
  else if (page === "product") renderProductDetail(param || "black-pipes");
  else if (page === "calculator") renderCalculatorPage();
  else if (page === "contact") renderContact();
  else renderHome();
}

window.addEventListener("popstate", () => {
  const raw = (window.location.hash || "#home").replace(/^#/, "");
  const [page, param] = raw.split("/");
  if (slideTimer) clearInterval(slideTimer);
  showLogoLoader(460, () => renderRoute(page || "home", param || ""));
});

/* ---------- RFQ Quote Basket Logic ---------- */
function saveRfq() {
  localStorage.setItem(RFQ_KEY, JSON.stringify(rfqItems));
  updateRfqBadge();
}

function updateRfqBadge() {
  const badge = document.getElementById("quoteCartCount");
  if (badge) badge.textContent = String(rfqItems.length);
}

function addToQuoteList(name, category = "", defaultQty = "1", defaultUnit = "MT", note = "") {
  const existing = rfqItems.find((x) => x.name === name && !note);
  if (existing) {
    existing.qty = String((parseFloat(existing.qty) || 1) + 1);
  } else {
    rfqItems.push({
      uid: Date.now() + Math.random().toString(16).slice(2, 6),
      name,
      category,
      qty: defaultQty,
      unit: defaultUnit,
      note
    });
  }
  saveRfq();
  showToast(`Added "${name}" to Quote List`);
}

function removeRfqItem(uid) {
  rfqItems = rfqItems.filter((x) => x.uid !== uid);
  saveRfq();
  renderQuoteDrawer();
}

function updateRfqField(uid, field, val) {
  const item = rfqItems.find((x) => x.uid === uid);
  if (item) {
    item[field] = val;
    saveRfq();
  }
}

function openQuoteDrawer() {
  renderQuoteDrawer();
  document.getElementById("quoteBackdrop").classList.add("open");
  document.getElementById("quoteDrawer").classList.add("open");
}

function closeQuoteDrawer() {
  document.getElementById("quoteBackdrop").classList.remove("open");
  document.getElementById("quoteDrawer").classList.remove("open");
}

function renderQuoteDrawer() {
  const body = document.getElementById("quoteDrawerBody");
  const foot = document.getElementById("quoteDrawerFooter");
  if (!rfqItems.length) {
    body.innerHTML = `<div style="text-align:center;padding:48px 16px;color:var(--muted);">
      <div style="font-size:2.4rem;margin-bottom:10px;">📋</div>
      <strong style="color:var(--ink);">Your Quote List is empty</strong>
      <p style="font-size:0.9rem;">Browse products or use the Steel Weight Calculator and tap <strong>+ Quote</strong> to build one combined RFQ.</p>
      <button type="button" class="btn btn-primary btn-sm" onclick="closeQuoteDrawer(); navigate('products')">Explore Catalog</button>
    </div>`;
    foot.innerHTML = "";
    return;
  }

  body.innerHTML = rfqItems.map((it) => `
    <div class="rfq-item">
      <div class="rfq-item-top">
        <div>
          <strong>${it.name}</strong>
          <div style="font-size:0.75rem;color:var(--muted);">${it.category || "Custom Requirement"}</div>
        </div>
        <button type="button" class="rfq-remove" onclick="removeRfqItem('${it.uid}')">Remove</button>
      </div>
      <div class="rfq-item-controls">
        <input type="text" value="${it.qty}" placeholder="Qty" oninput="updateRfqField('${it.uid}','qty',this.value)" />
        <select onchange="updateRfqField('${it.uid}','unit',this.value)">
          ${["MT", "Kg", "Meters", "Nos", "Sets"].map((u) => `<option value="${u}" ${it.unit === u ? "selected" : ""}>${u}</option>`).join("")}
        </select>
      </div>
      <input type="text" value="${it.note || ""}" placeholder="Grade / Size / Schedule note..." style="padding:8px 10px;border:1px solid #CBD5E1;border-radius:8px;font-size:0.82rem;" oninput="updateRfqField('${it.uid}','note',this.value)" />
    </div>
  `).join("");

  const summaryLines = rfqItems.map((it, i) => `${i + 1}. ${it.name} — ${it.qty} ${it.unit}${it.note ? ` (${it.note})` : ""}`).join("\n");
  const fullMsg = `Hello Maharashtra Tube Corporation,\nPlease share your best quotation for:\n\n${summaryLines}`;

  foot.innerHTML = `
    <a href="${mtcWhatsappUrl(fullMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width:100%;">Send Full RFQ on WhatsApp</a>
    <a href="mailto:${MTC_COMPANY.email}?subject=${encodeURIComponent("RFQ — " + rfqItems.length + " Items")}&body=${encodeURIComponent(fullMsg)}" class="btn btn-primary" style="width:100%;">Send Full RFQ via Email</a>
    <button type="button" class="btn btn-outline btn-sm" style="width:100%;" onclick="navigator.clipboard.writeText(${JSON.stringify(fullMsg)}); showToast('RFQ list copied to clipboard!');">Copy RFQ List</button>
  `;
}

/* ---------- Shared Card Builders ---------- */
function buildProductCard(p) {
  const stdTag = p.grades && p.grades[0] ? p.grades[0].standard : p.categoryName;
  return `
    <article class="product-card reveal" onclick="navigate('product','${p.id}')">
      <div class="product-thumb-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-thumb" loading="lazy" />
        <span class="product-std-pill">${stdTag}</span>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.categoryName}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-card-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="event.stopPropagation(); navigate('product','${p.id}')">Read more</button>
          <button type="button" class="btn-add-quote" onclick="event.stopPropagation(); addToQuoteList('${p.name.replace(/'/g, "\\'")}', '${p.categoryName}')">+ Quote</button>
        </div>
      </div>
    </article>
  `;
}

function buildEnquiryFormHtml(formId, preselectedProduct = "") {
  const options = MTC_PRODUCTS.map(
    (p) => `<option value="${p.name}" ${p.name === preselectedProduct ? "selected" : ""}>${p.name} (${p.categoryName})</option>`
  ).join("");
  return `
    <form id="${formId}" onsubmit="handleEnquirySubmit(event, '${formId}')">
      <div class="form-grid">
        <div class="form-group">
          <label for="${formId}-name">Full Name *</label>
          <input id="${formId}-name" name="name" type="text" required placeholder="Your full name" />
        </div>
        <div class="form-group">
          <label for="${formId}-phone">Phone / WhatsApp *</label>
          <input id="${formId}-phone" name="phone" type="tel" required placeholder="+91 98XXXXXXXX" />
        </div>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label for="${formId}-email">Email Address</label>
          <input id="${formId}-email" name="email" type="email" placeholder="you@company.com" />
        </div>
        <div class="form-group">
          <label for="${formId}-company">Company Name</label>
          <input id="${formId}-company" name="company" type="text" placeholder="Company / Firm" />
        </div>
      </div>
      <div class="form-group">
        <label for="${formId}-product">Product of Interest</label>
        <select id="${formId}-product" name="product">
          <option value="General Enquiry">General Enquiry / Multiple Products</option>
          ${options}
        </select>
      </div>
      <div class="form-group">
        <label for="${formId}-message">Requirement / Sizes / Quantity *</label>
        <textarea id="${formId}-message" name="message" rows="3" required placeholder="Share grade, size, wall thickness, quantity, and delivery location..."></textarea>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn-primary">Send Enquiry</button>
        <button type="button" class="btn btn-whatsapp" onclick="sendFormToWhatsApp('${formId}')">Send on WhatsApp</button>
      </div>
      <div class="form-status" id="${formId}-status"></div>
    </form>
  `;
}

function getFormValues(formId) {
  const form = document.getElementById(formId);
  return {
    name: form.querySelector('[name="name"]').value.trim(),
    phone: form.querySelector('[name="phone"]').value.trim(),
    email: form.querySelector('[name="email"]').value.trim(),
    company: form.querySelector('[name="company"]').value.trim(),
    product: form.querySelector('[name="product"]').value,
    message: form.querySelector('[name="message"]').value.trim()
  };
}

function handleEnquirySubmit(e, formId) {
  e.preventDefault();
  const v = getFormValues(formId);
  const status = document.getElementById(`${formId}-status`);
  const mailBody = `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nCompany: ${v.company}\nProduct: ${v.product}\n\nRequirement:\n${v.message}`;
  status.innerHTML = `Thank you, <strong>${v.name}</strong>! Your enquiry for <strong>${v.product}</strong> is ready to send directly to our desk: <br><a href="mailto:${MTC_COMPANY.email}?subject=${encodeURIComponent("Enquiry: " + v.product)}&body=${encodeURIComponent(mailBody)}" style="color:#0B6FD1;text-decoration:underline;margin-right:12px;">Open Email Draft</a> <a href="${mtcWhatsappUrl("Hello MTC, I am " + v.name + (v.company ? " from " + v.company : "") + ".\nPhone: " + v.phone + "\nProduct: " + v.product + "\nRequirement: " + v.message)}" target="_blank" rel="noopener" style="color:#166534;text-decoration:underline;">Send on WhatsApp</a>`;
  status.classList.add("show");
  showToast("Enquiry prepared — choose WhatsApp or Email!");
  document.getElementById(formId).reset();
}

function sendFormToWhatsApp(formId) {
  const v = getFormValues(formId);
  const msg = `Hello Maharashtra Tube Corporation,\nName: ${v.name || "Customer"}\nPhone: ${v.phone || "N/A"}${v.company ? "\nCompany: " + v.company : ""}\nProduct: ${v.product}\nRequirement: ${v.message || "Please share pricing and availability."}`;
  window.open(mtcWhatsappUrl(msg), "_blank", "noopener");
}

/* ---------- 1. HOME PAGE ---------- */
function renderHome() {
  const slidesHtml = MTC_HERO_SLIDES.map((s, i) => `
    <div class="hero-slide ${i === currentSlide ? "active" : ""}" data-slide="${i}">
      <img src="${s.image}" alt="${s.title}" class="hero-bg" />
      <div class="hero-scrim"></div>
      <div class="container hero-content">
        <span class="hero-eyebrow">${s.eyebrow}</span>
        <h1 class="hero-title">${s.title}</h1>
        <p class="hero-subtitle">${s.subtitle}</p>
        <div class="hero-cta-row">
          <button type="button" class="btn btn-primary" onclick="navigate('${s.action}','${s.target}')">${s.ctaText}</button>
          <a href="${mtcWhatsappUrl("Hello Maharashtra Tube Corporation, I would like a quick quotation.")}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Quote</a>
          <button type="button" class="btn btn-ghost-light" onclick="navigate('calculator')">Weight Calculator</button>
        </div>
      </div>
    </div>
  `).join("");

  const dotsHtml = MTC_HERO_SLIDES.map((_, i) => `
    <button type="button" class="hero-dot ${i === currentSlide ? "active" : ""}" aria-label="Slide ${i + 1}" onclick="goToSlide(${i})"></button>
  `).join("");

  const industriesHtml = MTC_INDUSTRIES.map((ind) => `
    <div class="industry-card reveal">
      <div class="industry-img-wrap">
        <img src="${ind.image}" alt="${ind.name}" loading="lazy" />
      </div>
      <h3>${ind.name}</h3>
      <p>${ind.desc}</p>
    </div>
  `).join("");

  const partnerChips = MTC_JOURNEY.partners.map((p) => `<span class="partner-chip">${p.short === "AM/NS" ? "ArcelorMittal Nippon Steel India" : p.name.split(" (")[0]}</span>`).join("");

  appRoot.innerHTML = `
    <!-- Hero Carousel -->
    <section class="hero" aria-label="Featured solutions">
      ${slidesHtml}
      <button type="button" class="hero-arrow hero-prev" aria-label="Previous slide" onclick="stepSlide(-1)">‹</button>
      <button type="button" class="hero-arrow hero-next" aria-label="Next slide" onclick="stepSlide(1)">›</button>
      <div class="hero-dots">${dotsHtml}</div>
    </section>

    <!-- Animated Trust Metrics Strip -->
    <section class="trust-strip">
      <div class="container trust-grid">
        <div class="trust-item"><strong data-count-target="21" data-count-suffix="+">21+</strong><span>Years Since 2005</span></div>
        <div class="trust-item"><strong data-count-target="32" data-count-suffix="+">32+</strong><span>Certified Industrial Products</span></div>
        <div class="trust-item"><strong data-count-target="8" data-count-suffix="+">8+</strong><span>Core Sectors Served</span></div>
        <div class="trust-item"><strong data-count-target="7" data-count-suffix="+">7+</strong><span>Major Industry References</span></div>
      </div>
    </section>

    <!-- Trusted Organisations Ribbon -->
    <section class="partner-strip">
      <div class="container">
        <p class="partner-strip-label">Organisations &amp; Industry References</p>
        <div class="partner-marquee">${partnerChips}</div>
      </div>
    </section>

    <!-- Who We Are -->
    <section class="section">
      <div class="container about-split">
        <div class="about-copy reveal">
          <span class="section-kicker">Our Legacy</span>
          <h2 class="section-heading">Who We Are?</h2>
          <p class="about-lead">Maharashtra Tube Corporation is a leading provider of high-quality valves and piping solutions.</p>
          <p><strong>Maharashtra Tube Corporation</strong> was founded in 2005 by the visionary <strong>Qamruddin Faizi</strong>, who built the company into a trusted name in the trading of pipes, valves, MS plates, and structural materials. The business has grown through a strong commitment to quality, reliability, and customer satisfaction.</p>
          <p>Today, the company is led by <strong>Arif Faizi</strong>, the proprietor, who carries on the high standards established by the founder. With a deep understanding of the market and a passion for excellence, Arif continues to steer the company toward success.</p>
          <p>The growth of Maharashtra Tube Corporation is also supported by <strong>Jabir Faizi</strong>, whose innovative ideas and strategic insights play a crucial role in driving the business forward.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;">
            <button type="button" class="btn btn-primary" onclick="navigate('about')">Know More</button>
            <button type="button" class="btn btn-outline" onclick="navigate('journey')">Read My Journey →</button>
          </div>
        </div>
        <div class="about-media reveal">
          <img src="assets/images/who_we_are_plant.jpg" alt="Industrial plant and piping infrastructure" />
          <div class="about-badge">
            <strong>Since 2005</strong>
            <span>Quality &bull; Reliability &bull; Trust</span>
          </div>
        </div>
      </div>
    </section>

    <!-- My Journey Teaser Band -->
    <section class="journey-teaser">
      <div class="container journey-teaser-grid reveal">
        <div class="portrait-frame">
          <img src="${MTC_JOURNEY.portrait}" alt="${MTC_JOURNEY.leader}" />
        </div>
        <div>
          <span class="journey-eyebrow">Featured Story &bull; 2005–2026</span>
          <h2 style="font-size:clamp(1.9rem,3.4vw,2.75rem);margin:0 0 10px;line-height:1.12;">From Learning to Leadership</h2>
          <p style="margin:0;color:rgba(255,255,255,0.88);max-width:680px;font-size:1.02rem;line-height:1.68;">
            “I did not build my business in a day. I built my experience one deal, one relationship and one lesson at a time.” — Discover Mr. Arif Faizi’s inspiring 21-year interactive timeline, industry partners, upcoming Surat Induction Heating Plant, and Middle East expansion vision.
          </p>
          <div class="journey-teaser-chips">
            <span class="mini-year-chip">2005 • The Beginning</span>
            <span class="mini-year-chip">2010 • First Deal</span>
            <span class="mini-year-chip">2022 • Pan-India</span>
            <span class="mini-year-chip">2026+ • Surat &amp; Middle East</span>
          </div>
          <button type="button" class="btn btn-gold" onclick="navigate('journey')">Explore Full Timeline →</button>
        </div>
      </div>
    </section>

    <!-- Our Products (Filterable Catalog) -->
    <section class="section section-muted" id="our-products-section">
      <div class="container">
        <span class="section-kicker center">Certified Inventory</span>
        <h2 class="section-heading center">Our Products</h2>
        <p class="section-sub center">Explore our stock of MS Pipes, MS Plates &amp; Coils, Structural Materials, and Industrial Valves. Add multiple items to your <strong>RFQ List</strong> for one combined quote.</p>
        <div class="filter-controls">
          <div class="filter-tabs" id="homeFilterTabs">
            <button type="button" class="filter-tab ${homeFilter === "all" ? "active" : ""}" onclick="setHomeFilter('all')">All (${MTC_PRODUCTS.length})</button>
            ${MTC_CATEGORIES.map((c) => `<button type="button" class="filter-tab ${homeFilter === c.id ? "active" : ""}" onclick="setHomeFilter('${c.id}')">${c.shortLabel}</button>`).join("")}
          </div>
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="search" class="search-input" placeholder="Search pipes, plates, beams, valves, grades..." value="${homeSearch}" oninput="setHomeSearch(this.value)" />
          </div>
        </div>
        <div class="products-grid cols-3" id="homeProductsGrid"></div>
        <div class="load-more-wrap" id="homeLoadMoreWrap"></div>
      </div>
    </section>

    <!-- Industries We Serve -->
    <section class="section">
      <div class="container">
        <span class="section-kicker center">Sectors</span>
        <h2 class="section-heading center">Industries We Serve</h2>
        <p class="section-sub center">Supplying critical piping, structural steel, and flow control hardware across India's core industrial sectors.</p>
        <div class="industries-grid">${industriesHtml}</div>
      </div>
    </section>

    <!-- Custom Quotation Banner -->
    <section class="quote-banner">
      <img src="assets/images/hero_pipes_hq.jpg" alt="Industrial piping stockyard" class="quote-banner-bg" />
      <div class="container quote-banner-inner reveal">
        <h2>Get Custom Quotation for Your Orders</h2>
        <p>Need bulk quantities, specific schedules, IS/ASTM grades, or urgent Bhandarli godown dispatch? Build your RFQ List or send your requirement directly.</p>
        <div class="hero-cta-row">
          <button type="button" class="btn btn-gold" onclick="document.getElementById('home-get-in-touch').scrollIntoView({behavior:'smooth'})">Get Free Quote</button>
          <button type="button" class="btn btn-ghost-light" onclick="navigate('calculator')">Open Weight Calculator</button>
          <a href="brochure.html" target="_blank" rel="noopener" class="btn btn-ghost-light">View Brochure</a>
        </div>
      </div>
    </section>

    <!-- Get In Touch -->
    <section class="section" id="home-get-in-touch">
      <div class="container contact-grid">
        <div class="reveal">
          <span class="section-kicker">Direct Desk</span>
          <h2 class="section-heading">Get In Touch With Us!</h2>
          <p class="section-sub">Reach our Thane office directly by phone, WhatsApp, or email — or submit your requirement on the right.</p>
          <div class="info-list" style="grid-template-columns:1fr;">
            <div class="info-item">
              <div class="info-icon">📞</div>
              <div><h4>Phone</h4><a href="tel:${MTC_COMPANY.phonePrimaryRaw}">${MTC_COMPANY.phonePrimary}</a></div>
            </div>
            <div class="info-item">
              <div class="info-icon">✉️</div>
              <div><h4>Email</h4><a href="mailto:${MTC_COMPANY.email}">${MTC_COMPANY.email}</a></div>
            </div>
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div><h4>Address (Regd. Office)</h4><p>${MTC_COMPANY.regdAddress}</p></div>
            </div>
          </div>
        </div>
        <div class="enquiry-panel reveal">
          <h3>Send a message</h3>
          <p>Instant enquiry with direct WhatsApp and Email dispatch.</p>
          ${buildEnquiryFormHtml("homeEnquiryForm")}
        </div>
      </div>
    </section>
  `;

  updateHomeProductsGrid();
  startSlideTimer();
}

function startSlideTimer() { slideTimer = setInterval(() => stepSlide(1), 5800); }
function goToSlide(index) {
  currentSlide = (index + MTC_HERO_SLIDES.length) % MTC_HERO_SLIDES.length;
  document.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  document.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}
function stepSlide(delta) { goToSlide(currentSlide + delta); }

function setHomeFilter(catId) {
  homeFilter = catId;
  homeVisibleCount = 6;
  document.querySelectorAll("#homeFilterTabs .filter-tab").forEach((btn, idx) => {
    const ids = ["all", ...MTC_CATEGORIES.map((c) => c.id)];
    btn.classList.toggle("active", ids[idx] === catId);
  });
  updateHomeProductsGrid();
}

function setHomeSearch(val) {
  homeSearch = val.trim().toLowerCase();
  homeVisibleCount = 12;
  updateHomeProductsGrid();
}

function loadMoreHomeProducts() {
  homeVisibleCount += 9;
  updateHomeProductsGrid();
}

function updateHomeProductsGrid() {
  const grid = document.getElementById("homeProductsGrid");
  const wrap = document.getElementById("homeLoadMoreWrap");
  if (!grid || !wrap) return;

  const filtered = MTC_PRODUCTS.filter((p) => {
    const matchCat = homeFilter === "all" || p.categoryId === homeFilter;
    const matchQ = !homeSearch ||
      p.name.toLowerCase().includes(homeSearch) ||
      p.categoryName.toLowerCase().includes(homeSearch) ||
      p.summary.toLowerCase().includes(homeSearch) ||
      p.grades.some((g) => g.standard.toLowerCase().includes(homeSearch) || g.detail.toLowerCase().includes(homeSearch));
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:32px 0;">No products matched "<strong>${homeSearch}</strong>". Try another keyword or click <strong>All</strong>.</p>`;
    wrap.innerHTML = "";
    return;
  }

  grid.innerHTML = filtered.slice(0, homeVisibleCount).map(buildProductCard).join("");
  setupScrollReveal();

  if (filtered.length > homeVisibleCount) {
    wrap.innerHTML = `<button type="button" class="btn btn-primary" onclick="loadMoreHomeProducts()">Load More (${filtered.length - homeVisibleCount} remaining)</button>`;
  } else {
    wrap.innerHTML = filtered.length > 6 ? `<button type="button" class="btn btn-outline btn-sm" onclick="navigate('products')">Browse All Categories →</button>` : "";
  }
}

/* ---------- 2. MY JOURNEY PAGE (Full Interactive PDF Redesign) ---------- */
function renderJourney() {
  const j = MTC_JOURNEY;
  const earlyRows = j.milestones.filter((m) => m.era === "early");
  const growthRows = j.milestones.filter((m) => m.era === "growth");

  function rowHtml(m, i) {
    const side = i % 2 === 0 ? "left" : "right";
    return `
      <div class="timeline-row ${side} reveal" style="--node-color:${m.badgeColor};">
        <div class="timeline-empty"></div>
        <div class="timeline-node" aria-hidden="true">${m.icon}</div>
        <article class="timeline-card">
          <div class="timeline-year-row">
            <span class="timeline-year-badge">${m.year}</span>
            <span class="timeline-chapter">${m.tag}</span>
          </div>
          <h3>${m.title}</h3>
          <p>${m.body}</p>
        </article>
      </div>
    `;
  }

  const featuredVisions = j.futureVision.filter((v) => v.image);
  const subVisions = j.futureVision.filter((v) => !v.image);

  appRoot.innerHTML = `
    <!-- Editorial Hero -->
    <section class="journey-hero">
      <div class="container journey-hero-grid">
        <div>
          <span class="journey-eyebrow">${j.subtitle}</span>
          <h1 class="journey-title">${j.title}</h1>
          <p class="journey-role">${j.leader} &nbsp;|&nbsp; ${j.role}</p>
          <blockquote class="journey-opening-quote">${j.openingQuote}</blockquote>
          <div class="hero-cta-row">
            <button type="button" class="btn btn-gold" onclick="document.getElementById('journey-timeline').scrollIntoView({behavior:'smooth'})">Start Timeline ↓</button>
            <button type="button" class="btn btn-ghost-light" onclick="window.print()">Print / Save PDF</button>
          </div>
        </div>
        <div class="journey-portrait-col">
          <div class="journey-portrait-card">
            <img src="${j.portrait}" alt="${j.leader}" />
          </div>
          <div class="journey-portrait-caption">
            <strong>${j.leader}</strong>
            <span>Proprietor &bull; Since 2005</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky Chapter Jump Bar -->
    <nav class="journey-subnav" aria-label="Journey chapters">
      <div class="container journey-subnav-inner">
        <button type="button" class="journey-jump-btn" onclick="document.getElementById('journey-timeline').scrollIntoView({behavior:'smooth'})">2005–2014 • Early Years</button>
        <button type="button" class="journey-jump-btn" onclick="document.getElementById('journey-growth').scrollIntoView({behavior:'smooth'})">2020–2026 • Growth</button>
        <button type="button" class="journey-jump-btn" onclick="document.getElementById('journey-partners').scrollIntoView({behavior:'smooth'})">Industry Partners</button>
        <button type="button" class="journey-jump-btn" onclick="document.getElementById('journey-vision').scrollIntoView({behavior:'smooth'})">Future Vision</button>
        <button type="button" class="journey-jump-btn" onclick="document.getElementById('journey-gratitude').scrollIntoView({behavior:'smooth'})">People Behind Me</button>
      </div>
    </nav>

    <!-- Interactive Alternating Timeline -->
    <section class="section" id="journey-timeline">
      <div class="container">
        <span class="section-kicker center">My Business Journey</span>
        <h2 class="section-heading center">From First Step to Nationwide Reach</h2>
        <p class="section-sub center">${j.earlyIntro}</p>

        <div class="timeline-wrap" id="timelineWrap">
          <div class="timeline-spine"><div class="timeline-spine-fill" id="timelineSpineFill"></div></div>

          ${earlyRows.map((m, i) => rowHtml(m, i)).join("")}

          <div class="journey-quote-band reveal" id="journey-growth">
            <blockquote>${j.midQuote}</blockquote>
            <span>The Journey Continues &bull; 2020–2026</span>
          </div>

          <p class="section-sub center" style="margin-bottom:34px;">${j.growthIntro}</p>

          ${growthRows.map((m, i) => rowHtml(m, i + earlyRows.length)).join("")}
        </div>
      </div>
    </section>

    <!-- Organisations & Industry Partners -->
    <section class="section section-muted" id="journey-partners">
      <div class="container">
        <span class="section-kicker center">Industry References</span>
        <h2 class="section-heading center">Organisations and Industry Partners</h2>
        <p class="section-sub center">During my business journey, I have had the opportunity to work with the following organisations and industry partners:</p>
        <div class="partners-grid">
          ${j.partners.map((p) => `
            <div class="partner-card reveal">
              <div class="partner-monogram">${p.short}</div>
              <p>${p.name}</p>
            </div>
          `).join("")}
        </div>
        <p class="partners-disclaimer">${j.partnersDisclaimer}</p>
      </div>
    </section>

    <!-- Upcoming Dreams & Future Vision -->
    <section class="section" id="journey-vision">
      <div class="container">
        <span class="section-kicker center">Looking Ahead</span>
        <h2 class="section-heading center">My Upcoming Dreams &amp; Future Vision</h2>
        <p class="section-sub center">My ambitions are no longer limited to expanding our existing trading activities. I want to build new capabilities, enter new markets and create opportunities for the future.</p>

        <div class="vision-featured-grid">
          ${featuredVisions.map((v) => `
            <article class="vision-photo-card reveal">
              <img src="${v.image}" alt="${v.title}" loading="lazy" />
              <div class="vision-photo-scrim"></div>
              <div class="vision-photo-content">
                <span class="vision-num">${v.num} &bull; ${v.tag}</span>
                <h3>${v.title}</h3>
                <p>${v.body}</p>
              </div>
            </article>
          `).join("")}
        </div>

        <div class="vision-sub-grid">
          ${subVisions.map((v) => `
            <article class="vision-text-card reveal" style="--card-accent:${v.accent};">
              <span class="vision-num" style="background:var(--brand-blue-light);color:var(--brand-blue-dark);">${v.icon} &nbsp;${v.num} &bull; ${v.tag}</span>
              <h3>${v.title}</h3>
              <p>${v.body}</p>
            </article>
          `).join("")}
        </div>

        <div class="journey-quote-band reveal" style="margin-top:52px;">
          <span style="margin-top:0;margin-bottom:10px;">${j.philosophyTitle}</span>
          <blockquote>${j.philosophyBody}</blockquote>
          <div style="margin-top:20px;padding-top:18px;border-top:1px solid rgba(255,255,255,0.2);">
            <strong style="font-size:1.3rem;letter-spacing:0.04em;color:#FFE57F;">${j.philosophyBannerTitle}</strong><br>
            <span style="color:#FFFFFF;text-transform:none;font-size:1.05rem;margin-top:6px;">${j.philosophyBannerSub}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- The People Behind My Journey -->
    <section class="section section-muted" id="journey-gratitude">
      <div class="container">
        <span class="section-kicker center">With Heartfelt Gratitude</span>
        <h2 class="section-heading center">The People Behind My Journey</h2>
        <p class="section-sub center">No journey is ever completed alone. Behind every achievement, there are people whose love, guidance, encouragement and support make the journey meaningful.</p>

        <div class="gratitude-grid">
          ${j.gratitude.map((g) => `
            <article class="gratitude-card reveal">
              <div class="gratitude-icon">${g.icon}</div>
              <h3>${g.title}</h3>
              <p>${g.body}</p>
            </article>
          `).join("")}
        </div>

        <div class="closing-dedication reveal">
          <p>${j.closingQuote}</p>
          <strong>${j.closingSignoff}</strong>
        </div>
      </div>
    </section>
  `;
}

/* ---------- 3. INTERACTIVE STEEL WEIGHT CALCULATOR ---------- */
function renderCalculatorPage() {
  appRoot.innerHTML = `
    <section class="page-banner">
      <img src="assets/images/hero_plates_hq.jpg" alt="Steel weight calculator" class="page-banner-bg" />
      <div class="container page-banner-inner">
        <h1>Steel Weight Calculator</h1>
        <div class="toll-card">
          <small>Need Bulk Pricing?</small>
          <a href="tel:${MTC_COMPANY.phonePrimaryRaw}">${MTC_COMPANY.phonePrimaryDisplay}</a>
        </div>
      </div>
    </section>

    <section class="section section-muted">
      <div class="container">
        <p class="section-sub center" style="margin-bottom:34px;">Instant theoretical steel weight estimator (density: <strong>7.85 g/cm³</strong>). Calculate weight in kg &amp; Metric Tons and add straight to your Quote List.</p>

        <div class="calc-card reveal">
          <div class="calc-form-side">
            <div class="calc-type-tabs">
              <button type="button" class="filter-tab ${calcMode === "pipe" ? "active" : ""}" onclick="setCalcMode('pipe')">Round Pipe</button>
              <button type="button" class="filter-tab ${calcMode === "plate" ? "active" : ""}" onclick="setCalcMode('plate')">MS Plate / Sheet</button>
              <button type="button" class="filter-tab ${calcMode === "box" ? "active" : ""}" onclick="setCalcMode('box')">Square / RHS Pipe</button>
              <button type="button" class="filter-tab ${calcMode === "bar" ? "active" : ""}" onclick="setCalcMode('bar')">Solid Round Bar</button>
            </div>
            <div id="calcInputsWrap"></div>
          </div>
          <div class="calc-result-side">
            <div>
              <span style="font-size:0.78rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.7);">Estimated Weight</span>
              <h3 style="margin:4px 0 0;font-size:1.45rem;" id="calcFormulaLabel">Round Steel Pipe</h3>
            </div>
            <div class="calc-big-metric">
              <span>Total Weight (kg)</span>
              <strong id="calcTotalKg">0.00 kg</strong>
            </div>
            <div class="form-grid">
              <div class="calc-big-metric" style="padding:14px 16px;">
                <span>Per Piece / Meter</span>
                <strong style="font-size:1.35rem;color:#FFFFFF;" id="calcPerUnit">0.00 kg</strong>
              </div>
              <div class="calc-big-metric" style="padding:14px 16px;">
                <span>Metric Tons (MT)</span>
                <strong style="font-size:1.35rem;color:#FFFFFF;" id="calcTotalMt">0.000 MT</strong>
              </div>
            </div>
            <button type="button" class="btn btn-gold" onclick="addCalcToRfq()">+ Add Calculated Item to Quote List</button>
          </div>
        </div>
      </div>
    </section>
  `;
  setCalcMode(calcMode);
}

function setCalcMode(mode) {
  calcMode = mode;
  document.querySelectorAll(".calc-type-tabs .filter-tab").forEach((btn, i) => {
    btn.classList.toggle("active", ["pipe", "plate", "box", "bar"][i] === mode);
  });
  const wrap = document.getElementById("calcInputsWrap");
  if (!wrap) return;

  if (mode === "pipe") {
    wrap.innerHTML = `
      <div class="form-grid">
        <div class="form-group"><label>Outer Diameter — OD (mm)</label><input id="cOd" type="number" step="0.1" value="114.3" oninput="runCalc()" /></div>
        <div class="form-group"><label>Wall Thickness (mm)</label><input id="cWt" type="number" step="0.1" value="4.5" oninput="runCalc()" /></div>
      </div>
      <div class="form-grid">
        <div class="form-group"><label>Length per Pipe (m)</label><input id="cLen" type="number" step="0.1" value="6" oninput="runCalc()" /></div>
        <div class="form-group"><label>Quantity (Pipes)</label><input id="cQty" type="number" step="1" value="10" oninput="runCalc()" /></div>
      </div>`;
  } else if (mode === "plate") {
    wrap.innerHTML = `
      <div class="form-grid">
        <div class="form-group"><label>Length (mm)</label><input id="cL" type="number" step="1" value="6000" oninput="runCalc()" /></div>
        <div class="form-group"><label>Width (mm)</label><input id="cW" type="number" step="1" value="1500" oninput="runCalc()" /></div>
      </div>
      <div class="form-grid">
        <div class="form-group"><label>Thickness (mm)</label><input id="cT" type="number" step="0.5" value="10" oninput="runCalc()" /></div>
        <div class="form-group"><label>Quantity (Plates)</label><input id="cQty" type="number" step="1" value="4" oninput="runCalc()" /></div>
      </div>`;
  } else if (mode === "box") {
    wrap.innerHTML = `
      <div class="form-grid">
        <div class="form-group"><label>Side A / Width (mm)</label><input id="cA" type="number" step="1" value="100" oninput="runCalc()" /></div>
        <div class="form-group"><label>Side B / Height (mm)</label><input id="cB" type="number" step="1" value="50" oninput="runCalc()" /></div>
      </div>
      <div class="form-grid">
        <div class="form-group"><label>Thickness (mm)</label><input id="cT" type="number" step="0.1" value="3.2" oninput="runCalc()" /></div>
        <div class="form-group"><label>Length per Pipe (m)</label><input id="cLen" type="number" step="0.1" value="6" oninput="runCalc()" /></div>
      </div>
      <div class="form-group"><label>Quantity (Pipes)</label><input id="cQty" type="number" step="1" value="12" oninput="runCalc()" /></div>`;
  } else {
    wrap.innerHTML = `
      <div class="form-grid">
        <div class="form-group"><label>Diameter (mm)</label><input id="cD" type="number" step="0.5" value="50" oninput="runCalc()" /></div>
        <div class="form-group"><label>Length per Bar (m)</label><input id="cLen" type="number" step="0.1" value="6" oninput="runCalc()" /></div>
      </div>
      <div class="form-group"><label>Quantity (Bars)</label><input id="cQty" type="number" step="1" value="10" oninput="runCalc()" /></div>`;
  }
  runCalc();
}

let lastCalcSummary = { name: "", qtyMt: "0", note: "" };
function runCalc() {
  const density = 7.85; // g/cm3 = 7850 kg/m3
  let perUnit = 0, totalKg = 0, label = "";

  if (calcMode === "pipe") {
    const od = +document.getElementById("cOd").value || 0;
    const wt = +document.getElementById("cWt").value || 0;
    const len = +document.getElementById("cLen").value || 0;
    const qty = +document.getElementById("cQty").value || 0;
    const kgPerM = Math.max(0, (od - wt) * wt * 0.0246615);
    perUnit = kgPerM * len;
    totalKg = perUnit * qty;
    label = `Round Pipe (${od}mm OD × ${wt}mm WT)`;
    lastCalcSummary = { name: "MS Round Pipe", qtyMt: (totalKg / 1000).toFixed(3), note: `OD ${od}mm × ${wt}mm × ${len}m × ${qty} pcs` };
  } else if (calcMode === "plate") {
    const L = +document.getElementById("cL").value || 0;
    const W = +document.getElementById("cW").value || 0;
    const T = +document.getElementById("cT").value || 0;
    const qty = +document.getElementById("cQty").value || 0;
    perUnit = (L * W * T * density) / 1000000;
    totalKg = perUnit * qty;
    label = `MS Plate (${L}×${W}×${T} mm)`;
    lastCalcSummary = { name: "MS / Carbon Steel Plate", qtyMt: (totalKg / 1000).toFixed(3), note: `${L}×${W}×${T}mm × ${qty} plates` };
  } else if (calcMode === "box") {
    const A = +document.getElementById("cA").value || 0;
    const B = +document.getElementById("cB").value || 0;
    const T = +document.getElementById("cT").value || 0;
    const len = +document.getElementById("cLen").value || 0;
    const qty = +document.getElementById("cQty").value || 0;
    const kgPerM = Math.max(0, 2 * (A + B - 2 * T) * T * 0.00785);
    perUnit = kgPerM * len;
    totalKg = perUnit * qty;
    label = `Hollow Section (${A}×${B}×${T} mm)`;
    lastCalcSummary = { name: "MS Square / RHS Pipe", qtyMt: (totalKg / 1000).toFixed(3), note: `${A}×${B}×${T}mm × ${len}m × ${qty} pcs` };
  } else {
    const D = +document.getElementById("cD").value || 0;
    const len = +document.getElementById("cLen").value || 0;
    const qty = +document.getElementById("cQty").value || 0;
    const kgPerM = D * D * 0.006165;
    perUnit = kgPerM * len;
    totalKg = perUnit * qty;
    label = `MS Round Bar (${D}mm Dia)`;
    lastCalcSummary = { name: "MS Round Bar", qtyMt: (totalKg / 1000).toFixed(3), note: `Ø${D}mm × ${len}m × ${qty} bars` };
  }

  document.getElementById("calcFormulaLabel").textContent = label;
  document.getElementById("calcPerUnit").textContent = `${perUnit.toFixed(2)} kg`;
  document.getElementById("calcTotalKg").textContent = `${totalKg.toLocaleString("en-IN", { maximumFractionDigits: 2 })} kg`;
  document.getElementById("calcTotalMt").textContent = `${(totalKg / 1000).toFixed(3)} MT`;
}

function addCalcToRfq() {
  addToQuoteList(lastCalcSummary.name, "Calculated Estimate", lastCalcSummary.qtyMt, "MT", lastCalcSummary.note);
  openQuoteDrawer();
}

function toggleTeamFlip(el) {
  el.classList.toggle("flipped");
}

function buildTeamFlipCard(m) {
  return `
    <div class="team-flip reveal" role="button" tabindex="0" aria-label="${m.name} — tap to view responsibilities"
         onclick="toggleTeamFlip(this)"
         onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleTeamFlip(this);}">
      <div class="team-flip-inner">
        <!-- Front Face -->
        <div class="team-face team-front">
          <div class="team-photo-box" style="background:${m.photoBg};">
            <img src="${m.image}" alt="${m.name}" loading="lazy" />
            <span class="team-tap-hint">Tap to flip ↻</span>
          </div>
          <div class="team-info">
            <h3>${m.name}</h3>
            <span class="team-role">${m.designation}</span>
            <span class="team-sub">${m.subline}</span>
          </div>
        </div>
        <!-- Back Face -->
        <div class="team-face team-back">
          <div>
            <span class="team-back-badge">Role &amp; Responsibilities</span>
            <h3>${m.name}</h3>
            <p class="team-back-role">${m.designation}${m.subline && m.subline.includes("ICAI") ? " • " + m.subline : ""}</p>
            <p class="team-back-summary">${m.summary}</p>
            <ul class="team-resp-list">
              ${m.responsibilities.map((r) => `<li>${r}</li>`).join("")}
            </ul>
          </div>
          <div class="team-flip-back-hint">Tap card to flip back ↺</div>
        </div>
      </div>
    </div>
  `;
}

/* ---------- 4. ABOUT PAGE ---------- */
function renderAbout() {
  const row1 = MTC_TEAM.filter((m) => m.row === 1);
  const row2 = MTC_TEAM.filter((m) => m.row === 2);

  appRoot.innerHTML = `
    <section class="page-banner">
      <img src="assets/images/hero_pipes_hq.jpg" alt="About Maharashtra Tube Corporation" class="page-banner-bg" />
      <div class="container page-banner-inner">
        <h1>About</h1>
        <div class="toll-card">
          <small>Toll Free Call</small>
          <a href="tel:${MTC_COMPANY.phonePrimaryRaw}">${MTC_COMPANY.phonePrimaryDisplay}</a>
        </div>
      </div>
    </section>

    <section class="section" id="who-we-are">
      <div class="container about-split">
        <div class="about-copy reveal">
          <h2 class="section-heading">Who We Are</h2>
          <p><strong>Maharashtra Tube Corporation</strong> was founded in 2005 by the visionary <strong>Qamruddin Faizi</strong>, who built the company into a trusted name in the trading of pipes, valves, MS plates, and structural materials. The business has grown through a strong commitment to quality, reliability, and customer satisfaction.</p>
          <p>Today, the company is led by <strong>Arif Faizi</strong>, the proprietor, who carries on the high standards established by the founder. With a deep understanding of the market and a passion for excellence, Arif continues to steer the company toward success.</p>
          <p>The growth of Maharashtra Tube Corporation is also supported by <strong>Jabir Faizi</strong>, whose innovative ideas and strategic insights play a crucial role in driving the business forward.</p>
          <p>Together, the Faizi family remains committed to delivering top-quality products and services, ensuring the ongoing trust and loyalty of their clients across various industries.</p>
          <button type="button" class="btn btn-primary" style="margin-top:12px;" onclick="navigate('journey')">Read Mr. Arif Faizi's Journey →</button>
        </div>
        <div class="about-media reveal">
          <img src="assets/images/about_pipes.jpg" alt="Stacked steel pipes" />
        </div>
      </div>
    </section>

    <!-- Leadership & Core Team (Interactive 3D Flip Cards) -->
    <section class="section team-section" id="leadership-team">
      <div class="container">
        <span class="section-kicker center">The People Leading MTC</span>
        <h2 class="section-heading center">Our Leadership &amp; Team</h2>
        <p class="section-sub center">Tap or click any portrait card to flip and read a brief summary of their role and key responsibilities.</p>
        <div class="team-row leaders">
          ${row1.map(buildTeamFlipCard).join("")}
        </div>
        <div class="team-row members">
          ${row2.map(buildTeamFlipCard).join("")}
        </div>
      </div>
    </section>

    <section class="section section-muted">
      <div class="container mv-grid">
        <div class="mv-card reveal" id="mission">
          <h2>Mission</h2>
          <p>At Maharashtra Tube Corporation, our mission is to be a leading provider of high-quality pipes, valves, MS plates, and structural materials, serving various industries with integrity and excellence. We are dedicated to building lasting relationships with our customers by consistently offering reliable products, exceptional service, and innovative solutions.</p>
          <p>Our mission is guided by a commitment to quality, customer satisfaction, and continuous improvement while upholding trust, transparency, and mutual respect.</p>
        </div>
        <div class="mv-card reveal" id="vision">
          <h2>Vision</h2>
          <p>Our vision is to be the most trusted and preferred industrial supply partner across India and emerging global markets — recognized for product authenticity, transparent trade practices, on-time godown dispatch, and technical expertise in piping, plates, structural steel, and valves.</p>
          <p>We envision empowering infrastructure, energy, chemical, and manufacturing projects with dependable materials backed by family-led accountability since 2005.</p>
        </div>
      </div>
    </section>

    <section class="qv-section">
      <img src="assets/images/quality_bg.jpg" alt="Industrial valves" class="qv-bg" />
      <div class="container qv-grid">
        <div class="qv-card reveal" id="quality">
          <span class="qv-pill">Quality</span>
          <p>At Maharashtra Tube Corporation, quality is at the heart of everything we do. We are dedicated to providing our customers with products that meet the highest standards of durability, reliability, and performance — from careful raw material selection to final delivery.</p>
          <p>We follow strict quality control measures ensuring every pipe, valve, MS plate, and structural material is inspected and tested to exceed industry benchmarks.</p>
        </div>
        <div class="qv-card reveal" id="global-vision">
          <span class="qv-pill">Global Vision</span>
          <p>Maharashtra Tube Corporation envisions expanding its presence beyond national borders — including our upcoming Surat induction heating capability and Middle East expansion — to become a global leader in trading pipes, valves, MS plates, and structural materials.</p>
          <p>Our global vision is rooted in excellence, integrity, and enduring partnerships.</p>
        </div>
      </div>
    </section>
  `;
}

/* ---------- 5. PRODUCTS OVERVIEW ---------- */
function renderProductsOverview() {
  appRoot.innerHTML = `
    <section class="section">
      <div class="container">
        <span class="section-kicker">Browse By Category</span>
        <h1 class="section-heading" style="color:var(--brand-blue);">Products</h1>
        <p class="section-sub">Explore all four industrial categories or add items directly to your combined <strong>RFQ Quote List</strong>.</p>
        <div class="categories-grid">
          ${MTC_CATEGORIES.map((c) => `
            <div class="category-card reveal" onclick="navigate('category','${c.id}')">
              <img src="${c.image}" alt="${c.name}" />
              <div class="category-overlay">
                <h3>${c.name}</h3>
                <span>${c.countLabel}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="section section-muted">
      <div class="container">
        <h2 class="section-heading">Complete Catalog (${MTC_PRODUCTS.length} Products)</h2>
        <div class="products-grid" style="margin-top:26px;">
          ${MTC_PRODUCTS.map(buildProductCard).join("")}
        </div>
      </div>
    </section>
  `;
}

/* ---------- 6. CATEGORY PAGE ---------- */
function renderCategory(catId) {
  const cat = MTC_CATEGORIES.find((c) => c.id === catId) || MTC_CATEGORIES[0];
  const items = MTC_PRODUCTS.filter((p) => p.categoryId === cat.id);

  appRoot.innerHTML = `
    <section class="section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home" onclick="navigate('home'); return false;">Home</a><span>/</span>
          <a href="#products" onclick="navigate('products'); return false;">Products</a><span>/</span>
          <span>${cat.name}</span>
        </nav>
        <h1 class="section-heading" style="color:var(--brand-blue);">${cat.name}</h1>
        <p class="section-sub">${cat.description}</p>
        <div class="filter-tabs" style="justify-content:flex-start;margin-bottom:32px;">
          ${MTC_CATEGORIES.map((c) => `<button type="button" class="filter-tab ${c.id === cat.id ? "active" : ""}" onclick="navigate('category','${c.id}')">${c.name} (${MTC_PRODUCTS.filter((p) => p.categoryId === c.id).length})</button>`).join("")}
        </div>
        <div class="products-grid">${items.map(buildProductCard).join("")}</div>
      </div>
    </section>
  `;
}

/* ---------- 7. PRODUCT DETAIL ---------- */
function renderProductDetail(productId) {
  const p = MTC_PRODUCTS.find((x) => x.id === productId) || MTC_PRODUCTS[0];
  const related = MTC_PRODUCTS.filter((x) => x.categoryId === p.categoryId && x.id !== p.id).slice(0, 4);

  appRoot.innerHTML = `
    <section class="section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home" onclick="navigate('home'); return false;">Home</a><span>/</span>
          <a href="#products" onclick="navigate('products'); return false;">Products</a><span>/</span>
          <a href="#category/${p.categoryId}" onclick="navigate('category','${p.categoryId}'); return false;">${p.categoryName}</a><span>/</span>
          <span>${p.name}</span>
        </nav>
        <div class="detail-layout">
          <div class="detail-image-card reveal"><img src="${p.image}" alt="${p.name}" /></div>
          <div class="reveal">
            <h1 class="detail-title">${p.name}</h1>
            <p class="detail-summary">${p.summary}</p>
            <div class="spec-block">
              <h3>Grades:</h3>
              <ul class="spec-list">${p.grades.map((g) => `<li><strong>${g.standard}:</strong> ${g.detail}</li>`).join("")}</ul>
            </div>
            <div class="spec-block">
              <h3>Sizes:</h3>
              <ul class="spec-list">${p.sizes.map((s) => `<li><strong>${s.label}:</strong> ${s.value}</li>`).join("")}</ul>
            </div>
            <div class="spec-block">
              <h3>Applications:</h3>
              <ul class="spec-list">${p.applications.map((a) => `<li><strong>${a.title}:</strong> ${a.detail}</li>`).join("")}</ul>
            </div>
            <p style="color:var(--ink-secondary);margin:14px 0 0;">${p.closingNote}</p>
            <div class="detail-actions">
              <button type="button" class="btn btn-gold" onclick="addToQuoteList('${p.name.replace(/'/g, "\\'")}', '${p.categoryName}'); openQuoteDrawer();">+ Add to Quote List</button>
              <a href="${mtcWhatsappUrl(`Hello Maharashtra Tube Corporation, I need a quotation for *${p.name}* (${p.categoryName}).`)}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Quote</a>
              <a href="tel:${MTC_COMPANY.phonePrimaryRaw}" class="btn btn-outline">Call ${MTC_COMPANY.phonePrimary}</a>
            </div>
            <div class="detail-meta">Category: <a href="#category/${p.categoryId}" onclick="navigate('category','${p.categoryId}'); return false;">${p.categoryName}</a></div>
          </div>
        </div>
      </div>
    </section>
    <section class="section section-muted" id="detail-enquiry-box">
      <div class="container" style="max-width:760px;">
        <div class="enquiry-panel reveal">
          <h3>Enquire About ${p.name}</h3>
          <p>Share your required grade, size, schedule/thickness, and quantity for an instant quote.</p>
          ${buildEnquiryFormHtml("detailEnquiryForm", p.name)}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <h2 class="section-heading">Related products</h2>
        <div class="products-grid" style="margin-top:24px;">${related.map(buildProductCard).join("")}</div>
      </div>
    </section>
  `;
}

/* ---------- 8. CONTACT PAGE ---------- */
function renderContact() {
  appRoot.innerHTML = `
    <section class="page-banner">
      <img src="assets/images/hero_valves_hq.jpg" alt="Contact Maharashtra Tube Corporation" class="page-banner-bg" />
      <div class="container page-banner-inner">
        <h1>Contact</h1>
        <div class="toll-card">
          <small>Toll Free Call</small>
          <a href="tel:${MTC_COMPANY.phonePrimaryRaw}">${MTC_COMPANY.phonePrimaryDisplay}</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <div class="reveal">
          <h2 class="section-heading">Contact Us</h2>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div><h4>Office Address:</h4><p>${MTC_COMPANY.officeAddress}</p></div>
            </div>
            <div class="info-item">
              <div class="info-icon">🏢</div>
              <div><h4>Regd. Office:</h4><p>${MTC_COMPANY.regdAddress}</p></div>
            </div>
            <div class="info-item">
              <div class="info-icon">🚚</div>
              <div><h4>Godown Address:</h4><p>${MTC_COMPANY.godownAddress}<br><strong>Phone:</strong> <a href="tel:${MTC_COMPANY.phoneGodownRaw}">${MTC_COMPANY.phoneGodown}</a></p></div>
            </div>
            <div>
              <div class="info-item" style="margin-bottom:20px;">
                <div class="info-icon" style="background:var(--whatsapp);">💬</div>
                <div><h4>WhatsApp</h4><a href="${mtcWhatsappUrl("Hello Maharashtra Tube Corporation!")}" target="_blank" rel="noopener">${MTC_COMPANY.phonePrimary}</a></div>
              </div>
              <div class="info-item">
                <div class="info-icon">✉️</div>
                <div><h4>Email Us</h4><a href="mailto:${MTC_COMPANY.email}">${MTC_COMPANY.email}</a></div>
              </div>
            </div>
          </div>
          <h4 style="margin:24px 0 8px;">Follow Us</h4>
          <div class="social-row">
            <a href="#" class="social-btn" aria-label="Facebook">f</a>
            <a href="#" class="social-btn" aria-label="X / Twitter">X</a>
            <a href="#" class="social-btn" aria-label="LinkedIn">in</a>
            <a href="mailto:${MTC_COMPANY.email}" class="social-btn" aria-label="Email">@</a>
          </div>
        </div>
        <div class="enquiry-panel reveal">
          <h3>Make an Enquiry</h3>
          <p>Submit your requirement and connect directly with our Thane sales team.</p>
          ${buildEnquiryFormHtml("contactEnquiryForm")}
        </div>
      </div>
    </section>

    <section aria-label="Location Map">
      <iframe
        title="Maharashtra Tube Corporation Map"
        class="map-frame"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${MTC_COMPANY.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed">
      </iframe>
    </section>
  `;
}

/* ---------- Boot ---------- */
updateRfqBadge();
const initialRaw = (window.location.hash || "#home").replace(/^#/, "");
const [initPage, initParam] = initialRaw.split("/");
renderRoute(["home", "about", "journey", "products", "category", "product", "calculator", "contact"].includes(initPage) ? initPage : "home", initParam || "");
setupScrollReveal();
if (isFirstLoad) {
  isFirstLoad = false;
  setTimeout(() => pageLoader.classList.add("hidden"), 850);
}
