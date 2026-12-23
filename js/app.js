/* Maharashtra Tube Corporation — Instant SPA Router & Interactive UI */

let currentSlide = 0;
let slideTimer = null;
let homeFilter = "all";
let homeSearch = "";
let homeVisibleCount = 6;

const appRoot = document.getElementById("appRoot");
const mainNav = document.getElementById("mainNav");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");

mobileMenuBtn.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

function closeMobileNav() {
  mainNav.classList.remove("open");
}

function setActiveNav(route) {
  document.querySelectorAll(".nav-link[data-nav]").forEach((el) => {
    const target = el.getAttribute("data-nav");
    const isMatch = target === route || (route === "category" && target === "products") || (route === "product" && target === "products");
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

  setActiveNav(page);

  if (page === "about") {
    renderAbout(param);
    if (param) {
      setTimeout(() => {
        const el = document.getElementById(param);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return;
  }

  if (page === "products") {
    renderProductsOverview();
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  if (page === "category") {
    renderCategory(param || "ms-pipes");
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  if (page === "product") {
    renderProductDetail(param);
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  if (page === "contact") {
    renderContact();
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  renderHome();
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("popstate", handleHash);

function handleHash() {
  const raw = (window.location.hash || "#home").replace(/^#/, "");
  const [page, param] = raw.split("/");
  if (["home", "about", "products", "category", "product", "contact"].includes(page)) {
    setActiveNav(page);
    if (slideTimer) clearInterval(slideTimer);
    if (page === "about") renderAbout(param || "");
    else if (page === "products") renderProductsOverview();
    else if (page === "category") renderCategory(param || "ms-pipes");
    else if (page === "product") renderProductDetail(param || "black-pipes");
    else if (page === "contact") renderContact();
    else renderHome();
  } else {
    renderHome();
  }
}

/* ---------- Shared Card Builders ---------- */
function buildProductCard(p) {
  return `
    <article class="product-card" onclick="navigate('product','${p.id}')">
      <div class="product-thumb-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-thumb" loading="lazy" />
      </div>
      <div class="product-body">
        <span class="product-cat">${p.categoryName}</span>
        <h3 class="product-name">${p.name}</h3>
        <button type="button" class="btn btn-primary btn-sm" onclick="event.stopPropagation(); navigate('product','${p.id}')">Read more</button>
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
  status.innerHTML = `Thank you, <strong>${v.name}</strong>! Your enquiry for <strong>${v.product}</strong> is ready. We have opened your email/WhatsApp option so our sales team receives it directly — or call <strong>${MTC_COMPANY.phonePrimary}</strong>. <br><a href="mailto:${MTC_COMPANY.email}?subject=${encodeURIComponent("Enquiry: " + v.product)}&body=${encodeURIComponent(mailBody)}" style="color:#0B6FD1;text-decoration:underline;margin-right:12px;">Open Email Draft</a> <a href="${mtcWhatsappUrl("Hello MTC, I am " + v.name + (v.company ? " from " + v.company : "") + ".\nPhone: " + v.phone + "\nProduct: " + v.product + "\nRequirement: " + v.message)}" target="_blank" rel="noopener" style="color:#166534;text-decoration:underline;">Send on WhatsApp</a>`;
  status.classList.add("show");
  document.getElementById(formId).reset();
}

function sendFormToWhatsApp(formId) {
  const v = getFormValues(formId);
  const msg = `Hello Maharashtra Tube Corporation,\nName: ${v.name || "Customer"}\nPhone: ${v.phone || "N/A"}${v.company ? "\nCompany: " + v.company : ""}\nProduct: ${v.product}\nRequirement: ${v.message || "Please share pricing and availability."}`;
  window.open(mtcWhatsappUrl(msg), "_blank", "noopener");
}

/* ---------- 1. HOME PAGE ---------- */
function renderHome() {
  const slidesHtml = MTC_HERO_SLIDES.map(
    (s, i) => `
      <div class="hero-slide ${i === currentSlide ? "active" : ""}" data-slide="${i}">
        <img src="${s.image}" alt="${s.title}" class="hero-bg" />
        <div class="hero-scrim"></div>
        <div class="container hero-content">
          <span class="hero-eyebrow">Est. 2005 &bull; Thane, Maharashtra</span>
          <h1 class="hero-title">${s.title}</h1>
          <p class="hero-subtitle">${s.subtitle}</p>
          <div class="hero-cta-row">
            <button type="button" class="btn btn-primary" onclick="navigate('${s.action}','${s.target}')">${s.ctaText}</button>
            <a href="${mtcWhatsappUrl("Hello Maharashtra Tube Corporation, I would like a quick quotation.")}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Quote</a>
          </div>
        </div>
      </div>
    `
  ).join("");

  const dotsHtml = MTC_HERO_SLIDES.map(
    (_, i) => `<button type="button" class="hero-dot ${i === currentSlide ? "active" : ""}" aria-label="Slide ${i + 1}" onclick="goToSlide(${i})"></button>`
  ).join("");

  const industriesHtml = MTC_INDUSTRIES.map(
    (ind) => `
      <div class="industry-card">
        <div class="industry-img-wrap">
          <img src="${ind.image}" alt="${ind.name}" loading="lazy" />
        </div>
        <h3>${ind.name}</h3>
        <p>${ind.desc}</p>
      </div>
    `
  ).join("");

  appRoot.innerHTML = `
    <!-- Hero Carousel -->
    <section class="hero" aria-label="Featured solutions">
      ${slidesHtml}
      <button type="button" class="hero-arrow hero-prev" aria-label="Previous slide" onclick="stepSlide(-1)">‹</button>
      <button type="button" class="hero-arrow hero-next" aria-label="Next slide" onclick="stepSlide(1)">›</button>
      <div class="hero-dots">${dotsHtml}</div>
    </section>

    <!-- Trust Metrics Strip -->
    <section class="trust-strip">
      <div class="container trust-grid">
        <div class="trust-item"><strong>20+ Years</strong><span>Trusted Since 2005</span></div>
        <div class="trust-item"><strong>32+ Products</strong><span>4 Core Industrial Categories</span></div>
        <div class="trust-item"><strong>8+ Sectors</strong><span>Nationwide Industrial Supply</span></div>
        <div class="trust-item"><strong>ISO / ASTM / IS</strong><span>Certified Material Grades</span></div>
      </div>
    </section>

    <!-- Who We Are -->
    <section class="section">
      <div class="container about-split">
        <div class="about-copy">
          <h2 class="section-heading">Who We Are?</h2>
          <p class="about-lead">Maharashtra Tube Corporation is a leading provider of high-quality valves and piping solutions.</p>
          <p><strong>Maharashtra Tube Corporation</strong> was founded in 2005 by the visionary <strong>Qamruddin Faizi</strong>, who built the company into a trusted name in the trading of pipes, valves, MS plates, and structural materials. The business has grown through a strong commitment to quality, reliability, and customer satisfaction.</p>
          <p>Today, the company is led by <strong>Arif Faizi</strong>, the proprietor, who carries on the high standards established by the founder. With a deep understanding of the market and a passion for excellence, Arif continues to steer the company toward success.</p>
          <p>The growth of Maharashtra Tube Corporation is also supported by <strong>Jabir Faizi</strong>, whose innovative ideas and strategic insights play a crucial role in driving the business forward.</p>
          <p>Together, the Faizi family remains committed to delivering top-quality products and services, ensuring the ongoing trust and loyalty of their clients across various industries.</p>
          <button type="button" class="btn btn-primary" style="margin-top:10px;" onclick="navigate('about')">Know More</button>
        </div>
        <div class="about-media">
          <img src="assets/images/who_we_are_plant.jpg" alt="Industrial plant and piping infrastructure" />
          <div class="about-badge">
            <strong>Since 2005</strong>
            <span>Quality &bull; Reliability &bull; Trust</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Products (Filterable Grid) -->
    <section class="section section-muted" id="our-products-section">
      <div class="container">
        <h2 class="section-heading center">Our Products</h2>
        <p class="section-sub center">Explore our certified inventory of MS Pipes, MS Plates &amp; Coils, Structural Materials, and Industrial Valves.</p>
        <div class="filter-controls">
          <div class="filter-tabs" id="homeFilterTabs">
            <button type="button" class="filter-tab ${homeFilter === "all" ? "active" : ""}" onclick="setHomeFilter('all')">All (${MTC_PRODUCTS.length})</button>
            ${MTC_CATEGORIES.map(
              (c) => `<button type="button" class="filter-tab ${homeFilter === c.id ? "active" : ""}" onclick="setHomeFilter('${c.id}')">${c.shortLabel}</button>`
            ).join("")}
          </div>
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input type="search" class="search-input" placeholder="Search pipes, plates, beams, valves..." value="${homeSearch}" oninput="setHomeSearch(this.value)" />
          </div>
        </div>
        <div class="products-grid cols-3" id="homeProductsGrid"></div>
        <div class="load-more-wrap" id="homeLoadMoreWrap"></div>
      </div>
    </section>

    <!-- Industries We Serve -->
    <section class="section">
      <div class="container">
        <h2 class="section-heading center">Industries We Serve</h2>
        <p class="section-sub center">Supplying critical piping, structural steel, and flow control hardware across India's core industrial sectors.</p>
        <div class="industries-grid">${industriesHtml}</div>
      </div>
    </section>

    <!-- Custom Quotation Banner -->
    <section class="quote-banner">
      <img src="assets/images/prod_lsaw_pipes.jpg" alt="Industrial piping" class="quote-banner-bg" />
      <div class="container quote-banner-inner">
        <h2>Get Custom Quotation for Your Orders</h2>
        <p>Need bulk quantities, specific schedules, IS/ASTM grades, or urgent godown dispatch? Send your requirement list for a rapid, competitive quote.</p>
        <div class="hero-cta-row">
          <button type="button" class="btn btn-primary" onclick="document.getElementById('home-get-in-touch').scrollIntoView({behavior:'smooth'})">Get Free Quote</button>
          <a href="brochure.html" target="_blank" rel="noopener" class="btn btn-outline">View Product Brochure</a>
        </div>
      </div>
    </section>

    <!-- Get In Touch -->
    <section class="section" id="home-get-in-touch">
      <div class="container contact-grid">
        <div>
          <h2 class="section-heading">Get In Touch With Us!</h2>
          <p class="section-sub">Reach our Thane office directly by phone, WhatsApp, or email — or submit your requirement on the right.</p>
          <div class="info-list" style="grid-template-columns:1fr;">
            <div class="info-item">
              <div class="info-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <a href="tel:${MTC_COMPANY.phonePrimaryRaw}">${MTC_COMPANY.phonePrimary}</a>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <a href="mailto:${MTC_COMPANY.email}">${MTC_COMPANY.email}</a>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div>
                <h4>Address (Regd. Office)</h4>
                <p>${MTC_COMPANY.regdAddress}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="enquiry-panel">
          <h3>Send a message</h3>
          <p>Instant enquiry — zero broken forms! Direct dispatch to our sales desk.</p>
          ${buildEnquiryFormHtml("homeEnquiryForm")}
        </div>
      </div>
    </section>
  `;

  updateHomeProductsGrid();
  startSlideTimer();
}

function startSlideTimer() {
  slideTimer = setInterval(() => stepSlide(1), 5500);
}

function goToSlide(index) {
  currentSlide = (index + MTC_HERO_SLIDES.length) % MTC_HERO_SLIDES.length;
  document.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  document.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

function stepSlide(delta) {
  goToSlide(currentSlide + delta);
}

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
    const matchQ = !homeSearch || p.name.toLowerCase().includes(homeSearch) || p.categoryName.toLowerCase().includes(homeSearch) || p.summary.toLowerCase().includes(homeSearch);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:32px 0;">No products matched "<strong>${homeSearch}</strong>". Try another keyword or click <strong>All</strong>.</p>`;
    wrap.innerHTML = "";
    return;
  }

  const slice = filtered.slice(0, homeVisibleCount);
  grid.innerHTML = slice.map(buildProductCard).join("");

  if (filtered.length > homeVisibleCount) {
    const remaining = filtered.length - homeVisibleCount;
    wrap.innerHTML = `<button type="button" class="btn btn-primary" onclick="loadMoreHomeProducts()">Load More (${remaining} remaining)</button>`;
  } else {
    wrap.innerHTML = filtered.length > 6 ? `<button type="button" class="btn btn-outline btn-sm" onclick="navigate('products')">Browse All Categories →</button>` : "";
  }
}

/* ---------- 2. ABOUT PAGE ---------- */
function renderAbout() {
  appRoot.innerHTML = `
    <section class="page-banner">
      <img src="assets/images/prod_black_pipes.jpg" alt="About Maharashtra Tube Corporation" class="page-banner-bg" />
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
        <div class="about-copy">
          <h2 class="section-heading">Who We Are</h2>
          <p><strong>Maharashtra Tube Corporation</strong> was founded in 2005 by the visionary <strong>Qamruddin Faizi</strong>, who built the company into a trusted name in the trading of pipes, valves, MS plates, and structural materials. The business has grown through a strong commitment to quality, reliability, and customer satisfaction.</p>
          <p>Today, the company is led by <strong>Arif Faizi</strong>, the proprietor, who carries on the high standards established by the founder. With a deep understanding of the market and a passion for excellence, Arif continues to steer the company toward success.</p>
          <p>The growth of Maharashtra Tube Corporation is also supported by <strong>Jabir Faizi</strong>, whose innovative ideas and strategic insights play a crucial role in driving the business forward.</p>
          <p>Together, the Faizi family remains committed to delivering top-quality products and services, ensuring the ongoing trust and loyalty of their clients across various industries.</p>
        </div>
        <div class="about-media">
          <img src="assets/images/about_pipes.jpg" alt="Stacked steel pipes" />
        </div>
      </div>
    </section>

    <section class="section section-muted">
      <div class="container mv-grid">
        <div class="mv-card" id="mission">
          <h2>Mission</h2>
          <p>At Maharashtra Tube Corporation, our mission is to be a leading provider of high-quality pipes, valves, MS plates, and structural materials, serving various industries with integrity and excellence. We are dedicated to building lasting relationships with our customers by consistently offering reliable products, exceptional service, and innovative solutions.</p>
          <p>Our mission is guided by a commitment to quality, customer satisfaction, and continuous improvement. We aim to empower our clients by supplying the materials they need to succeed while upholding the values of trust, transparency, and mutual respect in every aspect of our business.</p>
          <p>We are focused on growing responsibly, contributing positively to the communities we serve, and ensuring that our legacy of excellence endures for future generations.</p>
        </div>
        <div class="mv-card" id="vision">
          <h2>Vision</h2>
          <p>Our vision is to be the most trusted and preferred industrial supply partner across India and emerging global markets — recognized for product authenticity, transparent trade practices, on-time godown dispatch, and technical expertise in piping, plates, structural steel, and valves.</p>
          <p>We envision empowering infrastructure, energy, chemical, and manufacturing projects with dependable materials that stand the test of time, backed by responsive family-led accountability since 2005.</p>
        </div>
      </div>
    </section>

    <section class="qv-section">
      <img src="assets/images/quality_bg.jpg" alt="Industrial valves" class="qv-bg" />
      <div class="container qv-grid">
        <div class="qv-card" id="quality">
          <span class="qv-pill">Quality</span>
          <p>At Maharashtra Tube Corporation, quality is at the heart of everything we do. We are dedicated to providing our customers with products that meet the highest standards of durability, reliability, and performance. This commitment to quality is reflected in every aspect of our business — from the careful selection of raw materials to the final delivery of our products.</p>
          <p>We follow strict quality control measures, ensuring that each pipe, valve, MS plate, and structural material we supply is thoroughly inspected and tested to meet both industry standards and our own rigorous benchmarks.</p>
          <p>Our commitment to quality goes beyond simply meeting expectations; it's about exceeding them and solidifying our reputation as a leader in the trading industry.</p>
        </div>
        <div class="qv-card" id="global-vision">
          <span class="qv-pill">Global Vision</span>
          <p>Maharashtra Tube Corporation envisions expanding its presence beyond national borders, aspiring to establish itself as a global leader in the trading of pipes, valves, MS plates, and structural materials. Our goal is to harness our expertise, innovation, and commitment to quality to serve clients across international markets.</p>
          <p>As we embark on this global journey, we are dedicated to understanding and fulfilling the diverse needs of customers worldwide, building strong, enduring partnerships that contribute to infrastructure and industrial projects around the globe.</p>
          <p>Our global vision is rooted in the principles of excellence, integrity, and respect for cultural diversity.</p>
        </div>
      </div>
    </section>
  `;
}

/* ---------- 3. PRODUCTS OVERVIEW PAGE ---------- */
function renderProductsOverview() {
  appRoot.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="section-heading" style="color:var(--brand-blue);">Products</h1>
        <p class="section-sub">Browse all four product categories or jump directly to any specification sheet below.</p>
        <div class="categories-grid">
          ${MTC_CATEGORIES.map(
            (c) => `
              <div class="category-card" onclick="navigate('category','${c.id}')">
                <img src="${c.image}" alt="${c.name}" />
                <div class="category-overlay">
                  <h3>${c.name}</h3>
                  <span>${c.countLabel}</span>
                </div>
              </div>
            `
          ).join("")}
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

/* ---------- 4. CATEGORY PAGE ---------- */
function renderCategory(catId) {
  const cat = MTC_CATEGORIES.find((c) => c.id === catId) || MTC_CATEGORIES[0];
  const items = MTC_PRODUCTS.filter((p) => p.categoryId === cat.id);

  appRoot.innerHTML = `
    <section class="section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home" onclick="navigate('home'); return false;">Home</a>
          <span>/</span>
          <a href="#products" onclick="navigate('products'); return false;">Products</a>
          <span>/</span>
          <span>${cat.name}</span>
        </nav>
        <h1 class="section-heading" style="color:var(--brand-blue);">${cat.name}</h1>
        <p class="section-sub">${cat.description}</p>
        <div class="filter-tabs" style="justify-content:flex-start;margin-bottom:32px;">
          ${MTC_CATEGORIES.map(
            (c) => `<button type="button" class="filter-tab ${c.id === cat.id ? "active" : ""}" onclick="navigate('category','${c.id}')">${c.name} (${MTC_PRODUCTS.filter((p) => p.categoryId === c.id).length})</button>`
          ).join("")}
        </div>
        <div class="products-grid">
          ${items.map(buildProductCard).join("")}
        </div>
      </div>
    </section>
  `;
}

/* ---------- 5. PRODUCT DETAIL PAGE ---------- */
function renderProductDetail(productId) {
  const p = MTC_PRODUCTS.find((x) => x.id === productId) || MTC_PRODUCTS[0];
  const related = MTC_PRODUCTS.filter((x) => x.categoryId === p.categoryId && x.id !== p.id).slice(0, 4);

  appRoot.innerHTML = `
    <section class="section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home" onclick="navigate('home'); return false;">Home</a>
          <span>/</span>
          <a href="#products" onclick="navigate('products'); return false;">Products</a>
          <span>/</span>
          <a href="#category/${p.categoryId}" onclick="navigate('category','${p.categoryId}'); return false;">${p.categoryName}</a>
          <span>/</span>
          <span>${p.name}</span>
        </nav>

        <div class="detail-layout">
          <div class="detail-image-card">
            <img src="${p.image}" alt="${p.name}" />
          </div>

          <div>
            <h1 class="detail-title">${p.name}</h1>
            <p class="detail-summary">${p.summary}</p>

            <div class="spec-block">
              <h3>Grades:</h3>
              <ul class="spec-list">
                ${p.grades.map((g) => `<li><strong>${g.standard}:</strong> ${g.detail}</li>`).join("")}
              </ul>
            </div>

            <div class="spec-block">
              <h3>Sizes:</h3>
              <ul class="spec-list">
                ${p.sizes.map((s) => `<li><strong>${s.label}:</strong> ${s.value}</li>`).join("")}
              </ul>
            </div>

            <div class="spec-block">
              <h3>Applications:</h3>
              <ul class="spec-list">
                ${p.applications.map((a) => `<li><strong>${a.title}:</strong> ${a.detail}</li>`).join("")}
              </ul>
            </div>

            <p style="color:var(--ink-secondary);margin:14px 0 0;">${p.closingNote}</p>

            <div class="detail-actions">
              <a href="${mtcWhatsappUrl(`Hello Maharashtra Tube Corporation, I need a quotation for *${p.name}* (${p.categoryName}). Please share rates and stock availability.`)}" target="_blank" rel="noopener" class="btn btn-whatsapp">Get Quote on WhatsApp</a>
              <button type="button" class="btn btn-primary" onclick="document.getElementById('detail-enquiry-box').scrollIntoView({behavior:'smooth'})">Request Formal Quote</button>
              <a href="tel:${MTC_COMPANY.phonePrimaryRaw}" class="btn btn-outline">Call ${MTC_COMPANY.phonePrimary}</a>
            </div>

            <div class="detail-meta">
              Category: <a href="#category/${p.categoryId}" onclick="navigate('category','${p.categoryId}'); return false;">${p.categoryName}</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-muted" id="detail-enquiry-box">
      <div class="container" style="max-width:760px;">
        <div class="enquiry-panel">
          <h3>Enquire About ${p.name}</h3>
          <p>Share your required grade, size, schedule/thickness, and quantity for an instant quote.</p>
          ${buildEnquiryFormHtml("detailEnquiryForm", p.name)}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-heading">Related products</h2>
        <div class="products-grid" style="margin-top:24px;">
          ${related.map(buildProductCard).join("")}
        </div>
      </div>
    </section>
  `;
}

/* ---------- 6. CONTACT PAGE ---------- */
function renderContact() {
  appRoot.innerHTML = `
    <section class="page-banner">
      <img src="assets/images/prod_erw_pipes.jpg" alt="Contact Maharashtra Tube Corporation" class="page-banner-bg" />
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
        <div>
          <h2 class="section-heading">Contact Us</h2>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div>
                <h4>Office Address:</h4>
                <p>${MTC_COMPANY.officeAddress}</p>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">🏢</div>
              <div>
                <h4>Regd. Office:</h4>
                <p>${MTC_COMPANY.regdAddress}</p>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">🚚</div>
              <div>
                <h4>Godown Address:</h4>
                <p>${MTC_COMPANY.godownAddress}<br><strong>Phone:</strong> <a href="tel:${MTC_COMPANY.phoneGodownRaw}">${MTC_COMPANY.phoneGodown}</a></p>
              </div>
            </div>
            <div>
              <div class="info-item" style="margin-bottom:20px;">
                <div class="info-icon" style="background:var(--whatsapp);">💬</div>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="${mtcWhatsappUrl("Hello Maharashtra Tube Corporation!")}" target="_blank" rel="noopener">${MTC_COMPANY.phonePrimary}</a>
                </div>
              </div>
              <div class="info-item">
                <div class="info-icon">✉️</div>
                <div>
                  <h4>Email Us</h4>
                  <a href="mailto:${MTC_COMPANY.email}">${MTC_COMPANY.email}</a>
                </div>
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

        <div class="enquiry-panel">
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

// Initial boot
handleHash();
