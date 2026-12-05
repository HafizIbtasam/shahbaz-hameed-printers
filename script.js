document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle (All Pages)
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");
        productCards.forEach((card) => {
          if (category === "all" || card.getAttribute("data-category") === category) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  const paperButtons = document.querySelectorAll(".paper-select-btn");
  const paperTitle = document.getElementById("inspectorTitle");
  const paperDesc = document.getElementById("inspectorDesc");
  const paperBestFor = document.getElementById("inspectorBestFor");
  const paperGsm = document.getElementById("inspectorGsm");

  const paperData = {
    bleach: {
      title: "Bleach Card (SBS - Solid Bleached Sulfate)",
      gsm: "250 GSM – 400 GSM",
      desc: "Bright white coated board on both sides with exceptional ink holdout and fold endurance.",
      bestFor: "Cosmetic boxes, pharmaceutical cartons, children's book covers, and premium retail packaging."
    },
    boxboard: {
      title: "Duplex Boxboard (Grey Back / White Back)",
      gsm: "230 GSM – 450 GSM",
      desc: "High-stiffness multi-layer board designed for structural rigidity and cost-effective bulk cartons.",
      bestFor: "Food packaging, shoe boxes, garment cartons, and wholesale product outer boxes."
    },
    artpaper: {
      title: "Gloss & Matte Art Paper",
      gsm: "115 GSM – 170 GSM",
      desc: "Smooth clay-coated paper engineered for sharp high-resolution CMYK halftone printing.",
      bestFor: "Commercial brochures, product flyers, company catalogs, and inside pages of educational books."
    },
    offset: {
      title: "Uncoated Offset Writing Paper",
      gsm: "70 GSM – 100 GSM",
      desc: "Glare-free, pencil- and pen-friendly natural paper stock with strong tear resistance.",
      bestFor: "Children's reading & writing workbooks, school notebooks, letterheads, and instruction manuals."
    }
  };

  if (paperButtons.length > 0 && paperTitle) {
    paperButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        paperButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const key = btn.getAttribute("data-paper");
        const info = paperData[key];
        if (info) {
          paperTitle.textContent = info.title;
          paperGsm.textContent = info.gsm;
          paperDesc.textContent = info.desc;
          paperBestFor.textContent = info.bestFor;
        }
      });
    });
  }

  const quoteForm = document.getElementById("quoteForm");
  const productSelect = document.getElementById("productType");
  const paperSelect = document.getElementById("paperStock");
  const finishSelect = document.getElementById("finishType");
  const qtyInput = document.getElementById("quantity");

  const unitPriceEl = document.getElementById("unitPrice");
  const discountEl = document.getElementById("bulkDiscount");
  const totalPriceEl = document.getElementById("totalPrice");

  function calculateQuote() {
    if (!productSelect || !qtyInput) return;

    const baseRate = parseFloat(productSelect.value) || 0;
    const paperMultiplier = parseFloat(paperSelect.value) || 1;
    const finishAddon = parseFloat(finishSelect.value) || 0;
    const qty = Math.max(100, parseInt(qtyInput.value) || 100);

    let unitCost = baseRate * paperMultiplier + finishAddon;
    let discountPercent = 0;

    if (qty >= 5000) {
      discountPercent = 0.20;
    } else if (qty >= 1000) {
      discountPercent = 0.10;
    }

    const discountedUnit = unitCost * (1 - discountPercent);
    const total = discountedUnit * qty;

    if (unitPriceEl) unitPriceEl.textContent = `PKR ${discountedUnit.toFixed(2)}`;
    if (discountEl) discountEl.textContent = `${(discountPercent * 100).toFixed(0)}% Bulk Savings`;
    if (totalPriceEl) totalPriceEl.textContent = `PKR ${Math.round(total).toLocaleString()}`;
  }

  if (productSelect && paperSelect && finishSelect && qtyInput) {
    [productSelect, paperSelect, finishSelect, qtyInput].forEach((el) => {
      el.addEventListener("input", calculateQuote);
      el.addEventListener("change", calculateQuote);
    });
    calculateQuote();
  }

  const modal = document.getElementById("quoteModal");
  const closeModal = document.getElementById("closeModal");
  const modalSummary = document.getElementById("modalSummary");

  if (quoteForm && modal) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const clientName = document.getElementById("clientName").value;
      const productText = productSelect.options[productSelect.selectedIndex].text;
      const qty = qtyInput.value;
      const estimate = totalPriceEl.textContent;
      const refNum = "SHP-" + Math.floor(100000 + Math.random() * 900000);

      modalSummary.innerHTML = `
        <p style="margin-bottom:0.5rem;">Thank you, <strong>${clientName}</strong>. Your custom press inquiry has been logged.</p>
        <p><strong>Reference ID:</strong> ${refNum}</p>
        <p><strong>Job Type:</strong> ${productText}</p>
        <p><strong>Quantity:</strong> ${qty} units</p>
        <p><strong>Estimated Total:</strong> ${estimate}</p>
      `;
      modal.classList.add("show");
    });
  }

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
      modal.classList.remove("show");
      quoteForm.reset();
      calculateQuote();
    });
  }
});