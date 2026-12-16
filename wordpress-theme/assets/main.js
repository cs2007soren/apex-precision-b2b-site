/**
 * ApexPrecision Manufacturing Co., Ltd.
 * Core Interactive Logic: Filtering, Spec Detail, RFQ Workflow, GA4 Event Hook & EN/ZH Bilingual Support
 */

(function () {
  "use strict";

  const DATA = window.APEX_DATA || {};
  const I18N = window.APEX_I18N || {
    getLang: () => "en",
    setLang: () => {},
    apply: () => {},
    PRODUCTS_ZH: {},
    RESOURCES_ZH: {},
    FAQS_ZH: [],
    LABELS_ZH: {}
  };

  function isZh() {
    return I18N.getLang() === "zh";
  }

  function getLocalizedProduct(p) {
    if (!isZh() || !I18N.PRODUCTS_ZH || !I18N.PRODUCTS_ZH[p.sku]) {
      return p;
    }
    const z = I18N.PRODUCTS_ZH[p.sku];
    return Object.assign({}, p, {
      name: z.name || p.name,
      category: z.category || p.category,
      industry: z.industry || p.industry,
      surfaceFinish: z.surfaceFinish || p.surfaceFinish,
      moq: z.moq || p.moq,
      leadTime: z.leadTime || p.leadTime,
      summary: z.summary || p.summary,
      zhSpecs: z.specs || null
    });
  }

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

  // Language Switcher Initialization
  function initLanguageSwitcher() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        I18N.setLang(btn.getAttribute("data-lang-btn"));
      });
    });
    I18N.apply(I18N.getLang());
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
  function createProductCard(rawProduct) {
    const p = getLocalizedProduct(rawProduct);
    const zh = isZh();
    const L = I18N.LABELS_ZH || {};
    const detailUrl = "product-detail.html?id=" + encodeURIComponent(rawProduct.sku);
    const rfqUrl =
      "contact.html?sku=" +
      encodeURIComponent(rawProduct.sku) +
      "&material=" +
      encodeURIComponent(rawProduct.material);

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
            <li><span>${zh ? L.material : "Material"}</span><span>${escapeHtml(p.material)}</span></li>
            <li><span>${zh ? L.industry : "Industry"}</span><span>${escapeHtml(p.industry)}</span></li>
            <li><span>${zh ? L.moqLead : "MOQ / Lead Time"}</span><span>${escapeHtml(p.moq)} · ${escapeHtml(p.leadTime)}</span></li>
          </ul>
          <div class="card-actions">
            <a href="${detailUrl}" class="btn btn-outline btn-sm">${zh ? L.specsBtn : "Specs &amp; PDF"}</a>
            <a href="${rfqUrl}" class="btn btn-primary btn-sm">${zh ? L.quoteBtn : "Request Quote"}</a>
          </div>
        </div>
      </article>
    `;
  }

  // Home Featured Products (Show top 4)
  function renderHomeFeatured() {
    const grid = document.getElementById("homeFeaturedGrid");
    if (!grid || !DATA.products) return;
    grid.innerHTML = DATA.products.slice(0, 4).map(createProductCard).join("");
  }

  // GEO FAQ Accordion Rendering
  function renderFaqList() {
    const container = document.getElementById("geoFaqList");
    if (!container || !DATA.faqs) return;
    const list = isZh() && I18N.FAQS_ZH && I18N.FAQS_ZH.length ? I18N.FAQS_ZH : DATA.faqs;
    container.innerHTML = list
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
  let productsFilterController = null;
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
          const lp = getLocalizedProduct(p);
          const hay = (p.sku + " " + p.name + " " + lp.name + " " + p.material + " " + p.summary + " " + lp.summary + " " + p.industry).toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = isZh()
          ? "共 " + matched.length + (I18N.LABELS_ZH.countSuffix || " 款精密零件")
          : matched.length + " matching precision components";
      }

      if (!matched.length) {
        const zh = isZh();
        const L = I18N.LABELS_ZH || {};
        grid.innerHTML = `
          <div class="panel" style="grid-column: 1 / -1; text-align:center; padding:42px 20px;">
            <h3 style="margin-bottom:8px;">${zh ? L.noMatchTitle : "No exact standard SKU matches those filters"}</h3>
            <p style="color:var(--color-text-muted); margin-bottom:16px;">${zh ? L.noMatchDesc : "We manufacture 100% custom OEM parts from your 3D STEP/IGES CAD drawings."}</p>
            <a href="contact.html" class="btn btn-primary">${zh ? L.noMatchBtn : "Send Custom Drawing for Quote"}</a>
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

    if (searchEl) searchEl.addEventListener("input", renderFiltered);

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

    productsFilterController = renderFiltered;
    renderFiltered();
  }

  // Product Detail Page Renderer
  function renderProductDetail() {
    const titleEl = document.getElementById("detailTitle");
    if (!titleEl || !DATA.products) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "APX-CNC-501";
    const rawProduct = DATA.products.find((p) => p.sku === id) || DATA.products[0];
    const product = getLocalizedProduct(rawProduct);
    const zh = isZh();

    document.title = product.name + " (" + product.sku + ") | ApexPrecision Mfg";
    const bc = document.getElementById("detailBreadcrumbName");
    if (bc) bc.textContent = product.sku;

    document.getElementById("detailSku").textContent = (zh ? I18N.LABELS_ZH.skuPrefix : "SKU: ") + product.sku;
    document.getElementById("detailCategory").textContent = product.category;
    document.getElementById("detailTitle").textContent = product.name;
    document.getElementById("detailSummary").textContent = product.summary;

    const imgEl = document.getElementById("detailImage");
    if (imgEl) {
      imgEl.src = rawProduct.image;
      imgEl.alt = product.name + " - " + rawProduct.material;
    }

    const certsEl = document.getElementById("detailCerts");
    if (certsEl) {
      certsEl.innerHTML = rawProduct.certifications
        .map((c) => `<span class="tag tag-blue">${escapeHtml(c)}</span>`)
        .join("");
    }

    const tableBody = document.getElementById("detailSpecsBody");
    if (tableBody) {
      const entries = Object.entries(rawProduct.specs).map(function ([k, v]) {
        if (zh && product.zhSpecs && product.zhSpecs[k]) {
          return product.zhSpecs[k];
        }
        return [k, v];
      });
      tableBody.innerHTML = entries
        .map(
          ([label, val]) => `
        <tr>
          <th>${escapeHtml(label)}</th>
          <td>${escapeHtml(val)}</td>
        </tr>
      `
        )
        .join("");
    }

    const rfqUrl =
      "contact.html?sku=" +
      encodeURIComponent(rawProduct.sku) +
      "&material=" +
      encodeURIComponent(rawProduct.material);

    const rfqBtn = document.getElementById("detailRfqBtn");
    if (rfqBtn) rfqBtn.href = rfqUrl;

    const stickyRfq = document.getElementById("mobileStickyRfq");
    if (stickyRfq) stickyRfq.href = rfqUrl;

    const pdfBtn = document.getElementById("detailPdfBtn");
    if (pdfBtn) {
      pdfBtn.href = rawProduct.datasheet;
      pdfBtn.setAttribute("data-pdf-doc", rawProduct.sku + "-Datasheet.pdf");
    }

    const relatedEl = document.getElementById("relatedProductsGrid");
    if (relatedEl) {
      const related = DATA.products.filter((p) => p.sku !== rawProduct.sku).slice(0, 3);
      relatedEl.innerHTML = related.map(createProductCard).join("");
    }

    if (!document.getElementById("productJsonLd")) {
      const schema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        name: rawProduct.name,
        sku: rawProduct.sku,
        description: rawProduct.summary,
        material: rawProduct.material,
        brand: { "@type": "Brand", name: "ApexPrecision Manufacturing" },
        manufacturer: { "@type": "Organization", name: "ApexPrecision Manufacturing Co., Ltd." }
      };
      const script = document.createElement("script");
      script.id = "productJsonLd";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }

  // Technical Resources Page Renderer
  function renderResourcesPage() {
    const grid = document.getElementById("resourcesCatalogGrid");
    if (!grid || !DATA.resources) return;
    const zh = isZh();

    const docCards = DATA.resources
      .map(function (r) {
        const z = zh && I18N.RESOURCES_ZH[r.id] ? I18N.RESOURCES_ZH[r.id] : null;
        const title = z ? z.title : r.title;
        const type = z ? z.type : r.type;
        const pages = z ? z.pages : r.pages;
        const desc = z ? z.desc : r.desc;
        const btnLabel = z ? z.btn + " (" + r.updated + ")" : "Download PDF (" + r.updated + ")";
        return `
      <article class="card">
        <div class="card-body">
          <div class="card-meta">
            <span class="tag tag-blue">${escapeHtml(type)}</span>
            <span class="tag">${escapeHtml(pages)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(title)}</h3>
          <p class="card-text">${escapeHtml(desc)}</p>
          <div class="card-actions" style="margin-top:auto;">
            <a href="${escapeHtml(r.file)}" target="_blank" download class="btn btn-primary btn-sm" data-pdf-doc="${escapeHtml(r.id)}.pdf">${escapeHtml(btnLabel)}</a>
          </div>
        </div>
      </article>
    `;
      })
      .join("");

    grid.innerHTML = docCards;

    const sheetTable = document.getElementById("partDatasheetRows");
    if (sheetTable && DATA.products) {
      sheetTable.innerHTML = DATA.products
        .map(function (raw) {
          const p = getLocalizedProduct(raw);
          return `
        <tr>
          <td><strong>${escapeHtml(p.sku)}</strong></td>
          <td>${escapeHtml(p.name)}</td>
          <td>${escapeHtml(p.material)} · ${escapeHtml(p.tolerance)}</td>
          <td><a href="${escapeHtml(raw.datasheet)}" target="_blank" download class="btn btn-outline btn-sm" data-pdf-doc="${escapeHtml(p.sku)}-Datasheet.pdf">${zh ? I18N.LABELS_ZH.pdfSheetBtn : "PDF Datasheet &darr;"}</a></td>
        </tr>
      `;
        })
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
        if (f) {
          fileStatus.textContent = (isZh() ? "已选择图纸文件：" : "Selected CAD/PDF file: ") + f.name + " (" + Math.max(1, Math.round(f.size / 1024)) + " KB)";
        } else {
          fileStatus.textContent = isZh()
            ? I18N.UI_ZH["con.fileEmpty"]
            : "No file selected (STEP, IGES, DWG, or PDF supported)";
        }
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

      const endpoint = form.getAttribute("data-endpoint");
      if (endpoint && endpoint.startsWith("https://")) {
        try {
          await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
        } catch (err) {
          // Continue with local receipt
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
        const zh = isZh();
        receiptEl.innerHTML = zh
          ? `
          <strong>询盘工单号：</strong> ${escapeHtml(ticketId)}<br />
          <strong>参考零件 / SKU：</strong> ${escapeHtml(payload.sku || "定制图纸")}<br />
          <strong>材质与公差：</strong> ${escapeHtml(payload.material)} · ${escapeHtml(payload.tolerance)}<br />
          <strong>采购数量：</strong> ${escapeHtml(payload.quantity)} 件<br />
          <strong>工程回复邮箱：</strong> ${escapeHtml(payload.email)} (${escapeHtml(payload.company)})
        `
          : `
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

  function renderDynamicSections() {
    renderHomeFeatured();
    renderFaqList();
    if (productsFilterController) productsFilterController();
    renderProductDetail();
    renderResourcesPage();
  }

  document.addEventListener("apex:langchange", renderDynamicSections);

  document.addEventListener("DOMContentLoaded", function () {
    initLanguageSwitcher();
    initMobileNav();
    initDownloadTracking();
    initProductsCatalog();
    renderDynamicSections();
    initRfqForm();
  });
})();
