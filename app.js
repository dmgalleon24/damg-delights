(function () {
      "use strict";

      const BENTO_AND_COMBO_ITEMS = [
        {
          id: "bento-solo-4x2",
          name: "Solo Bento Cake",
          dimensions: "4x2",
          details: "4x2 in",
          summaryLabel: "Solo Bento Cake (4x2)",
          price: 200
        },
        {
          id: "bento-special-4x2",
          name: "Special Bento Cake",
          dimensions: "4x2",
          details: "4x2 in • Transparent/Cake Box",
          summaryLabel: "Special Bento Cake (4x2, Transparent/Cake Box)",
          price: 250
        },
        {
          id: "bento-combo-4x2",
          name: "Bento Cake Combo",
          dimensions: "4x2 + 8 cupcakes",
          details: "4x2 cake + 8 cupcakes",
          summaryLabel: "Bento Cake Combo (4x2 cake + 8 cupcakes)",
          price: 400
        },
        {
          id: "cupcakes-12pcs-3oz",
          name: "Cupcakes",
          dimensions: "12 pcs / 1 doz., 3oz size",
          details: "12 pcs / 1 doz. • 3oz size",
          summaryLabel: "Cupcakes (12 pcs / 1 doz., 3oz size)",
          price: 300
        }
      ];

      const ROUND_CAKE_SERIES = [
        {
          id: "series-4in",
          title: "4-inch Series (Width × Height)",
          items: [
            { id: "round-4x3", dimensions: "4x3", note: "", summaryLabel: "4-inch Custom Round Cake (4x3)", price: 250 },
            { id: "round-4x4", dimensions: "4x4", note: "", summaryLabel: "4-inch Custom Round Cake (4x4)", price: 300 },
            { id: "round-4x5", dimensions: "4x5", note: "", summaryLabel: "4-inch Custom Round Cake (4x5)", price: 350 },
            { id: "round-4x6", dimensions: "4x6", note: "", summaryLabel: "4-inch Custom Round Cake (4x6)", price: 400 }
          ]
        },
        {
          id: "series-6in",
          title: "6-inch Series (Width × Height)",
          items: [
            { id: "round-6x3", dimensions: "6x3", note: "Regular Cake", summaryLabel: "6-inch Regular Cake (6x3)", price: 400 },
            { id: "round-6x4", dimensions: "6x4", note: "", summaryLabel: "6-inch Custom Round Cake (6x4)", price: 600 },
            { id: "round-6x5", dimensions: "6x5", note: "", summaryLabel: "6-inch Custom Round Cake (6x5)", price: 700 },
            { id: "round-6x6", dimensions: "6x6", note: "", summaryLabel: "6-inch Custom Round Cake (6x6)", price: 800 }
          ]
        },
        {
          id: "series-8in",
          title: "8-inch Series (Width × Height)",
          items: [
            { id: "round-8x3", dimensions: "8x3", note: "Jumbo Flat Cake", summaryLabel: "8-inch Jumbo Flat Cake (8x3)", price: 700 },
            { id: "round-8x4", dimensions: "8x4", note: "", summaryLabel: "8-inch Custom Round Cake (8x4)", price: 1000 },
            { id: "round-8x5", dimensions: "8x5", note: "", summaryLabel: "8-inch Custom Round Cake (8x5)", price: 1200 },
            { id: "round-8x6", dimensions: "8x6", note: "", summaryLabel: "8-inch Custom Round Cake (8x6)", price: 1500 }
          ]
        }
      ];

      const CAKE_SIZES = [
        ...BENTO_AND_COMBO_ITEMS,
        ...ROUND_CAKE_SERIES.flatMap((series) => series.items)
      ];

      const FLAVORS = [
        { id: "vanilla", name: "Vanilla Bean Sponge", add: 0, previewColor: "#e9bf7a" },
        { id: "choco", name: "Moist Chocolate Fudge", add: 0, previewColor: "#59382f" },
        { id: "mocha", name: "Classic Espresso Mocha", add: 50, previewColor: "#8b5a40" },
        { id: "red-velvet", name: "Red Velvet", add: 80, previewColor: "#b83c4a" },
        { id: "strawberry", name: "Strawberry Shortcake", add: 100, previewColor: "#e88198" }
      ];

      const FILLINGS = [
        { id: "buttercream", name: "Whipped Vanilla Buttercream", add: 0, previewColor: "#fff0cf" },
        { id: "ganache", name: "Dark Chocolate Ganache", add: 60, previewColor: "#40251f" },
        { id: "caramel", name: "Salted Caramel", add: 70, previewColor: "#c9782f" },
        { id: "cream-cheese", name: "Cream Cheese Frosting", add: 80, previewColor: "#f2e3d2" },
        { id: "berry", name: "Fresh Berry Compote", add: 100, previewColor: "#c43b5b" }
      ];

      const ADDONS = [
        { id: "piping", name: "Vintage Lambeth / Ruffle Piping", add: 120 },
        { id: "topper", name: "Custom Acrylic / Name Topper", add: 100 },
        { id: "berries", name: "Fresh Berries / Edible Flowers Garnish", add: 150 }
      ];

      const ICING_COLORS = [
        { id: "ivory", name: "Warm Ivory", hex: "#FAF3E8", textColor: "#3E2723" },
        { id: "blush", name: "Blush Pink", hex: "#F7D9D9", textColor: "#4A2525" },
        { id: "sage", name: "Sage Green", hex: "#D6E2D0", textColor: "#2C3B28" },
        { id: "sky", name: "Pastel Sky", hex: "#D4E6F1", textColor: "#223A4A" },
        { id: "lavender", name: "Lavender Mist", hex: "#E5DCF0", textColor: "#382B4A" },
        { id: "cocoa", name: "Cocoa Cream", hex: "#DFC8B6", textColor: "#3E2723" },
        { id: "custom", name: "Custom Theme", hex: "linear-gradient(135deg, #F7D9D9, #FAF3E8, #D4E6F1)", textColor: "#3E2723" }
      ];

      const state = {
        sizeId: CAKE_SIZES[0].id,
        flavorId: FLAVORS[0].id,
        fillingId: FILLINGS[0].id,
        addonIds: new Set(),
        colorId: ICING_COLORS[0].id,
        customColorNote: "",
        dedication: "",
        pickupDate: "",
        pickupTime: "",
        customerName: "",
        customerContact: "",
        notes: ""
      };
      let databaseUser = null;
      let authMode = "signin";

      const el = {
        form: document.getElementById("cakeOrderForm"),
        sizeOptionsGrid: document.getElementById("sizeOptionsGrid"),
        flavorSelect: document.getElementById("flavorSelect"),
        fillingSelect: document.getElementById("fillingSelect"),
        addonsContainer: document.getElementById("addonsContainer"),
        colorSwatches: document.getElementById("colorSwatches"),
        customColorInput: document.getElementById("customColorInput"),
        dedicationInput: document.getElementById("dedicationInput"),
        dedicationCount: document.getElementById("dedicationCount"),
        cakePreviewBox: document.getElementById("cakePreviewBox"),
        cakePreviewText: document.getElementById("cakePreviewText"),
        cakeInteriorPreview: document.getElementById("cakeInteriorPreview"),
        previewFlavorLabel: document.getElementById("previewFlavorLabel"),
        previewFillingLabel: document.getElementById("previewFillingLabel"),
        previewThemeLabel: document.getElementById("previewThemeLabel"),
        pickupDate: document.getElementById("pickupDate"),
        pickupTime: document.getElementById("pickupTime"),
        customerName: document.getElementById("customerName"),
        customerContact: document.getElementById("customerContact"),
        orderNotes: document.getElementById("orderNotes"),
        summaryItems: document.getElementById("summaryItems"),
        summaryDetails: document.getElementById("summaryDetails"),
        totalPriceDisplay: document.getElementById("totalPriceDisplay"),
        downpaymentDisplay: document.getElementById("downpaymentDisplay"),
        balanceDisplay: document.getElementById("balanceDisplay"),
        mobileTotalDisplay: document.getElementById("mobileTotalDisplay"),
        mobileDpDisplay: document.getElementById("mobileDpDisplay"),
        copyMessengerBtn: document.getElementById("copyMessengerBtn"),
        saveCakeOrderBtn: document.getElementById("saveCakeOrderBtn"),
        mobileCopyBtn: document.getElementById("mobileCopyBtn"),
        copyAlertContainer: document.getElementById("copyAlertContainer"),
        messengerPreviewPre: document.getElementById("messengerPreviewPre"),
        resetOrderBtn: document.getElementById("resetOrderBtn")
      };

      function formatPHP(amount) {
        return "₱" + Number(amount).toLocaleString("en-PH", {
          minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
          maximumFractionDigits: 2
        });
      }

      function getLocalISODate(offsetDays) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
      }

      function renderSizes() {
        const bentoHtml = `
          <div class="mb-4">
            <h3 class="menu-section-heading">A. Bento Cakes, Combos &amp; Cupcakes</h3>
            <div class="row g-2 g-md-3">
              ${BENTO_AND_COMBO_ITEMS.map((item) => {
                const isSelected = state.sizeId === item.id;
                return `
                  <div class="col-12 col-sm-6">
                    <div
                      class="size-card ${isSelected ? "selected" : ""}"
                      role="radio"
                      aria-checked="${isSelected}"
                      tabindex="0"
                      data-size-id="${item.id}"
                    >
                      <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                        <div class="d-flex align-items-center gap-2">
                          <span class="size-check-dot"></span>
                          <span class="fw-bold">${escapeHtml(item.name)}</span>
                        </div>
                        <span class="price-tag text-nowrap">${formatPHP(item.price)}</span>
                      </div>
                      <div class="small text-warm-muted ps-4">${escapeHtml(item.details)}</div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;

        const roundHtml = `
          <div>
            <h3 class="menu-section-heading">B. Custom Round Cakes (Width × Height)</h3>
            ${ROUND_CAKE_SERIES.map((series, idx) => `
              <div class="${idx < ROUND_CAKE_SERIES.length - 1 ? "mb-3" : "mb-0"}">
                <div class="series-label">${escapeHtml(series.title)}</div>
                <div class="row g-2">
                  ${series.items.map((item) => {
                    const isSelected = state.sizeId === item.id;
                    return `
                      <div class="col-6 col-sm-3">
                        <div
                          class="size-card compact ${isSelected ? "selected" : ""}"
                          role="radio"
                          aria-checked="${isSelected}"
                          tabindex="0"
                          data-size-id="${item.id}"
                        >
                          <div class="d-flex justify-content-between align-items-center gap-1 mb-1">
                            <span class="d-flex align-items-center gap-1">
                              <span class="size-check-dot"></span>
                              <span class="fw-bold">${escapeHtml(item.dimensions)}</span>
                            </span>
                          </div>
                          <div class="price-tag">${formatPHP(item.price)}</div>
                          ${item.note ? `<div><span class="size-note-badge">${escapeHtml(item.note)}</span></div>` : ""}
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        `;

        el.sizeOptionsGrid.innerHTML = bentoHtml + roundHtml;
      }

      function renderSelects() {
        el.flavorSelect.innerHTML = FLAVORS.map((f) => {
          const suffix = f.add > 0 ? ` (+${formatPHP(f.add)})` : " (Included)";
          return `<option value="${f.id}">${f.name}${suffix}</option>`;
        }).join("");
        el.flavorSelect.value = state.flavorId;

        el.fillingSelect.innerHTML = FILLINGS.map((f) => {
          const suffix = f.add > 0 ? ` (+${formatPHP(f.add)})` : " (Included)";
          return `<option value="${f.id}">${f.name}${suffix}</option>`;
        }).join("");
        el.fillingSelect.value = state.fillingId;
      }

      function renderAddons() {
        el.addonsContainer.innerHTML = ADDONS.map((addon) => {
          const checked = state.addonIds.has(addon.id);
          return `
            <label class="addon-option d-flex justify-content-between align-items-center gap-2 ${checked ? "checked" : ""}">
              <span class="d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  class="form-check-input m-0 addon-checkbox"
                  value="${addon.id}"
                  ${checked ? "checked" : ""}
                />
                <span class="small fw-medium">${addon.name}</span>
              </span>
              <span class="small fw-semibold" style="color: var(--accent-terracotta-dark);">+${formatPHP(addon.add)}</span>
            </label>
          `;
        }).join("");
      }

      function renderColors() {
        el.colorSwatches.innerHTML = ICING_COLORS.map((c) => {
          const isSelected = state.colorId === c.id;
          return `
            <button
              type="button"
              class="swatch-btn ${isSelected ? "selected" : ""}"
              role="radio"
              aria-checked="${isSelected}"
              data-color-id="${c.id}"
            >
              <span class="swatch-dot" style="background: ${c.hex};"></span>
              <span>${c.name}</span>
            </button>
          `;
        }).join("");
      }

      function adjustColorBrightness(hex, percent) {
        if (!hex || hex.startsWith("linear-gradient")) return "#FAF3E8";
        let num = parseInt(hex.replace("#", ""), 16);
        if (isNaN(num)) return "#FAF3E8";
        let r = (num >> 16) + percent;
        let g = ((num >> 8) & 0x00ff) + percent;
        let b = (num & 0x0000ff) + percent;
        r = Math.min(255, Math.max(0, r));
        g = Math.min(255, Math.max(0, g));
        b = Math.min(255, Math.max(0, b));
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
      }

      function wrapDedicationLines(text, maxLineLen) {
        if (!text) return [];
        const words = text.split(/\s+/);
        const lines = [];
        let current = "";
        words.forEach((w) => {
          if (!current) {
            current = w;
          } else if ((current + " " + w).length <= maxLineLen) {
            current += " " + w;
          } else {
            lines.push(current);
            current = w;
          }
        });
        if (current) lines.push(current);
        return lines.slice(0, 3);
      }

      function togglePointerFeature(idKey, active) {
        const badge = document.getElementById("badge" + idKey.charAt(0).toUpperCase() + idKey.slice(1));
        const line = document.getElementById("line-" + idKey);
        const dot = document.getElementById("dot-" + idKey);

        [badge, line, dot].forEach((node) => {
          if (!node) return;
          if (active) node.classList.add("active");
          else node.classList.remove("active");
        });
      }

      function renderDynamic3DCakeGeometry(sizeId, dedicationText, textColor) {
        const geomContainer = document.getElementById("cake3DGeom");
        const pipingContainer = document.getElementById("gaddonPiping3D");
        const berriesContainer = document.getElementById("gaddonBerries3D");
        const dedicationContainer = document.getElementById("dedicationGroup3D");
        const topperStick = document.getElementById("topperStick3D");
        if (!geomContainer) return;

        const cx = 180;
        const yBottom = 188;

        // 1. 12-pc Cupcakes Layout
        if (sizeId === "cupcakes-12pcs-3oz") {
          geomContainer.innerHTML = `
            <g transform="translate(180, 145)">
              <rect x="-88" y="-16" width="176" height="67" rx="10" fill="#fffdf9" stroke="#d5c0b0" stroke-width="1.3" filter="url(#softContact)" />
              ${Array.from({ length: 12 }, (_, idx) => {
                const col = idx % 4;
                const row = Math.floor(idx / 4);
                const xPos = -57 + col * 38;
                const yPos = -5 + row * 19;
                return `
                  <g transform="translate(${xPos}, ${yPos})">
                    <path d="M -12 2 L -9 16 C -4 19 4 19 9 16 L 12 2 Z" fill="#d9b99b" stroke="#b08d6c" stroke-width="1" />
                    <ellipse cx="0" cy="0" rx="14" ry="8.5" fill="url(#frosting3DGrad)" stroke="#bba492" stroke-width="1" />
                    <path d="M -8 -2 Q 0 -10 8 -2" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7" />
                  </g>
                `;
              }).join("")}
            </g>
          `;

          if (pipingContainer) {
            pipingContainer.innerHTML = `
              <rect x="98" y="138" width="164" height="36" rx="8" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="4 4" opacity="0.9" />
            `;
          }
          if (berriesContainer) {
            berriesContainer.innerHTML = `
              <g transform="translate(123, 132)">
                <circle cx="0" cy="0" r="4" fill="#e74c3c" />
                <circle cx="38" cy="0" r="3.5" fill="#2980b9" />
                <circle cx="76" cy="0" r="4" fill="#e74c3c" />
                <circle cx="114" cy="0" r="3.5" fill="#2980b9" />
              </g>
            `;
          }
          if (topperStick) topperStick.setAttribute("y1", "129");
          if (dedicationContainer) {
            dedicationContainer.innerHTML = dedicationText
              ? `<rect x="115" y="108" width="130" height="18" rx="9" fill="#ffffff" stroke="#d8c3b2" stroke-width="1" />
                 <text x="180" y="120" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="9.5" fill="${textColor}" text-anchor="middle">${escapeHtml(dedicationText.slice(0, 28))}</text>`
              : "";
          }
          return;
        }

        // 2. Bento Cake Combo (4x2 + 8 Cupcakes)
        if (sizeId === "bento-combo-4x2") {
          const bCx = 136;
          const bRx = 43;
          const bRy = 12;
          const bTop = 122;
          const bBot = 166;

          geomContainer.innerHTML = `
            <g>
              <path d="M ${bCx - bRx} ${bTop} L ${bCx - bRx} ${bBot} C ${bCx - bRx} ${bBot + bRy} ${bCx + bRx} ${bBot + bRy} ${bCx + bRx} ${bBot} L ${bCx + bRx} ${bTop} Z" fill="url(#frosting3DGrad)" stroke="#b39c8a" stroke-width="1.1" />
              <ellipse cx="${bCx}" cy="${bTop}" rx="${bRx}" ry="${bRy}" fill="url(#topCap3DGrad)" stroke="#bba492" stroke-width="1.1" />
              <ellipse cx="${bCx}" cy="${bTop - 0.5}" rx="${bRx - 3}" ry="${bRy - 2}" fill="#ffffff" opacity="0.3" />
            </g>
            <rect x="184" y="120" width="140" height="62" rx="9" fill="#fffdf9" stroke="#d5c0b0" stroke-width="1.3" filter="url(#softContact)" />
            ${[
              [201, 135], [232, 135], [263, 135], [294, 135],
              [201, 164], [232, 164], [263, 164], [294, 164]
            ].map(([ux, uy]) => `
              <g transform="translate(${ux}, ${uy})">
                <path d="M -8 1 L -6 10 C -2 12 2 12 6 10 L 8 1 Z" fill="#d9b99b" stroke="#b08d6c" stroke-width="0.8" />
                <ellipse cx="0" cy="0" rx="9" ry="5.5" fill="url(#frosting3DGrad)" stroke="#bba492" stroke-width="0.8" />
              </g>
            `).join("")}
          `;

          if (pipingContainer) {
            pipingContainer.innerHTML = `
              <ellipse cx="${bCx}" cy="${bTop + 1}" rx="${bRx - 1}" ry="${bRy - 1}" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="3 3" />
              <path d="M ${bCx - bRx} ${bBot} C ${bCx - 22} ${bBot + 15}, ${bCx + 22} ${bBot + 15}, ${bCx + bRx} ${bBot}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-dasharray="3 3" />
            `;
          }
          if (berriesContainer) {
            berriesContainer.innerHTML = `
              <g transform="translate(${bCx - 26}, ${bTop - 4})">
                <path d="M 0 -2 C -5 -2 -6 -9 0 -13 C 6 -9 5 -2 0 -2 Z" fill="#e74c3c" />
                <circle cx="9" cy="-2" r="4" fill="#2980b9" />
              </g>
            `;
          }
          if (topperStick) topperStick.setAttribute("y1", String(bTop));
          if (dedicationContainer) {
            const lines = wrapDedicationLines(dedicationText, 12);
            dedicationContainer.innerHTML = lines.map((line, i) => `
              <text x="${bCx}" y="${bTop + 3 + (i - (lines.length - 1) / 2) * 8}" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="7.5" fill="${textColor}" text-anchor="middle">${escapeHtml(line)}</text>
            `).join("");
          }
          return;
        }

        // 3. Bento Solo / Special & Custom Round Series (4", 6", 8")
        let rx = 64;
        let ry = 17;
        let bodyHeight = 62;

        if (sizeId.startsWith("bento-")) {
          rx = 60;
          ry = 15.5;
          bodyHeight = 48;
        } else if (sizeId.startsWith("round-4x")) {
          const h = parseInt(sizeId.replace("round-4x", ""), 10) || 3;
          rx = 60;
          ry = 16;
          bodyHeight = 42 + h * 8;
        } else if (sizeId.startsWith("round-6x")) {
          const h = parseInt(sizeId.replace("round-6x", ""), 10) || 3;
          rx = 72;
          ry = 19;
          bodyHeight = 46 + h * 9;
        } else if (sizeId.startsWith("round-8x")) {
          const h = parseInt(sizeId.replace("round-8x", ""), 10) || 3;
          rx = 84;
          ry = 22;
          bodyHeight = 50 + h * 10;
        }

        const yTop = yBottom - bodyHeight;

        geomContainer.innerHTML = `
          <!-- Contact Shadow -->
          <ellipse cx="${cx}" cy="${yBottom + 3}" rx="${rx + 2}" ry="${ry + 1}" fill="#3e2723" opacity="0.14" />
          <!-- 3D Cylinder Body -->
          <path d="M ${cx - rx} ${yTop} L ${cx - rx} ${yBottom} C ${cx - rx} ${yBottom + ry * 1.25} ${cx + rx} ${yBottom + ry * 1.25} ${cx + rx} ${yBottom} L ${cx + rx} ${yTop} Z" fill="url(#frosting3DGrad)" stroke="#b39c8a" stroke-width="1.15" />
          <!-- Subtle Inner Layer Line -->
          <path d="M ${cx - rx + 1} ${yTop + bodyHeight * 0.52} C ${cx - rx * 0.45} ${yTop + bodyHeight * 0.52 + ry * 0.85}, ${cx + rx * 0.45} ${yTop + bodyHeight * 0.52 + ry * 0.85}, ${cx + rx - 1} ${yTop + bodyHeight * 0.52}" fill="none" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 4" opacity="0.35" />
          <!-- Top Surface Cap -->
          <ellipse cx="${cx}" cy="${yTop}" rx="${rx}" ry="${ry}" fill="url(#topCap3DGrad)" stroke="#bba492" stroke-width="1.15" />
          <!-- Inner Rim Highlight -->
          <ellipse cx="${cx}" cy="${yTop - 0.5}" rx="${rx - 3}" ry="${ry - 2}" fill="#ffffff" opacity="0.34" />
        `;

        // Update topper pick insertion depth
        if (topperStick) {
          topperStick.setAttribute("y1", String(yTop + 2));
        }

        // Dynamic Vintage Lambeth & Ruffle Piping aligned to rx / ry / yTop / yBottom
        if (pipingContainer) {
          const swagY = yTop + Math.min(20, bodyHeight * 0.3);
          const xL = cx - rx;
          const xR = cx + rx;
          const seg = (rx * 2) / 5;
          let topSwags = `M ${xL} ${yTop + 5}`;
          for (let i = 0; i < 5; i++) {
            const sx1 = xL + i * seg;
            const sx2 = sx1 + seg;
            const midX = (sx1 + sx2) / 2;
            const curveDip = swagY + Math.sin(((i + 0.5) / 5) * Math.PI) * 10;
            topSwags += ` Q ${midX.toFixed(1)} ${curveDip.toFixed(1)}, ${sx2.toFixed(1)} ${(yTop + 5 + Math.sin(((i + 1) / 5) * Math.PI) * (ry * 0.85)).toFixed(1)}`;
          }

          pipingContainer.innerHTML = `
            <!-- Top Rim Shell Piping -->
            <ellipse cx="${cx}" cy="${yTop + 1}" rx="${rx - 1}" ry="${ry - 1}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="3.5 3.5" stroke-linecap="round" />
            <ellipse cx="${cx}" cy="${yTop + 1}" rx="${rx - 1}" ry="${ry - 1}" fill="none" stroke="rgba(62,39,35,0.12)" stroke-width="4.5" stroke-dasharray="1 6" />
            <!-- Draped Lambeth Swags -->
            <path d="${topSwags}" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.95" />
            <!-- Bottom Base Ruffle Piping -->
            <path d="M ${xL} ${yBottom} C ${cx - rx * 0.5} ${yBottom + ry * 1.28}, ${cx + rx * 0.5} ${yBottom + ry * 1.28}, ${xR} ${yBottom}" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-dasharray="4 3.5" stroke-linecap="round" />
          `;
        }

        // Dynamic Fresh Berries & Edible Flowers Garnish aligned to top-left rim & bottom-right base
        if (berriesContainer) {
          const bx = cx - rx * 0.58;
          const by = yTop - ry * 0.15;
          const rxBase = cx + rx * 0.56;
          const ryBase = yBottom + ry * 0.65;

          berriesContainer.innerHTML = `
            <!-- Top-Left Rim Berry & Blossom Cluster -->
            <g transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})">
              <!-- Mint Leaves -->
              <ellipse cx="-10" cy="2" rx="7" ry="3.5" transform="rotate(-25 -10 2)" fill="#4f8a4b" />
              <ellipse cx="14" cy="-5" rx="6.5" ry="3.2" transform="rotate(20 14 -5)" fill="#5fa05a" />
              <!-- Plump Strawberry 1 -->
              <path d="M -3 3 C -10 3 -12 -6 -3 -12 C 6 -6 4 3 -3 3 Z" fill="#d93829" />
              <path d="M -3 -12 L -7 -16 L -3 -14 L 1 -16 Z" fill="#2e7d32" />
              <circle cx="-5" cy="-5" r="0.7" fill="#ffeaa7" />
              <circle cx="-1" cy="-3" r="0.7" fill="#ffeaa7" />
              <!-- Plump Strawberry 2 -->
              <path d="M 9 0 C 3 0 2 -8 9 -13 C 16 -8 15 0 9 0 Z" fill="#e74c3c" />
              <path d="M 9 -13 L 6 -16 L 9 -14.5 L 12 -16 Z" fill="#2e7d32" />
              <!-- Glossy Blueberries -->
              <circle cx="-11" cy="6" r="4.3" fill="#28527a" />
              <circle cx="-12.2" cy="4.8" r="1.2" fill="#8ac4d0" />
              <circle cx="17" cy="2" r="4" fill="#28527a" />
              <circle cx="16" cy="1" r="1.1" fill="#8ac4d0" />
              <!-- Edible Blossoms -->
              <g transform="translate(2, 5)">
                <circle cx="0" cy="0" r="4.8" fill="#ffffff" />
                <circle cx="0" cy="0" r="1.8" fill="#f6bd60" />
              </g>
              <g transform="translate(12, 6)">
                <circle cx="0" cy="0" r="4.2" fill="#fde2e4" />
                <circle cx="0" cy="0" r="1.6" fill="#f6bd60" />
              </g>
            </g>

            <!-- Bottom-Right Base Berry & Blossom Accent -->
            <g transform="translate(${rxBase.toFixed(1)}, ${ryBase.toFixed(1)})">
              <ellipse cx="10" cy="2" rx="6.5" ry="3.2" transform="rotate(20 10 2)" fill="#4f8a4b" />
              <path d="M 2 2 C -4 2 -6 -6 2 -11 C 10 -6 8 2 2 2 Z" fill="#d93829" />
              <path d="M 2 -11 L -1 -14 L 2 -12.5 L 5 -14 Z" fill="#2e7d32" />
              <circle cx="-7" cy="3" r="4.2" fill="#28527a" />
              <circle cx="-8" cy="2" r="1.1" fill="#8ac4d0" />
              <circle cx="10" cy="3" r="4.2" fill="#ffffff" />
              <circle cx="10" cy="3" r="1.6" fill="#f6bd60" />
            </g>
          `;
        }

        // Dynamic dedication is piped across the top surface.
        if (dedicationContainer) {
          const lines = wrapDedicationLines(dedicationText, rx >= 72 ? 22 : 18);
          const fontSize = rx >= 72 ? 9.5 : 8.5;
          const lineHeight = fontSize + 1.5;
          const startY = yTop + 2 - ((lines.length - 1) * lineHeight) / 2;
          dedicationContainer.innerHTML = lines.map((line, i) => `
            <text
              x="${cx}"
              y="${(startY + i * lineHeight).toFixed(1)}"
              font-family="Georgia, serif"
              font-style="italic"
              font-weight="bold"
              font-size="${fontSize}"
              fill="${textColor}"
              text-anchor="middle"
              style="text-shadow: 0 1px 0 rgba(255,255,255,0.6);"
            >${escapeHtml(line)}</text>
          `).join("");
        }
      }

      function updateCakePreview() {
        const sizeObj = CAKE_SIZES.find((s) => s.id === state.sizeId) || CAKE_SIZES[0];
        const colorObj = ICING_COLORS.find((c) => c.id === state.colorId) || ICING_COLORS[0];
        const flavorObj = FLAVORS.find((f) => f.id === state.flavorId) || FLAVORS[0];
        const fillingObj = FILLINGS.find((f) => f.id === state.fillingId) || FILLINGS[0];

        // 1. Dedication counter & Step 3 inline plaque box
        el.dedicationCount.textContent = `${state.dedication.length} / 50`;

        if (el.cakePreviewBox && el.cakePreviewText) {
          el.cakePreviewBox.style.background = colorObj.hex;
          el.cakePreviewText.style.color = colorObj.textColor;
          el.cakePreviewText.innerHTML = state.dedication.trim()
            ? escapeHtml(state.dedication.trim())
            : '<span class="opacity-75">Your dedication appears here</span>';
        }

        // 2. Inject Frosting Theme Colors into 3D SVG
        const svgStage = document.getElementById("liveCakeSvg3D");
        const mainCol = colorObj.hex.startsWith("linear-gradient") ? "#F7D9D9" : colorObj.hex;
        const textColor = colorObj.textColor || "#3E2723";

        if (svgStage) {
          svgStage.style.setProperty("--3d-color", mainCol);
          svgStage.style.setProperty("--3d-color-light", adjustColorBrightness(mainCol, 22));
          svgStage.style.setProperty("--3d-color-dark", adjustColorBrightness(mainCol, -18));
          svgStage.style.setProperty("--3d-color-shadow", adjustColorBrightness(mainCol, -34));
        }

        // 3. Topper Plaque Text
        const dedicationText = state.dedication.trim();
        const topperTagNameText = document.getElementById("svgTopperNameText3D");
        if (topperTagNameText) {
          const firstWord = dedicationText ? dedicationText.split(/[\s,!]+/).filter(Boolean).pop() : "Celebrate";
          const label = firstWord || "Celebrate";
          topperTagNameText.textContent = label.length > 11 ? label.slice(0, 10) + "…" : label;
        }

        // 4. Bento Parchment Liner & Floating Badge Labels
        const isBento = sizeObj.id.startsWith("bento-") && sizeObj.id !== "bento-combo-4x2";
        const bWrapper = document.getElementById("bentoWrapper3D");
        if (bWrapper) bWrapper.style.display = isBento ? "block" : "none";

        const sizeLabelEl = document.getElementById("labelBadgeSize");
        if (sizeLabelEl) {
          sizeLabelEl.textContent = sizeObj.dimensions
            ? `${sizeObj.dimensions} ${sizeObj.id.startsWith("round-") ? "Custom Size" : ""}`.trim()
            : sizeObj.name;
        }

        const colorLabelEl = document.getElementById("labelBadgeIcing");
        if (colorLabelEl) {
          colorLabelEl.textContent = `${colorObj.name} Icing`;
        }

        if (el.cakeInteriorPreview) {
          el.cakeInteriorPreview.style.setProperty("--cake-flavor-color", flavorObj.previewColor);
          el.cakeInteriorPreview.style.setProperty("--cake-filling-color", fillingObj.previewColor);
          el.cakeInteriorPreview.style.setProperty("--cake-icing-color", mainCol);
        }
        if (el.previewFlavorLabel) el.previewFlavorLabel.textContent = flavorObj.name;
        if (el.previewFillingLabel) el.previewFillingLabel.textContent = fillingObj.name;
        if (el.previewThemeLabel) {
          el.previewThemeLabel.textContent = state.customColorNote.trim()
            ? `Theme note: ${state.customColorNote.trim()}`
            : `${colorObj.name} buttercream finish`;
        }

        // 5. Render 3D Cake Geometry & Aligned Add-on Layers
        renderDynamic3DCakeGeometry(sizeObj.id, dedicationText, textColor);

        const addonPiping = document.getElementById("gaddonPiping3D");
        const addonBerries = document.getElementById("gaddonBerries3D");
        const addonTopper = document.getElementById("gaddonTopper3D");

        const hasPiping = state.addonIds.has("piping");
        const hasBerries = state.addonIds.has("berries");
        const hasTopper = state.addonIds.has("topper");

        if (addonPiping) addonPiping.style.display = hasPiping ? "block" : "none";
        if (addonBerries) addonBerries.style.display = hasBerries ? "block" : "none";
        if (addonTopper) addonTopper.style.display = hasTopper ? "block" : "none";

        // 6. Toggle Floating Pointer Badges & Leader Lines
        togglePointerFeature("size", true);
        togglePointerFeature("icing", true);
        togglePointerFeature("topper", hasTopper);
        togglePointerFeature("piping", hasPiping);
        togglePointerFeature("ruffles", hasPiping);
        togglePointerFeature("garnish", hasBerries);

        // 7. Update Header Badge & Bottom Green Check Pills
        const previewSizeBadge = document.getElementById("previewSizeBadge");
        const pillSizeName = document.getElementById("pillSizeName");
        const pillColorName = document.getElementById("pillColorName");
        const pillAddonIndicator = document.getElementById("pillAddonIndicator");
        const pillAddonText = document.getElementById("pillAddonText");

        if (previewSizeBadge) previewSizeBadge.textContent = sizeObj.summaryLabel || sizeObj.name;
        if (pillSizeName) pillSizeName.textContent = sizeObj.summaryLabel || sizeObj.name;
        if (pillColorName) pillColorName.textContent = colorObj.name;
        const stage = document.getElementById("isometricStage");
        if (stage) stage.setAttribute("aria-label", `Live preview: ${sizeObj.summaryLabel || sizeObj.name}`);

        if (pillAddonIndicator) {
          if (state.addonIds.size > 0) {
            pillAddonIndicator.style.removeProperty("display");
            pillAddonIndicator.style.display = "flex";
            const addonNames = ADDONS
              .filter((a) => state.addonIds.has(a.id))
              .map((a) => a.name.split(" / ")[0])
              .join(", ");
            if (pillAddonText) pillAddonText.textContent = addonNames;
          } else {
            pillAddonIndicator.style.display = "none";
          }
        }
      }

      function getOrderBreakdown() {
        const size = CAKE_SIZES.find((s) => s.id === state.sizeId) || CAKE_SIZES[0];
        const flavor = FLAVORS.find((f) => f.id === state.flavorId) || FLAVORS[0];
        const filling = FILLINGS.find((f) => f.id === state.fillingId) || FILLINGS[0];
        const addons = ADDONS.filter((a) => state.addonIds.has(a.id));
        const color = ICING_COLORS.find((c) => c.id === state.colorId) || ICING_COLORS[0];

        const addonsTotal = addons.reduce((sum, a) => sum + a.add, 0);
        const total = size.price + flavor.add + filling.add + addonsTotal;
        const downpayment = total * 0.5;
        const balance = total - downpayment;

        return { size, flavor, filling, addons, color, total, downpayment, balance };
      }

      function formatDisplayDate(dateStr) {
        if (!dateStr) return "Not selected";
        const parts = dateStr.split("-");
        if (parts.length !== 3) return dateStr;
        const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return d.toLocaleDateString("en-PH", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric"
        });
      }

      function buildMessengerText(breakdown) {
        const colorText = state.customColorNote.trim()
          ? `${breakdown.color.name} (${state.customColorNote.trim()})`
          : breakdown.color.name;

        const addonsText = breakdown.addons.length
          ? breakdown.addons.map((a) => `${a.name} (+${formatPHP(a.add)})`).join(", ")
          : "None";

        const dedicationText = state.dedication.trim()
          ? `"${state.dedication.trim()}"`
          : "None / Plain";

        const lines = [
          "🎂 DAM'G DELIGHTS — CUSTOM CAKE ORDER",
          "--------------------------------",
          `• Item / Size: ${breakdown.size.summaryLabel} (${formatPHP(breakdown.size.price)})`,
          `• Flavor: ${breakdown.flavor.name}${breakdown.flavor.add ? ` (+${formatPHP(breakdown.flavor.add)})` : ""}`,
          `• Filling: ${breakdown.filling.name}${breakdown.filling.add ? ` (+${formatPHP(breakdown.filling.add)})` : ""}`,
          `• Icing / Theme: ${colorText}`,
          `• Add-ons: ${addonsText}`,
          `• Dedication Text: ${dedicationText}`,
          "--------------------------------",
          `• Pickup Date: ${formatDisplayDate(state.pickupDate)}`,
          `• Time Slot: ${state.pickupTime || "Not selected"}`,
          `• Customer Name: ${state.customerName.trim() || "Not provided"}`,
          `• Contact: ${state.customerContact.trim() || "Not provided"}`
        ];

        if (state.notes.trim()) {
          lines.push(`• Notes / Allergens: ${state.notes.trim()}`);
        }

        lines.push(
          "--------------------------------",
          `TOTAL ESTIMATE: ${formatPHP(breakdown.total)}`,
          `50% DOWNPAYMENT: ${formatPHP(breakdown.downpayment)}`,
          `50% BALANCE ON PICKUP: ${formatPHP(breakdown.balance)}`,
          "--------------------------------",
          "Please confirm slot availability & payment details. Thank you!"
        );

        return lines.join("\n");
      }

      function escapeHtml(str) {
        return str
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function renderSummary() {
        const b = getOrderBreakdown();

        const rows = [
          { label: b.size.summaryLabel, price: formatPHP(b.size.price) },
          { label: `Flavor: ${b.flavor.name}`, price: b.flavor.add ? `+${formatPHP(b.flavor.add)}` : "Included" },
          { label: `Filling: ${b.filling.name}`, price: b.filling.add ? `+${formatPHP(b.filling.add)}` : "Included" }
        ];

        b.addons.forEach((a) => {
          rows.push({ label: a.name, price: `+${formatPHP(a.add)}` });
        });

        el.summaryItems.innerHTML = rows.map((r) => `
          <div class="summary-row">
            <span>${escapeHtml(r.label)}</span>
            <span class="fw-semibold text-nowrap">${r.price}</span>
          </div>
        `).join("");

        const colorLabel = state.customColorNote.trim()
          ? `${b.color.name} — ${state.customColorNote.trim()}`
          : b.color.name;

        el.summaryDetails.innerHTML = `
          <div class="mb-1"><strong>Theme:</strong> ${escapeHtml(colorLabel)}</div>
          <div class="mb-1"><strong>Dedication:</strong> ${state.dedication.trim() ? `"${escapeHtml(state.dedication.trim())}"` : "None"}</div>
          <div class="mb-1"><strong>Pickup:</strong> ${escapeHtml(formatDisplayDate(state.pickupDate))}${state.pickupTime ? ` (${escapeHtml(state.pickupTime)})` : ""}</div>
          <div><strong>Customer:</strong> ${state.customerName.trim() ? escapeHtml(state.customerName.trim()) : "—"}${state.customerContact.trim() ? ` • ${escapeHtml(state.customerContact.trim())}` : ""}</div>
        `;

        const totalFmt = formatPHP(b.total);
        const dpFmt = formatPHP(b.downpayment);
        const balFmt = formatPHP(b.balance);

        el.totalPriceDisplay.textContent = totalFmt;
        el.downpaymentDisplay.textContent = dpFmt;
        el.balanceDisplay.textContent = balFmt;
        el.mobileTotalDisplay.textContent = totalFmt;
        el.mobileDpDisplay.textContent = dpFmt;

        el.messengerPreviewPre.textContent = buildMessengerText(b);
      }

      function showAlert(type, title, message) {
        el.copyAlertContainer.innerHTML = `
          <div class="alert alert-${type} alert-dismissible fade show py-2 px-3 small mb-3 rounded-3" role="alert">
            <strong>${escapeHtml(title)}</strong> ${escapeHtml(message)}
            <button type="button" class="btn-close btn-sm" data-bs-dismiss="alert" aria-label="Close" style="padding: 0.6rem;"></button>
          </div>
        `;
      }

      function validateForm() {
        const requiredFields = [
          el.pickupDate,
          el.pickupTime,
          el.customerName,
          el.customerContact
        ];
        let firstInvalid = null;

        requiredFields.forEach((field) => {
          const val = field.value.trim();
          if (!val) {
            field.classList.add("is-invalid");
            if (!firstInvalid) firstInvalid = field;
          } else {
            field.classList.remove("is-invalid");
          }
        });

        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
          firstInvalid.focus({ preventScroll: true });
          showAlert("warning", "Almost there!", "Please fill in your pickup date/time, name, and contact details before copying.");
          return false;
        }
        return true;
      }

      async function copyTextToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(text);
            return true;
          } catch (_) {
            // Fall through to execCommand fallback
          }
        }
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "-9999px";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(textarea);
        return copied;
      }

      async function handleCopyOrder() {
        if (!validateForm()) return;

        const breakdown = getOrderBreakdown();
        const summaryText = buildMessengerText(breakdown);
        const success = await copyTextToClipboard(summaryText);

        if (success) {
          showAlert(
            "success",
            "Copied to clipboard!",
            "Your DAM'G Delights order summary is ready to paste into Messenger."
          );
          const originalLabel = el.copyMessengerBtn.querySelector("span").textContent;
          el.copyMessengerBtn.querySelector("span").textContent = "Copied! Ready for Messenger";
          setTimeout(() => {
            el.copyMessengerBtn.querySelector("span").textContent = originalLabel;
          }, 2600);
        } else {
          showAlert(
            "info",
            "Clipboard blocked:",
            "Open 'Preview Messenger Text' below to select and copy your order summary manually."
          );
        }

        // On mobile, scroll summary alert into view when tapped from bottom bar
        el.copyAlertContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      async function handleSaveCakeOrder() {
        if (!validateForm()) return;

        const breakdown = getOrderBreakdown();
        const payload = {
          name: state.customerName.trim(),
          contact: state.customerContact.trim(),
          date: state.pickupDate,
          time: state.pickupTime,
          total: breakdown.total,
          downpayment: breakdown.downpayment,
          balance: breakdown.balance,
          status: "Awaiting payment",
          size: breakdown.size.summaryLabel,
          flavor: breakdown.flavor.name,
          filling: breakdown.filling.name,
          icing: state.customColorNote.trim()
            ? `${breakdown.color.name} (${state.customColorNote.trim()})`
            : breakdown.color.name,
          addOns: breakdown.addons.map((addon) => addon.name),
          dedication: state.dedication.trim(),
          notes: state.notes.trim()
        };

        const button = el.saveCakeOrderBtn;
        button.disabled = true;
        button.textContent = "Saving...";
        try {
          await window.DamgDatabase.createRecord("order", payload);
          showModuleToast("Cake order saved to Supabase");
          location.hash = "#/orders";
        } catch (error) {
          showModuleToast(error.message);
          if (error.message.includes("Sign in") || error.message.includes("Supabase is not configured")) openAuthDialog();
        } finally {
          button.disabled = false;
          button.textContent = "Save Order to Database";
        }
      }

      function bindEvents() {
        // Cake size selection (click & keyboard)
        el.sizeOptionsGrid.addEventListener("click", (e) => {
          const card = e.target.closest(".size-card");
          if (!card) return;
          state.sizeId = card.dataset.sizeId;
          renderSizes();
          updateCakePreview();
          renderSummary();
        });

        el.sizeOptionsGrid.addEventListener("keydown", (e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          const card = e.target.closest(".size-card");
          if (!card) return;
          e.preventDefault();
          state.sizeId = card.dataset.sizeId;
          renderSizes();
          updateCakePreview();
          renderSummary();
        });

        // Flavor & Filling
        el.flavorSelect.addEventListener("change", (e) => {
          state.flavorId = e.target.value;
          updateCakePreview();
          renderSummary();
        });

        el.fillingSelect.addEventListener("change", (e) => {
          state.fillingId = e.target.value;
          updateCakePreview();
          renderSummary();
        });

        // Add-ons
        el.addonsContainer.addEventListener("change", (e) => {
          if (!e.target.classList.contains("addon-checkbox")) return;
          const id = e.target.value;
          if (e.target.checked) {
            state.addonIds.add(id);
          } else {
            state.addonIds.delete(id);
          }
          renderAddons();
          updateCakePreview();
          renderSummary();
        });

        // Color swatches
        el.colorSwatches.addEventListener("click", (e) => {
          const btn = e.target.closest(".swatch-btn");
          if (!btn) return;
          state.colorId = btn.dataset.colorId;
          renderColors();
          updateCakePreview();
          renderSummary();
          if (state.colorId === "custom") {
            el.customColorInput.focus();
          }
        });

        el.customColorInput.addEventListener("input", (e) => {
          state.customColorNote = e.target.value;
          updateCakePreview();
          renderSummary();
        });

        // Dedication text & presets
        el.dedicationInput.addEventListener("input", (e) => {
          state.dedication = e.target.value;
          updateCakePreview();
          renderSummary();
        });

        document.querySelectorAll(".chip-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const preset = btn.dataset.preset;
            state.dedication = preset;
            el.dedicationInput.value = preset;
            updateCakePreview();
            renderSummary();
          });
        });

        // Schedule & customer inputs
        el.pickupDate.addEventListener("change", (e) => {
          state.pickupDate = e.target.value;
          e.target.classList.remove("is-invalid");
          renderSummary();
        });

        el.pickupTime.addEventListener("change", (e) => {
          state.pickupTime = e.target.value;
          e.target.classList.remove("is-invalid");
          renderSummary();
        });

        el.customerName.addEventListener("input", (e) => {
          state.customerName = e.target.value;
          e.target.classList.remove("is-invalid");
          renderSummary();
        });

        el.customerContact.addEventListener("input", (e) => {
          state.customerContact = e.target.value;
          e.target.classList.remove("is-invalid");
          renderSummary();
        });

        el.orderNotes.addEventListener("input", (e) => {
          state.notes = e.target.value;
          renderSummary();
        });

        // Copy buttons
        el.copyMessengerBtn.addEventListener("click", handleCopyOrder);
        el.mobileCopyBtn.addEventListener("click", handleCopyOrder);
        el.saveCakeOrderBtn.addEventListener("click", handleSaveCakeOrder);

        // Reset button
        el.resetOrderBtn.addEventListener("click", () => {
          state.sizeId = CAKE_SIZES[0].id;
          state.flavorId = FLAVORS[0].id;
          state.fillingId = FILLINGS[0].id;
          state.addonIds.clear();
          state.colorId = ICING_COLORS[0].id;
          state.customColorNote = "";
          state.dedication = "";
          state.pickupDate = getLocalISODate(2);
          state.pickupTime = "1:00 PM - 3:00 PM";
          state.customerName = "";
          state.customerContact = "";
          state.notes = "";

          el.customColorInput.value = "";
          el.dedicationInput.value = "";
          el.pickupDate.value = state.pickupDate;
          el.pickupTime.value = state.pickupTime;
          el.customerName.value = "";
          el.customerContact.value = "";
          el.orderNotes.value = "";
          [el.pickupDate, el.pickupTime, el.customerName, el.customerContact].forEach((f) =>
            f.classList.remove("is-invalid")
          );
          el.copyAlertContainer.innerHTML = "";

          renderSizes();
          renderSelects();
          renderAddons();
          renderColors();
          updateCakePreview();
          renderSummary();
        });
      }

      function renderDashboard() {
        document.getElementById("dashboardContent").innerHTML = `
          <div class="dashboard-grid">
            <section class="warm-card overflow-hidden">
              <div class="dashboard-stats">
                <div class="dashboard-stat">
                  <div class="dashboard-stat-label">Today so far</div>
                  <div class="dashboard-stat-value">₱244</div>
                  <div class="dashboard-stat-change">↑ 135% <span class="text-warm-muted">vs last Monday</span></div>
                </div>
                <div class="dashboard-stat">
                  <div class="dashboard-stat-label">Last 7 days</div>
                  <div class="dashboard-stat-value">₱6,413</div>
                  <div class="dashboard-stat-change">↑ 5.5% <span class="text-warm-muted">vs week before</span></div>
                </div>
                <div class="dashboard-stat">
                  <div class="dashboard-stat-label">Orders today</div>
                  <div class="dashboard-stat-value">6</div>
                  <div class="dashboard-stat-change">↑ 200% <span class="text-warm-muted">vs last Monday</span></div>
                </div>
              </div>
              <div class="p-3 p-md-4">
                <div class="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h2 class="h5 fw-bold mb-1">Sales studio</h2>
                    <p class="small text-warm-muted mb-0">₱212,216 in this range · +28% on the same stretch before</p>
                  </div>
                  <div class="chart-range" aria-label="Chart range">
                    <button type="button" class="active">12M</button><button type="button">6M</button><button type="button">30D</button><button type="button">7D</button>
                  </div>
                </div>
                <div class="sales-chart">
                  <svg viewBox="0 0 900 260" preserveAspectRatio="none" aria-label="Revenue chart">
                    <defs>
                      <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#4d9fe1" stop-opacity=".48"/>
                        <stop offset="100%" stop-color="#4d9fe1" stop-opacity=".04"/>
                      </linearGradient>
                    </defs>
                    <path d="M0 220 C90 205 120 176 180 180 S280 125 330 145 S420 72 480 96 S580 55 620 74 S710 25 760 52 S830 20 900 38 L900 260 L0 260 Z" fill="url(#areaFill)"/>
                    <path d="M0 220 C90 205 120 176 180 180 S280 125 330 145 S420 72 480 96 S580 55 620 74 S710 25 760 52 S830 20 900 38" fill="none" stroke="#63b9ed" stroke-width="3"/>
                  </svg>
                </div>
              </div>
            </section>
            <div class="d-flex flex-column gap-3">
              <section class="warm-card p-3 p-md-4">
                <div class="d-flex justify-content-between">
                  <div><h2 class="h5 fw-bold mb-1">November goal</h2><p class="small text-warm-muted mb-0">29 days to go</p></div>
                  <button class="btn btn-sm btn-outline-secondary" type="button" data-edit-goal>Edit goal</button>
                </div>
                <div class="d-flex align-items-center gap-3 mt-3">
                  <div class="rounded-circle d-grid place-items-center" style="width:92px;height:92px;background:conic-gradient(#63b9ed 1%,rgba(99,185,237,.12) 0);border:10px solid rgba(99,185,237,.08)">
                    <strong>1%</strong>
                  </div>
                  <div class="small flex-grow-1">
                    <div class="d-flex justify-content-between border-bottom py-1"><span class="text-warm-muted">Booked</span><strong>₱244</strong></div>
                    <div class="d-flex justify-content-between border-bottom py-1"><span class="text-warm-muted">Daily pace</span><strong>₱792</strong></div>
                    <div class="d-flex justify-content-between py-1"><span class="text-warm-muted">October</span><strong>₱24,677</strong></div>
                  </div>
                </div>
              </section>
              <section class="warm-card p-3 p-md-4">
                <div class="d-flex justify-content-between"><div><h2 class="h5 fw-bold mb-1">Live store</h2><p class="small text-warm-muted mb-0">Visitors right now</p></div><a class="small" href="#/analytics">Visitors</a></div>
                <div class="d-flex align-items-end gap-2 mt-3"><strong style="font-size:2.2rem">34</strong><span class="text-warm-muted pb-2">on the site</span></div>
                <div class="d-flex justify-content-between small mt-2"><span class="text-warm-muted">Carts open</span><strong>7</strong></div>
              </section>
            </div>
          </div>
          <div class="dashboard-subgrid">
            <section class="warm-card p-3 p-md-4">
              <div class="d-flex justify-content-between mb-3"><div><h2 class="h5 fw-bold mb-1">Packing queue</h2><p class="small text-warm-muted mb-0">3 orders paid and waiting</p></div><a class="small" href="#/orders">Board</a></div>
              ${[
                ["SM","Sofia Moreno","DG-49959 · 2 items","₱750"],
                ["YM","Yara Moreno","DG-49958 · 2 items","₱1,240"],
                ["JH","June Hart","DG-49957 · 2 items","₱670"]
              ].map(r => `<div class="d-flex align-items-center gap-2 border-bottom py-2"><span class="rounded-circle d-grid place-items-center" style="width:34px;height:34px;background:#183d62">${r[0]}</span><div class="small flex-grow-1"><strong>${r[1]}</strong><div class="text-warm-muted">${r[2]}</div></div><strong class="small">${r[3]}</strong><button class="btn btn-sm btn-outline-secondary pack-btn">Packed</button></div>`).join("")}
            </section>
            <section class="warm-card p-3 p-md-4">
              <div class="d-flex justify-content-between mb-3"><div><h2 class="h5 fw-bold mb-1">Running low</h2><p class="small text-warm-muted mb-0">Ingredients below reorder point</p></div><a class="small" href="#/products">Stock</a></div>
              ${[["Butter","0 left · reorder at 40"],["Chocolate","9 left · reorder at 20"],["Sprinkles","12 left · reorder at 25"],["Flowers","18 left · reorder at 30"]].map(r=>`<div class="d-flex align-items-center gap-2 border-bottom py-2"><div class="small flex-grow-1"><strong>${r[0]}</strong><div class="text-warm-muted">${r[1]}</div></div><button class="btn btn-sm btn-outline-secondary restock-btn">Restock</button></div>`).join("")}
            </section>
            <section class="warm-card p-3 p-md-4">
              <h2 class="h5 fw-bold mb-1">Where sales came from</h2><p class="small text-warm-muted mb-3">Last 30 days · ₱23,515</p>
              ${[["Facebook","64%","₱15,007"],["Messenger","15%","₱3,518"],["In store","4%","₱875"],["Wholesale","17%","₱4,115"]].map(r=>`<div class="d-flex justify-content-between border-bottom py-2 small"><span>${r[0]}</span><span class="text-warm-muted">${r[1]}</span><strong>${r[2]}</strong></div>`).join("")}
            </section>
          </div>
          <section class="warm-card p-3 p-md-4 mt-3">
            <div class="d-flex justify-content-between mb-3"><div><h2 class="h5 fw-bold mb-1">Latest orders</h2><p class="small text-warm-muted mb-0">Click a row to open it</p></div><a class="small" href="#/orders">View all →</a></div>
            <div class="table-responsive">
              <table class="module-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Placed</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>${[
                ["DG-49961","Elijah Brennan","1 cake","1 h ago","₱390","Awaiting payment"],
                ["DG-49960","Sofia Moreno","2 items","2 h ago","₱750","Packed"],
                ["DG-49959","Yara Moreno","2 items","3 h ago","₱1,240","Shipped"],
                ["DG-49958","June Hart","1 cake","Yesterday","₱670","Delivered"]
              ].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><strong>${r[4]}</strong></td><td><span class="status-badge ${r[5]==="Delivered"?"success":r[5]==="Awaiting payment"?"warning":""}">${r[5]}</span></td></tr>`).join("")}</tbody></table>
            </div>
          </section>
        `;
      }

      function renderModule(route) {
        const titles = {
          orders:"Orders", products:"Products", analytics:"Analytics", customers:"Customers",
          finances:"Finances", invoices:"Invoices", discounts:"Discounts", chats:"Chats",
          email:"Email", settings:"Settings", help:"Help center"
        };
        const title = titles[route] || "Dashboard";
        const content = document.getElementById("moduleContent");
        let body = "";
        if (route === "orders") {
          body = `<table class="module-table"><thead><tr><th>Order</th><th>Customer</th><th>Pickup</th><th>Total</th><th>Status</th></tr></thead><tbody>${[
            ["DG-49961","Elijah Brennan","Dec 3","₱390","Awaiting payment"],["DG-49960","Sofia Moreno","Dec 3","₱750","Packed"],["DG-49959","Yara Moreno","Dec 4","₱1,240","Shipped"]
          ].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="status-badge">${r[4]}</span></td></tr>`).join("")}</tbody></table>`;
        } else if (route === "products") {
          body = `<table class="module-table"><thead><tr><th>Product</th><th>Type</th><th>Stock</th><th>Price</th><th>Status</th></tr></thead><tbody>${[
            ["Solo Bento Cake","Bento","Unlimited","₱200","Active"],["Special Bento Cake","Bento","Unlimited","₱250","Active"],["4-inch Custom Round","Round","Unlimited","₱250","Active"],["6-inch Custom Round","Round","Unlimited","₱600","Active"],["Cupcakes","Cupcakes","Unlimited","₱300","Active"],["Cake Combo","Combo","Unlimited","₱400","Active"]
          ].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="status-badge success">${r[4]}</span></td></tr>`).join("")}</tbody></table>`;
        } else if (route === "analytics") {
          body = `<div class="row g-3"><div class="col-md-4"><div class="warm-card p-3"><div class="text-warm-muted small">Conversion</div><div class="fs-2 fw-bold">2.5%</div></div></div><div class="col-md-4"><div class="warm-card p-3"><div class="text-warm-muted small">Average order</div><div class="fs-2 fw-bold">₱785</div></div></div><div class="col-md-4"><div class="warm-card p-3"><div class="text-warm-muted small">Store visitors</div><div class="fs-2 fw-bold">34</div></div></div></div><div class="warm-card p-4 mt-3"><h2 class="h5">Traffic overview</h2><div class="sales-chart" style="height:300px"><svg viewBox="0 0 900 260" preserveAspectRatio="none"><path d="M0 210 C100 190 150 220 230 170 S370 130 450 150 S610 70 700 95 S820 35 900 60" fill="none" stroke="#63b9ed" stroke-width="3"/></svg></div></div>`;
        } else if (route === "customers") {
          body = `<table class="module-table"><thead><tr><th>Customer</th><th>Contact</th><th>Orders</th><th>Spent</th><th>Last order</th></tr></thead><tbody>${[
            ["Sofia Moreno","Messenger","4","₱2,940","Today"],["Elijah Brennan","0917 555 1234","3","₱1,710","Today"],["Yara Moreno","yara@email.com","2","₱1,240","Yesterday"],["June Hart","June H.","1","₱670","Nov 28"]
          ].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("")}</tbody></table>`;
        } else if (route === "invoices") {
          body = `<table class="module-table"><thead><tr><th>Invoice</th><th>Customer</th><th>Due</th><th>Amount</th><th>Status</th></tr></thead><tbody>${[
            ["INV-1042","Sofia Moreno","Dec 3","₱750","Paid"],["INV-1041","Elijah Brennan","Dec 3","₱390","Open"],["INV-1040","Yara Moreno","Dec 4","₱1,240","Sent"]
          ].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="status-badge ${r[4]==="Paid"?"success":""}">${r[4]}</span></td></tr>`).join("")}</tbody></table>`;
        } else if (route === "chats") {
          body = `<div class="row g-3"><div class="col-md-4">${[
            ["Sofia Moreno","My cake is ready?","2m"],["Yara Moreno","Sent inspiration photos","18m"],["June Hart","Thank you!","1h"]
          ].map(r=>`<div class="warm-card p-3 mb-2"><strong>${r[0]}</strong><div class="small text-warm-muted">${r[1]}</div><div class="small text-warm-muted mt-1">${r[2]}</div></div>`).join("")}</div><div class="col-md-8"><div class="warm-card p-4"><h2 class="h5">Sofia Moreno</h2><div class="p-3 rounded-3 mb-2" style="background:rgba(99,185,237,.12);max-width:75%">Is my 6-inch cake ready for pickup tomorrow?</div><div class="ms-auto p-3 rounded-3" style="background:#204a72;max-width:75%">Yes! Pickup is confirmed for 1:00 PM to 3:00 PM.</div><input class="form-control mt-4" placeholder="Write a reply..."></div></div></div>`;
        } else if (route === "email") {
          body = `<table class="module-table"><thead><tr><th>Subject</th><th>Recipient</th><th>Type</th><th>Sent</th></tr></thead><tbody><tr><td><strong>Pickup reminder</strong></td><td>Sofia Moreno</td><td>Reminder</td><td>Today, 9:12 AM</td></tr><tr><td><strong>Order confirmed</strong></td><td>Elijah Brennan</td><td>Confirmation</td><td>Yesterday</td></tr></tbody></table>`;
        } else if (route === "settings") {
          body = `<div class="warm-card p-4"><h2 class="h5">Store settings</h2><div class="row g-3 mt-1"><div class="col-md-6"><label class="form-label">Store name</label><input class="form-control" name="storeName" value="DAM'G Delights"></div><div class="col-md-6"><label class="form-label">Currency</label><select class="form-select" name="currency"><option>PHP — Philippine Peso</option></select></div><div class="col-md-6"><label class="form-label">Downpayment</label><input class="form-control" name="downpaymentPercent" type="number" value="50"></div><div class="col-md-6"><label class="form-label">Lead time</label><input class="form-control" name="leadTime" value="2 days"></div></div><button class="btn btn-terracotta mt-3" type="button">Save changes</button></div>`;
        } else if (route === "help") {
          body = `<div class="warm-card p-4"><h2 class="h5">Help center</h2><div class="mt-3"><div class="border-bottom py-3"><strong>How do I confirm a cake order?</strong><div class="small text-warm-muted mt-1">Open Orders, review payment and pickup details, then update the order status.</div></div><div class="border-bottom py-3"><strong>How do I restock ingredients?</strong><div class="small text-warm-muted mt-1">Use the Restock action in the dashboard Running low panel.</div></div><div class="py-3"><strong>How does the cake builder work?</strong><div class="small text-warm-muted mt-1">Choose a cake, customize it, enter pickup details, and copy the Messenger summary.</div></div></div></div>`;
        } else if (route === "finances") {
          body = `<div class="dashboard-stats warm-card"><div class="dashboard-stat"><div class="dashboard-stat-label">Gross sales</div><div class="dashboard-stat-value">₱212k</div></div><div class="dashboard-stat"><div class="dashboard-stat-label">Net sales</div><div class="dashboard-stat-value">₱198k</div></div><div class="dashboard-stat"><div class="dashboard-stat-label">Refunded</div><div class="dashboard-stat-value">₱14k</div></div></div>`;
        } else if (route === "discounts") {
          body = `<table class="module-table"><thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Used</th><th>Status</th></tr></thead><tbody><tr><td><strong>SWEET10</strong></td><td>Percentage</td><td>10%</td><td>12</td><td><span class="status-badge success">Active</span></td></tr><tr><td><strong>CAKE500</strong></td><td>Fixed amount</td><td>₱500</td><td>4</td><td><span class="status-badge">Scheduled</span></td></tr></tbody></table>`;
        } else {
          body = `<div class="warm-card p-4">No module content.</div>`;
        }
        content.innerHTML = `
          <div class="module-toolbar"><div><h2>${title}</h2><p class="small text-warm-muted mb-0">${title} workspace</p></div><button class="btn btn-terracotta btn-sm" type="button" data-module-action>${route === "products" ? "Add product" : route === "orders" ? "New order" : "Create"}</button></div>
          <div class="warm-card p-3 p-md-4">${body}</div>
          <div id="savedRecords" class="mt-3"></div>
        `;
      }

      function showModuleToast(message) {
        document.querySelector(".module-toast")?.remove();
        const toast = document.createElement("div");
        toast.className = "module-toast";
        toast.textContent = message;
        document.body.appendChild(toast);
        window.setTimeout(() => toast.remove(), 3200);
      }

      function updateDatabaseAccount(user) {
        databaseUser = user;
        const status = document.getElementById("databaseStatus");
        const button = document.getElementById("authButton");
        const avatar = document.getElementById("sidebarAvatar");
        const configured = Boolean(window.DamgDatabase?.isConfigured());

        if (status) {
          status.textContent = !configured
            ? "Database not configured"
            : user
              ? `Connected · ${user.email}`
              : "Not signed in";
        }
        if (button) button.textContent = user ? "Sign out" : configured ? "Sign in" : "Set up database";
        if (avatar && user?.email) avatar.textContent = user.email.slice(0, 2).toUpperCase();
        if (user) hydrateModuleRecords((location.hash.replace("#/", "") || "dashboard").toLowerCase());
      }

      function openAuthDialog() {
        const dialog = document.getElementById("authDialog");
        const configured = Boolean(window.DamgDatabase?.isConfigured());
        document.getElementById("authSetupHint").textContent = configured
          ? "Sign in to save and access your store data from any device."
          : "First create a Supabase project, run supabase/schema.sql, then add your project URL and anon key to supabase-config.js. See SUPABASE_SETUP.md.";
        document.getElementById("authMessage").textContent = "";
        document.getElementById("authDialogTitle").textContent = authMode === "signin" ? "Sign in" : "Create account";
        document.getElementById("authSubmitButton").textContent = authMode === "signin" ? "Sign in" : "Create account";
        document.getElementById("authModeButton").textContent = authMode === "signin" ? "Create account" : "Back to sign in";
        if (!dialog.open) {
          if (typeof dialog.showModal === "function") dialog.showModal();
          else dialog.setAttribute("open", "");
        }
      }

      async function initializeDatabase() {
        if (!window.DamgDatabase) {
          updateDatabaseAccount(null);
          showModuleToast("Database module failed to load. Reload the page and check the script files.");
          return;
        }
        window.DamgDatabase.subscribe(updateDatabaseAccount);
        try {
          const result = await window.DamgDatabase.initialize();
          updateDatabaseAccount(result.user);
        } catch (error) {
          updateDatabaseAccount(null);
          showModuleToast(error.message);
        }
      }

      function getModuleDialogFields(route) {
        const field = (label, name, type = "text", value = "", options = "") =>
          `<div class="mb-3"><label class="form-label small">${label}</label>${type === "select"
            ? `<select class="form-select" name="${name}" required>${options}</select>`
            : `<input class="form-control" name="${name}" type="${type}" value="${value}" required />`}</div>`;

        switch (route) {
          case "orders":
            return field("Customer name", "name") + field("Pickup date", "date", "date") +
              field("Order total (PHP)", "total", "number", "200") +
              field("Status", "status", "select", "", `<option>Awaiting payment</option><option>Packed</option><option>Shipped</option><option>Delivered</option>`);
          case "products":
            return field("Product name", "name") + field("Product type", "type") +
              field("Price (PHP)", "price", "number", "200") + field("Stock", "stock", "text", "Unlimited");
          case "customers":
            return field("Customer name", "name") + field("Messenger or mobile", "contact") +
              field("Email", "email", "email");
          case "analytics":
            return field("Report name", "name") + field("Date range", "range", "select", "", `<option>Last 7 days</option><option>Last 30 days</option><option>Last 12 months</option>`) +
              field("Metric", "metric", "select", "", `<option>Revenue</option><option>Orders</option><option>Visitors</option><option>Conversion</option>`);
          case "finances":
            return field("Transaction name", "name") + field("Amount (PHP)", "amount", "number") +
              field("Type", "type", "select", "", `<option>Sale</option><option>Expense</option><option>Refund</option>`);
          case "invoices":
            return field("Customer name", "name") + field("Due date", "date", "date") +
              field("Amount (PHP)", "amount", "number");
          case "discounts":
            return field("Discount code", "code") + field("Value", "value") +
              field("Status", "status", "select", "", `<option>Active</option><option>Scheduled</option><option>Expired</option>`);
          case "chats":
            return field("Customer name", "name") + field("Message", "message") +
              field("Channel", "channel", "select", "", `<option>Messenger</option><option>Facebook</option><option>SMS</option>`);
          case "email":
            return field("Recipient", "recipient", "email") + field("Subject", "subject") +
              `<div class="mb-3"><label class="form-label small">Message</label><textarea class="form-control" name="message" rows="4" required></textarea></div>`;
          default:
            return field("Name", "name") + `<div class="mb-3"><label class="form-label small">Details</label><textarea class="form-control" name="details" rows="3"></textarea></div>`;
        }
      }

      function openModuleDialog(route) {
        const dialog = document.getElementById("moduleDialog");
        const title = document.getElementById("moduleDialogTitle");
        const submit = document.getElementById("moduleDialogSubmit");
        const labels = {
          orders:"New order", products:"Add product", customers:"Add customer", analytics:"Create report",
          finances:"Record transaction", invoices:"Create invoice", discounts:"Create discount",
          chats:"New conversation", email:"Compose email"
        };
        title.textContent = labels[route] || "Create";
        submit.textContent = labels[route] || "Create";
        document.getElementById("moduleDialogBody").innerHTML = getModuleDialogFields(route);
        dialog.dataset.route = route;
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }

      function recordTypeForRoute(route) {
        const types = {
          orders: "order",
          products: "product",
          customers: "customer",
          analytics: "report",
          finances: "transaction",
          invoices: "invoice",
          discounts: "discount",
          chats: "conversation",
          email: "email",
          settings: "setting"
        };
        return types[route];
      }

      function renderRecordCells(route, payload, id) {
        const safe = (value) => escapeHtml(String(value ?? ""));
        if (route === "orders") {
          const number = "DG-" + String(id || "NEW").slice(0, 6).toUpperCase();
          return `<td><strong>${number}</strong></td><td>${safe(payload.name)}</td><td>${safe(payload.date)}</td><td>₱${Number(payload.total || 0).toLocaleString()}</td><td><span class="status-badge">${safe(payload.status)}</span></td>`;
        }
        if (route === "products") {
          return `<td><strong>${safe(payload.name)}</strong></td><td>${safe(payload.type)}</td><td>${safe(payload.stock)}</td><td>₱${Number(payload.price || 0).toLocaleString()}</td><td><span class="status-badge success">Active</span></td>`;
        }
        if (route === "customers") {
          return `<td><strong>${safe(payload.name)}</strong></td><td>${safe(payload.contact || payload.email)}</td><td>0</td><td>₱0</td><td>New</td>`;
        }
        if (route === "invoices") {
          const number = "INV-" + String(id || "NEW").slice(0, 6).toUpperCase();
          return `<td><strong>${number}</strong></td><td>${safe(payload.name)}</td><td>${safe(payload.date)}</td><td>₱${Number(payload.amount || 0).toLocaleString()}</td><td><span class="status-badge">Open</span></td>`;
        }
        if (route === "discounts") {
          return `<td><strong>${safe(payload.code)}</strong></td><td>Custom</td><td>${safe(payload.value)}</td><td>0</td><td><span class="status-badge success">${safe(payload.status)}</span></td>`;
        }
        return "";
      }

      function addRecordCard(record) {
        const container = document.getElementById("savedRecords");
        if (!container || container.querySelector(`[data-record-id="${CSS.escape(record.id)}"]`)) return;
        const payload = record.payload;
        const title = payload.name || payload.code || payload.subject || payload.recipient || payload.message || record.type;
        const details = Object.entries(payload)
          .filter(([key]) => key !== "name")
          .map(([key, value]) => `${key}: ${String(value)}`)
          .join(" · ");
        container.insertAdjacentHTML("afterbegin", `
          <div class="warm-card p-3 mb-2" data-record-id="${escapeHtml(record.id)}">
            <strong>${escapeHtml(String(title))}</strong>
            <div class="small text-warm-muted">${escapeHtml(details)}</div>
          </div>
        `);
      }

      async function hydrateModuleRecords(route) {
        const recordType = recordTypeForRoute(route);
        if (!recordType || !window.DamgDatabase?.isConfigured() || !databaseUser) return;
        try {
          const records = await window.DamgDatabase.listRecords(recordType);
          if ((location.hash.replace("#/", "") || "dashboard").toLowerCase() !== route) return;
          const table = document.querySelector("#moduleContent table.module-table tbody");
          if (table) {
            records.slice().reverse().forEach((record) => {
              if (table.querySelector(`[data-record-id="${CSS.escape(record.id)}"]`)) return;
              const cells = renderRecordCells(route, record.payload, record.id);
              if (cells) table.insertAdjacentHTML("afterbegin", `<tr data-record-id="${escapeHtml(record.id)}">${cells}</tr>`);
            });
          } else {
            records.forEach(addRecordCard);
          }
        } catch (error) {
          showModuleToast(error.message);
        }
      }

      async function addCreatedModuleItem(route, formData) {
        const recordType = recordTypeForRoute(route);
        if (!recordType) throw new Error("This section does not support saved records yet.");

        const payload = Object.fromEntries(formData.entries());
        ["total", "price", "amount"].forEach((key) => {
          if (payload[key] !== undefined) payload[key] = Number(payload[key]);
        });
        const record = await window.DamgDatabase.createRecord(recordType, payload);
        const table = document.querySelector("#moduleContent table.module-table tbody");
        const cells = renderRecordCells(route, payload, record.id);
        if (table && cells) {
          table.insertAdjacentHTML("afterbegin", `<tr data-record-id="${escapeHtml(record.id)}">${cells}</tr>`);
        } else {
          addRecordCard(record);
        }
        showModuleToast("Saved to Supabase");
      }

      function routeApp() {
        const route = (location.hash.replace("#/", "") || "dashboard").toLowerCase();
        const openDialog = document.getElementById("moduleDialog");
        if (openDialog?.open && typeof openDialog.close === "function") openDialog.close();
        const dashboard = document.getElementById("dashboardView");
        const module = document.getElementById("moduleView");
        const builder = document.getElementById("cakeBuilderView");
        [dashboard,module,builder].forEach(v => v.classList.remove("active"));
        document.querySelectorAll("[data-route]").forEach(a => a.classList.toggle("active", a.dataset.route === route));
        const mobileBar = document.getElementById("mobileBottomBar");
        if (mobileBar) mobileBar.style.display = route === "cake-builder" ? "" : "none";
        const routeNames = {dashboard:"Dashboard",orders:"Orders",products:"Products",analytics:"Analytics",customers:"Customers",finances:"Finances",invoices:"Invoices",discounts:"Discounts",chats:"Chats",email:"Email","cake-builder":"Cake Builder",settings:"Settings",help:"Help center"};
        document.querySelector(".dashboard-greeting").textContent = route === "dashboard" ? "Good morning, DAM'G Delights" : routeNames[route] || "DAM'G Delights";
        document.querySelector(".dashboard-date").innerHTML = `${routeNames[route] || "Workspace"} <span class="mx-1">•</span> <span id="dashboardDate"></span>`;
        const date = document.getElementById("dashboardDate");
        if (date) date.textContent = new Intl.DateTimeFormat("en-PH",{weekday:"long",month:"long",day:"numeric"}).format(new Date());
        if (route === "dashboard") { dashboard.classList.add("active"); renderDashboard(); }
        else if (route === "cake-builder") builder.classList.add("active");
        else {
          module.classList.add("active");
          renderModule(route);
          hydrateModuleRecords(route);
        }
      }

      window.addEventListener("hashchange", routeApp);

      function init() {
        const minDate = getLocalISODate(0);
        const defaultPickup = getLocalISODate(2);
        const dashboardDate = document.getElementById("dashboardDate");
        if (dashboardDate) {
          dashboardDate.textContent = new Intl.DateTimeFormat("en-PH", {
            weekday: "long",
            month: "long",
            day: "numeric"
          }).format(new Date());
        }
        el.pickupDate.min = minDate;
        el.pickupDate.value = defaultPickup;
        state.pickupDate = defaultPickup;

        el.pickupTime.value = "1:00 PM - 3:00 PM";
        state.pickupTime = "1:00 PM - 3:00 PM";

        renderSizes();
        renderSelects();
        renderAddons();
        renderColors();
        updateCakePreview();
        renderSummary();
        bindEvents();
        routeApp();
        document.addEventListener("click", (event) => {
          const rangeButton = event.target.closest(".chart-range button");
          if (rangeButton) {
            rangeButton.parentElement.querySelectorAll("button").forEach((button) => button.classList.remove("active"));
            rangeButton.classList.add("active");
          }
          const packButton = event.target.closest(".pack-btn");
          if (packButton) {
            packButton.textContent = "Done";
            packButton.disabled = true;
            packButton.classList.add("text-success");
          }
          const restockButton = event.target.closest(".restock-btn");
          if (restockButton) {
            restockButton.textContent = "Restocked";
            restockButton.disabled = true;
          }
          const editGoal = event.target.closest("[data-edit-goal]");
          if (editGoal) {
            const value = prompt("Set monthly sales goal", "24000");
            if (value && Number(value) > 0) editGoal.textContent = "₱" + Number(value).toLocaleString();
          }
          const searchButton = event.target.closest("[data-open-search]");
          if (searchButton) {
            const term = prompt("Search DAM'G Delights");
            if (term) {
              const routes = ["dashboard","orders","products","analytics","customers","finances","invoices","discounts","chats","email","cake-builder","settings","help"];
              const match = routes.find((route) => route.includes(term.toLowerCase())) || "dashboard";
              location.hash = "#/" + match;
            }
          }
          const saveSettings = event.target.closest(".warm-card button.btn-terracotta");
          if (saveSettings && location.hash === "#/settings") {
            const fields = Array.from(document.querySelectorAll("#moduleContent .warm-card input, #moduleContent .warm-card select"));
            const payload = Object.fromEntries(fields.map((field) => [field.name, field.value]));
            window.DamgDatabase.createRecord("setting", payload)
              .then(() => showModuleToast("Settings saved to Supabase"))
              .catch((error) => showModuleToast(error.message));
          }
          const moduleAction = event.target.closest("[data-module-action]");
          if (moduleAction) {
            const route = (location.hash.replace("#/", "") || "dashboard").toLowerCase();
            openModuleDialog(route);
          }
          if (event.target.closest("[data-close-module-dialog]")) {
            const dialog = document.getElementById("moduleDialog");
            if (typeof dialog.close === "function") dialog.close();
            else dialog.removeAttribute("open");
          }
        });

        document.getElementById("moduleForm").addEventListener("submit", async (event) => {
          event.preventDefault();
          const dialog = document.getElementById("moduleDialog");
          const route = dialog.dataset.route || "dashboard";
          const formData = new FormData(event.currentTarget);
          const submit = document.getElementById("moduleDialogSubmit");
          const originalLabel = submit.textContent;
          submit.disabled = true;
          submit.textContent = "Saving...";
          try {
            await addCreatedModuleItem(route, formData);
            if (typeof dialog.close === "function") dialog.close();
            else dialog.removeAttribute("open");
            event.currentTarget.reset();
          } catch (error) {
            showModuleToast(error.message);
          } finally {
            submit.disabled = false;
            submit.textContent = originalLabel;
          }
        });

        document.getElementById("authButton").addEventListener("click", async () => {
          if (!databaseUser) {
            authMode = "signin";
            openAuthDialog();
            return;
          }
          try {
            await window.DamgDatabase.signOut();
            showModuleToast("Signed out");
          } catch (error) {
            showModuleToast(error.message);
          }
        });

        document.getElementById("authModeButton").addEventListener("click", () => {
          authMode = authMode === "signin" ? "signup" : "signin";
          openAuthDialog();
        });

        document.querySelectorAll("[data-close-auth-dialog]").forEach((button) => {
          button.addEventListener("click", () => {
            const dialog = document.getElementById("authDialog");
            if (typeof dialog.close === "function") dialog.close();
            else dialog.removeAttribute("open");
          });
        });

        document.getElementById("authForm").addEventListener("submit", async (event) => {
          event.preventDefault();
          const message = document.getElementById("authMessage");
          const submit = document.getElementById("authSubmitButton");
          const email = document.getElementById("authEmail").value.trim();
          const password = document.getElementById("authPassword").value;
          submit.disabled = true;
          message.textContent = authMode === "signin" ? "Signing in..." : "Creating account...";
          message.className = "small text-warm-muted";
          try {
            if (authMode === "signin") {
              await window.DamgDatabase.signIn(email, password);
              document.getElementById("authDialog").close();
              showModuleToast("Signed in and connected to Supabase");
              routeApp();
            } else {
              const result = await window.DamgDatabase.signUp(email, password);
              if (result.session) {
                document.getElementById("authDialog").close();
                showModuleToast("Account created and signed in");
                routeApp();
              } else {
                message.textContent = "Account created. Check your email to confirm it, then sign in.";
                message.className = "small text-success";
              }
            }
          } catch (error) {
            message.textContent = error.message;
            message.className = "small text-danger";
          } finally {
            submit.disabled = false;
          }
        });

        initializeDatabase();
      }

      init();
    })();
