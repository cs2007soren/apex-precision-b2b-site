/**
 * ApexPrecision Manufacturing Co., Ltd.
 * Core Interactive Logic: Filtering, Spec Detail, RFQ Workflow, GA4 Event Hook
 */

(function () {
  "use strict";

  const DATA = window.APEX_DATA || {};

  // Lightweight Analytics Helper (GA4 + Local Event Verification Log)
  window.apexTrackEvent = function (eventName, params) {
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params || {});
      }
      const logs = JSON.parse(localStorage.getItem("apex_analytics_log") || "[]");
      logs.unshift({
        event: eventName,
        params: params || {},
        timestamp: new Date().toISOString(),
        page: window.location.pathname.split("/").pop() || "index.html"
      });
      localStorage.setItem("apex_analytics_log", JSON.stringify(logs.slice(0, 50)));
    } catch (e) {
      // Ignore storage failures in private browsing
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Mobile Menu Toggle
  function initMobileNav() {
    const btn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("mainNav");
    if (!btn || !nav) return;

    btn.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Track PDF Downloads
  function initDownloadTracking() {
    document.addEventListener("click", function (e) {
      const link = e.target.closest("a[data-pdf-doc]");
      if (link) {
        window.apexTrackEvent("file_download", {
          file_name: link.getAttribute("data-pdf-doc"),
          link_url: link.getAttribute("href")
        });
      }
    });
  }

  // Build Product Card HTML
  function createProductCard(p) {
    const detailUrl = "product-detail.html?id=" + encodeURIComponent(p.sku);
    const rfqUrl =
      "contact.html?sku=" +
      encodeURIComponent(p.sku) +
      "&material=" +
      encodeURIComponent(p.material);

    return `
      <article class="card">
        <div class="card-img-wrap">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)} - ${escapeHtml(p.material)}" loading="lazy" />
          <span class="card-badge-corner">${escapeHtml(p.sku)}</span>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="tag tag-blue">${escapeHtml(p.category)}</span>
            <span class="tag">${escapeHtml(p.tolerance)}</span>
          </div>
          <h3 class="card-title"><a href="${detailUrl}" style="color:inherit;">${escapeHtml(p.name)}</a></h3>
          <p class="card-text">${escapeHtml(p.summary)}</p>
          <ul class="spec-mini-list">
            <li><span>Material</span><span>${escapeHtml(p.material)}</span></li>
            <li><span>Industry</span><span>${escapeHtml(p.industry)}</span></li>
            <li><span>MOQ / Lead Time</span><span>${escapeHtml(p.moq)} · ${escapeHtml(p.leadTime)}</span></li>
          </ul>
          <div class="card-actions">
            <a href="${detailUrl}" class="btn btn-outline btn-sm">Specs &amp; PDF</a>
            <a href="${rfqUrl}" class="btn btn-primary btn-sm">Request Quote</a>
          </div>
        </div>
      </article>
    `;
  }

  // Home Featured Products (Show top 4)
  function initHomeFeatured() {
    const grid = document.getElementById("homeFeaturedGrid");
    if (!grid || !DATA.products) return;
    grid.innerHTML = DATA.products.slice(0, 4).map(createProductCard).join("");
  }

  // GEO FAQ Accordion Rendering
  function initFaqList() {
    const container = document.getElementById("geoFaqList");
    if (!container || !DATA.faqs) return;
    container.innerHTML = DATA.faqs
      .map(
        (item, idx) => `
      <details class="faq-item"${idx === 0 ? " open" : ""}>
        <summary>${escapeHtml(item.q)}</summary>
        <p>${escapeHtml(item.a)}</p>
      </details>
    `
      )
      .join("");
  }

  // Products Catalog Page Filtering
  function initProductsCatalog() {
    const grid = document.getElementById("productsGrid");
    if (!grid || !DATA.products) return;

    const catEl = document.getElementById("filterCategory");
    const matEl = document.getElementById("filterMaterial");
    const tolEl = document.getElementById("filterTolerance");
    const indEl = document.getElementById("filterIndustry");
    const searchEl = document.getElementById("filterSearch");
    const countEl = document.getElementById("productResultCount");
    const resetBtn = document.getElementById("resetFiltersBtn");

    // Pre-apply query parameters from URL if present
    const params = new URLSearchParams(window.location.search);
    if (params.get("category") && catEl) catEl.value = params.get("category");
    if (params.get("industry") && indEl) indEl.value = params.get("industry");
    if (params.get("material") && matEl) matEl.value = params.get("material");

    function renderFiltered() {
      const cat = catEl ? catEl.value : "all";
      const mat = matEl ? matEl.value : "all";
      const tol = tolEl ? tolEl.value : "all";
      const ind = indEl ? indEl.value : "all";
      const query = searchEl ? searchEl.value.trim().toLowerCase() : "";

      const matched = DATA.products.filter(function (p) {
        if (cat !== "all" && p.category !== cat) return false;
        if (mat !== "all" && p.material !== mat) return false;
        if (tol !== "all" && p.tolerance !== tol) return false;
        if (ind !== "all" && p.industry !== ind) return false;
        if (query) {
          const hay = (p.sku + " " + p.name + " " + p.material + " " + p.summary + " " + p.industry).toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = matched.length + " matching precision components";
      }

      if (!matched.length) {
        grid.innerHTML = `
          <div class="panel" style="grid-column: 1 / -1; text-align:center; padding:42px 20px;">
            <h3 style="margin-bottom:8px;">No exact standard SKU matches those filters</h3>
            <p style="color:var(--color-text-muted); margin-bottom:16px;">We manufacture 100% custom OEM parts from your 3D STEP/IGES CAD drawings.</p>
            <a href="contact.html" class="btn btn-primary">Send Custom Drawing for Quote</a>
          </div>
        `;
      } else {
        grid.innerHTML = matched.map(createProductCard).join("");
      }
    }

    [catEl, matEl, tolEl, indEl].forEach(function (el) {
      if (el) {
        el.addEventListener("change", function () {
          renderFiltered();
          window.apexTrackEvent("product_filter", {
            category: catEl ? catEl.value : "",
            material: matEl ? matEl.value : "",
            tolerance: tolEl ? tolEl.value : "",
            industry: indEl ? indEl.value : ""
          });
        });
      }
    });

    if (searchEl) {
      searchEl.addEventListener("input", renderFiltered);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (catEl) catEl.value = "all";
        if (matEl) matEl.value = "all";
        if (tolEl) tolEl.value = "all";
        if (indEl) indEl.value = "all";
        if (searchEl) searchEl.value = "";
        renderFiltered();
      });
    }

    renderFiltered();
  }

  // Product Detail Page Renderer
  function initProductDetail() {
    const titleEl = document.getElementById("detailTitle");
    if (!titleEl || !DATA.products) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "APX-CNC-501";
    const product = DATA.products.find((p) => p.sku === id) || DATA.products[0];

    document.title = product.name + " (" + product.sku + ") | ApexPrecision Mfg";
    const bc = document.getElementById("detailBreadcrumbName");
    if (bc) bc.textContent = product.sku;

    document.getElementById("detailSku").textContent = "SKU: " + product.sku;
    document.getElementById("detailCategory").textContent = product.category;
    document.getElementById("detailTitle").textContent = product.name;
    document.getElementById("detailSummary").textContent = product.summary;

    const imgEl = document.getElementById("detailImage");
    if (imgEl) {
      imgEl.src = product.image;
      imgEl.alt = product.name + " - " + product.material;
    }

    const certsEl = document.getElementById("detailCerts");
    if (certsEl) {
      certsEl.innerHTML = product.certifications
        .map((c) => `<span class="tag tag-blue">${escapeHtml(c)}</span>`)
        .join("");
    }

    const tableBody = document.getElementById("detailSpecsBody");
    if (tableBody) {
      tableBody.innerHTML = Object.entries(product.specs)
        .map(
          ([k, v]) => `
        <tr>
          <th>${escapeHtml(k)}</th>
          <td>${escapeHtml(v)}</td>
        </tr>
      `
        )
        .join("");
    }

    const rfqUrl =
      "contact.html?sku=" +
      encodeURIComponent(product.sku) +
      "&material=" +
      encodeURIComponent(product.material);

    const rfqBtn = document.getElementById("detailRfqBtn");
    if (rfqBtn) rfqBtn.href = rfqUrl;

    const stickyRfq = document.getElementById("mobileStickyRfq");
    if (stickyRfq) stickyRfq.href = rfqUrl;

    const pdfBtn = document.getElementById("detailPdfBtn");
    if (pdfBtn) {
      pdfBtn.href = product.datasheet;
      pdfBtn.setAttribute("data-pdf-doc", product.sku + "-Datasheet.pdf");
    }

    // Related Products
    const relatedEl = document.getElementById("relatedProductsGrid");
    if (relatedEl) {
      const related = DATA.products.filter((p) => p.sku !== product.sku).slice(0, 3);
      relatedEl.innerHTML = related.map(createProductCard).join("");
    }

    // Inject Product JSON-LD Schema for SEO & GEO
    const schema = {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: product.name,
      sku: product.sku,
      description: product.summary,
      material: product.material,
      brand: {
        "@type": "Brand",
        name: "ApexPrecision Manufacturing"
      },
      manufacturer: {
        "@type": "Organization",
        name: "ApexPrecision Manufacturing Co., Ltd."
      }
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  // Technical Resources Page Renderer
  function initResourcesPage() {
    const grid = document.getElementById("resourcesCatalogGrid");
    if (!grid || !DATA.resources) return;

    const docCards = DATA.resources
      .map(
        (r) => `
      <article class="card">
        <div class="card-body">
          <div class="card-meta">
            <span class="tag tag-blue">${escapeHtml(r.type)}</span>
            <span class="tag">${escapeHtml(r.pages)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(r.title)}</h3>
          <p class="card-text">${escapeHtml(r.desc)}</p>
          <div class="card-actions" style="margin-top:auto;">
            <a href="${escapeHtml(r.file)}" target="_blank" download class="btn btn-primary btn-sm" data-pdf-doc="${escapeHtml(r.id)}.pdf">Download PDF (${escapeHtml(r.updated)})</a>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.innerHTML = docCards;

    const sheetTable = document.getElementById("partDatasheetRows");
    if (sheetTable && DATA.products) {
      sheetTable.innerHTML = DATA.products
        .map(
          (p) => `
        <tr>
          <td><strong>${escapeHtml(p.sku)}</strong></td>
          <td>${escapeHtml(p.name)}</td>
          <td>${escapeHtml(p.material)} · ${escapeHtml(p.tolerance)}</td>
          <td><a href="${escapeHtml(p.datasheet)}" target="_blank" download class="btn btn-outline btn-sm" data-pdf-doc="${escapeHtml(p.sku)}-Datasheet.pdf">PDF Datasheet &darr;</a></td>
        </tr>
      `
        )
        .join("");
    }
  }

  // RFQ Inquiry Form Handler
  function initRfqForm() {
    const form = document.getElementById("rfqForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const skuInput = document.getElementById("rfqSku");
    const matSelect = document.getElementById("rfqMaterial");

    if (params.get("sku") && skuInput) {
      skuInput.value = params.get("sku");
    }
    if (params.get("material") && matSelect) {
      const targetMat = params.get("material");
      for (let i = 0; i < matSelect.options.length; i++) {
        if (matSelect.options[i].value === targetMat) {
          matSelect.selectedIndex = i;
          break;
        }
      }
    }

    const fileInput = document.getElementById("rfqDrawing");
    const fileStatus = document.getElementById("rfqFileName");
    if (fileInput && fileStatus) {
      fileInput.addEventListener("change", function () {
        const f = fileInput.files && fileInput.files[0];
        fileStatus.textContent = f
          ? "Selected CAD/PDF file: " + f.name + " (" + Math.max(1, Math.round(f.size / 1024)) + " KB)"
          : "No file selected (STEP, IGES, DWG, or PDF supported)";
      });
    }

    const successBox = document.getElementById("rfqSuccessBox");
    const receiptEl = document.getElementById("rfqReceiptDetails");
    const downloadSummaryBtn = document.getElementById("downloadRfqSummaryBtn");

    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const ticketId = "RFQ-2026-" + Math.floor(1000 + Math.random() * 9000);
      const payload = {
        ticketId: ticketId,
        submittedAt: new Date().toISOString(),
        fullName: document.getElementById("rfqName").value.trim(),
        company: document.getElementById("rfqCompany").value.trim(),
        email: document.getElementById("rfqEmail").value.trim(),
        country: document.getElementById("rfqCountry").value.trim(),
        sku: skuInput ? skuInput.value.trim() : "Custom OEM Drawing",
        material: matSelect ? matSelect.value : "",
        tolerance: document.getElementById("rfqTolerance").value,
        quantity: document.getElementById("rfqQuantity").value,
        finish: document.getElementById("rfqFinish").value,
        notes: document.getElementById("rfqNotes").value.trim()
      };

      // Optional remote endpoint (if user sets data-endpoint on #rfqForm, e.g., Formspree/Web3Forms)
      const endpoint = form.getAttribute("data-endpoint");
      if (endpoint && endpoint.startsWith("https://")) {
        try {
          await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
        } catch (err) {
          // Continue cleanly with local confirmation receipt
        }
      }

      try {
        const saved = JSON.parse(localStorage.getItem("apex_rfq_submissions") || "[]");
        saved.unshift(payload);
        localStorage.setItem("apex_rfq_submissions", JSON.stringify(saved.slice(0, 20)));
      } catch (err) {
        // Ignore storage error
      }

      window.apexTrackEvent("generate_lead", {
        ticket_id: ticketId,
        sku: payload.sku,
        material: payload.material,
        quantity: payload.quantity
      });

      if (receiptEl) {
        receiptEl.innerHTML = `
          <strong>Ticket ID:</strong> ${escapeHtml(ticketId)}<br />
          <strong>Reference Part / SKU:</strong> ${escapeHtml(payload.sku || "Custom Drawing")}<br />
          <strong>Material &amp; Tolerance:</strong> ${escapeHtml(payload.material)} · ${escapeHtml(payload.tolerance)}<br />
          <strong>Target Quantity:</strong> ${escapeHtml(payload.quantity)} pcs<br />
          <strong>Engineering Reply To:</strong> ${escapeHtml(payload.email)} (${escapeHtml(payload.company)})
        `;
      }

      if (downloadSummaryBtn) {
        const summaryText =
          "APEXPRECISION MFG - TECHNICAL RFQ RECEIPT\n" +
          "========================================\n" +
          "Ticket ID: " + payload.ticketId + "\n" +
          "Timestamp: " + payload.submittedAt + "\n" +
          "Contact: " + payload.fullName + " (" + payload.company + ", " + payload.country + ")\n" +
          "Email: " + payload.email + "\n" +
          "Part / SKU: " + (payload.sku || "Custom CAD") + "\n" +
          "Material: " + payload.material + "\n" +
          "Tolerance: " + payload.tolerance + "\n" +
          "Surface Finish: " + payload.finish + "\n" +
          "Quantity: " + payload.quantity + " pcs\n" +
          "Engineering Notes:\n" + (payload.notes || "N/A") + "\n";
        const blob = new Blob([summaryText], { type: "text/plain;charset=utf-8" });
        downloadSummaryBtn.href = URL.createObjectURL(blob);
        downloadSummaryBtn.download = ticketId + "-Summary.txt";
      }

      if (successBox) {
        successBox.classList.add("visible");
        successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initDownloadTracking();
    initHomeFeatured();
    initFaqList();
    initProductsCatalog();
    initProductDetail();
    initResourcesPage();
    initRfqForm();
  });
})();
