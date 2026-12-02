(function () {
      "use strict";

      const MAX_DEDICATION_LENGTH = 30;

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
          id: "bento-special-4x3",
          name: "Special Bento Cake",
          dimensions: "4x3",
          details: "4x3 in • Transparent/Cake Box",
          summaryLabel: "Special Bento Cake (4x3, Transparent/Cake Box)",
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
        { id: "vanilla-chiffon", name: "Vanilla Chiffon", add: 0, previewColor: "#f0d39a" },
        { id: "chocolate-fudge", name: "Moist Chocolate Fudge", add: 0, previewColor: "#59382f" }
      ];

      const FILLINGS = [
        { id: "chocolate", name: "Chocolate", add: 0, previewColor: "#59382f" },
        { id: "ube", name: "Ube", add: 0, previewColor: "#9b79c9" },
        { id: "strawberry", name: "Strawberry", add: 0, previewColor: "#e88198" }
      ];

      const ADDONS = [
        { id: "topper", name: "Happy Birthday Cake Topper", add: 30 },
        { id: "topper-balls", name: "Cake Topper Balls", add: 50 }
      ];

      const ICING_COLORS = [
        { id: "white", name: "White", hex: "#FFF9F2", textColor: "#3E2723" },
        { id: "red", name: "Red", hex: "#E53935", textColor: "#FFFFFF" },
        { id: "blue", name: "Blue", hex: "#2878D0", textColor: "#FFFFFF" },
        { id: "yellow", name: "Yellow", hex: "#FDD835", textColor: "#3E2723" },
        { id: "pink", name: "Pink", hex: "#F48FB1", textColor: "#4A2525" },
        { id: "green", name: "Green", hex: "#43A047", textColor: "#FFFFFF" },
        { id: "purple", name: "Purple", hex: "#8E5CC2", textColor: "#FFFFFF" },
        { id: "orange", name: "Orange", hex: "#FB8C00", textColor: "#3E2723" },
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
        pickupTime: "1:00 PM - 2:00 PM",
        customerType: "",
        customerName: "",
        customerContact: "",
        notes: ""
      };
      const el = {
        form: document.getElementById("cakeOrderForm"),
        sizeOptionsGrid: document.getElementById("sizeOptionsGrid"),
        flavorOptions: document.getElementById("flavorOptions"),
        fillingOptions: document.getElementById("fillingOptions"),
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
        customerType: document.getElementById("customerType"),
        customerTypeFirst: document.getElementById("customerTypeFirst"),
        customerName: document.getElementById("customerName"),
        customerContact: document.getElementById("customerContact"),
        orderNotes: document.getElementById("orderNotes"),
        summaryItems: document.getElementById("summaryItems"),
        summaryDetails: document.getElementById("summaryDetails"),
        totalPriceDisplay: document.getElementById("totalPriceDisplay"),
        downpaymentDisplay: document.getElementById("downpaymentDisplay"),
        downpaymentLabel: document.getElementById("downpaymentLabel"),
        balanceLabel: document.getElementById("balanceLabel"),
        balanceDisplay: document.getElementById("balanceDisplay"),
        mobileTotalDisplay: document.getElementById("mobileTotalDisplay"),
        mobileDpDisplay: document.getElementById("mobileDpDisplay"),
        mobileDpLabel: document.getElementById("mobileDpLabel"),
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

      function renderSelectionCards(container, options, selectedId, groupName) {
        container.innerHTML = options.map((option) => {
          const selected = selectedId === option.id;
          return `
            <label class="selection-card ${selected ? "selected" : ""}">
              <input class="selection-radio visually-hidden" type="radio" name="${groupName}" value="${option.id}" ${selected ? "checked" : ""} />
              <span class="selection-card-content">
                <span class="fw-semibold">${option.name}</span>
                <span class="small text-warm-muted">${option.add ? `+${formatPHP(option.add)}` : "No extra charge"}</span>
              </span>
            </label>
          `;
        }).join("");
      }

      function renderSelections() {
        renderSelectionCards(el.flavorOptions, FLAVORS, state.flavorId, "flavor");
        renderSelectionCards(el.fillingOptions, FILLINGS, state.fillingId, "filling");
      }

      function syncSelectedCards(container) {
        container.querySelectorAll(".selection-card").forEach((card) => {
          card.classList.toggle("selected", card.querySelector("input").checked);
        });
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
                <circle cx="0" cy="0" r="4" fill="#f48fb1" stroke="#fff" stroke-width="1" />
                <circle cx="38" cy="0" r="3.5" fill="#fdd835" stroke="#fff" stroke-width="1" />
                <circle cx="76" cy="0" r="4" fill="#8e5cc2" stroke="#fff" stroke-width="1" />
                <circle cx="114" cy="0" r="3.5" fill="#43a047" stroke="#fff" stroke-width="1" />
              </g>
            `;
          }
          if (topperStick) topperStick.setAttribute("y1", "129");
          if (dedicationContainer) {
            dedicationContainer.innerHTML = dedicationText
              ? `<rect x="115" y="108" width="130" height="18" rx="9" fill="#ffffff" stroke="#d8c3b2" stroke-width="1" />
                 <text x="180" y="120" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="${dedicationText.length > 22 ? 7 : 9.5}" fill="${textColor}" text-anchor="middle">${escapeHtml(dedicationText.slice(0, MAX_DEDICATION_LENGTH))}</text>`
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
              <g transform="translate(${bCx - 26}, ${bTop - 4})" stroke="#ffffff" stroke-width="1">
                <circle cx="-4" cy="-2" r="4" fill="#f48fb1" />
                <circle cx="7" cy="-5" r="4" fill="#fdd835" />
                <circle cx="17" cy="-1" r="4" fill="#8e5cc2" />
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
          bodyHeight = sizeId === "bento-special-4x3" ? 56 : 48;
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

        // Cake topper balls aligned to the selected cake's top surface
        if (berriesContainer) {
          const ballRadius = Math.max(3, Math.min(5, rx / 14));
          berriesContainer.innerHTML = `
            <g transform="translate(${cx}, ${yTop - ry * 0.2})" stroke="#ffffff" stroke-width="1">
              <circle cx="-20" cy="0" r="${ballRadius}" fill="#f48fb1" />
              <circle cx="-10" cy="-5" r="${ballRadius}" fill="#fdd835" />
              <circle cx="0" cy="-7" r="${ballRadius}" fill="#8e5cc2" />
              <circle cx="10" cy="-5" r="${ballRadius}" fill="#43a047" />
              <circle cx="20" cy="0" r="${ballRadius}" fill="#2878d0" />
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
        el.dedicationCount.textContent = `${state.dedication.length} / ${MAX_DEDICATION_LENGTH}`;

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
          const firstWord = dedicationText ? dedicationText.split(/[\s,!]+/).filter(Boolean).pop() : "Happy Bday";
          const label = firstWord || "Happy Bday";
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

        const hasTopper = state.addonIds.has("topper");
        const hasTopperBalls = state.addonIds.has("topper-balls");

        if (addonPiping) addonPiping.style.display = "none";
        if (addonBerries) addonBerries.style.display = hasTopperBalls ? "block" : "none";
        if (addonTopper) addonTopper.style.display = hasTopper ? "block" : "none";

        // 6. Toggle Floating Pointer Badges & Leader Lines
        togglePointerFeature("size", true);
        togglePointerFeature("icing", true);
        togglePointerFeature("topper", hasTopper);
        togglePointerFeature("garnish", hasTopperBalls);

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
        const downpayment = state.customerType === "First-time Customer" ? total * 0.5 : 0;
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
          `• Customer Status: ${state.customerType || "Not selected"}`,
          `• Customer Name: ${state.customerName.trim() || "Not provided"}`,
          `• Contact: ${state.customerContact.trim() || "Not provided"}`,
          "• Inspo Design: Please send your inspiration photo in Messenger (optional)"
        ];

        if (state.notes.trim()) {
          lines.push(`• Notes / Allergens: ${state.notes.trim()}`);
        }

        const isFirstTimeCustomer = state.customerType === "First-time Customer";
        const isReturningCustomer = state.customerType === "Returning Customer";
        const paymentLines = isFirstTimeCustomer
          ? [
              `50% DOWNPAYMENT: ${formatPHP(breakdown.downpayment)}`,
              `50% BALANCE ON PICKUP: ${formatPHP(breakdown.balance)}`
            ]
          : isReturningCustomer
            ? [
                "DOWNPAYMENT: Not required for returning customers",
                `FULL BALANCE ON PICKUP: ${formatPHP(breakdown.balance)}`
              ]
            : ["Select customer status to see payment details"];

        lines.push(
          "--------------------------------",
          `TOTAL ESTIMATE: ${formatPHP(breakdown.total)}`,
          ...paymentLines,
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
          <div class="mb-1"><strong>Customer Status:</strong> ${state.customerType ? escapeHtml(state.customerType) : "—"}</div>
          <div><strong>Customer:</strong> ${state.customerName.trim() ? escapeHtml(state.customerName.trim()) : "—"}${state.customerContact.trim() ? ` • ${escapeHtml(state.customerContact.trim())}` : ""}</div>
          <div class="mt-1"><strong>Inspo Design:</strong> Send your photo in Messenger if available.</div>
        `;

        const totalFmt = formatPHP(b.total);
        const dpFmt = formatPHP(b.downpayment);
        const balFmt = formatPHP(b.balance);
        const isFirstTimeCustomer = state.customerType === "First-time Customer";
        const isReturningCustomer = state.customerType === "Returning Customer";

        el.totalPriceDisplay.textContent = totalFmt;
        el.downpaymentDisplay.textContent = dpFmt;
        el.downpaymentLabel.textContent = isFirstTimeCustomer
          ? "50% Downpayment (to reserve)"
          : isReturningCustomer
            ? "Downpayment (not required)"
            : "Select customer status";
        el.balanceLabel.textContent = isFirstTimeCustomer
          ? "50% Balance upon pickup"
          : isReturningCustomer
            ? "Full balance upon pickup"
            : "Payment due upon pickup";
        el.balanceDisplay.textContent = balFmt;
        el.mobileTotalDisplay.textContent = totalFmt;
        el.mobileDpDisplay.textContent = dpFmt;
        el.mobileDpLabel.textContent = isFirstTimeCustomer
          ? "50% DP"
          : isReturningCustomer
            ? "No downpayment"
            : "Select status";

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

        el.customerType.classList.toggle("is-invalid", !state.customerType);
        if (!state.customerType && !firstInvalid) firstInvalid = el.customerTypeFirst;

        if (firstInvalid) {
          const invalidTarget = firstInvalid === el.customerTypeFirst ? el.customerType : firstInvalid;
          invalidTarget.scrollIntoView({ behavior: "smooth", block: "center" });
          firstInvalid.focus({ preventScroll: true });
          showAlert("warning", "Almost there!", "Please fill in your pickup date/time, customer status, name, and contact details before copying.");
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
          customerType: state.customerType,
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
          showToast("Cake order saved to Supabase");
        } catch (error) {
          showToast(error.message);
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
        el.flavorOptions.addEventListener("change", (e) => {
          if (e.target.name !== "flavor") return;
          state.flavorId = e.target.value;
          syncSelectedCards(el.flavorOptions);
          updateCakePreview();
          renderSummary();
        });

        el.fillingOptions.addEventListener("change", (e) => {
          if (e.target.name !== "filling") return;
          state.fillingId = e.target.value;
          syncSelectedCards(el.fillingOptions);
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
          state.dedication = e.target.value.slice(0, MAX_DEDICATION_LENGTH);
          e.target.value = state.dedication;
          updateCakePreview();
          renderSummary();
        });

        document.querySelectorAll(".chip-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const preset = btn.dataset.preset.slice(0, MAX_DEDICATION_LENGTH);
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

        el.customerType.addEventListener("change", (e) => {
          if (e.target.name !== "customerType") return;
          state.customerType = e.target.value;
          el.customerType.classList.remove("is-invalid");
          syncSelectedCards(el.customerType);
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
          state.pickupTime = "1:00 PM - 2:00 PM";
          state.customerType = "";
          state.customerName = "";
          state.customerContact = "";
          state.notes = "";

          el.customColorInput.value = "";
          el.dedicationInput.value = "";
          el.pickupDate.value = state.pickupDate;
          el.pickupTime.value = state.pickupTime;
          el.customerType.querySelectorAll('input[name="customerType"]').forEach((radio) => {
            radio.checked = false;
          });
          el.customerName.value = "";
          el.customerContact.value = "";
          el.orderNotes.value = "";
          [el.pickupDate, el.pickupTime, el.customerName, el.customerContact].forEach((f) =>
            f.classList.remove("is-invalid")
          );
          el.customerType.classList.remove("is-invalid");
          el.copyAlertContainer.innerHTML = "";

          renderSizes();
          renderSelections();
          renderAddons();
          renderColors();
          updateCakePreview();
          renderSummary();
        });
      }

      function showToast(message) {
        document.querySelector(".app-toast")?.remove();
        const toast = document.createElement("div");
        toast.className = "app-toast";
        toast.textContent = message;
        document.body.appendChild(toast);
        window.setTimeout(() => toast.remove(), 3200);
      }

      function updateDatabaseAccount(user) {
        el.saveCakeOrderBtn.hidden = !user;
      }

      async function initializeDatabase() {
        if (!window.DamgDatabase) {
          updateDatabaseAccount(null);
          return;
        }
        window.DamgDatabase.subscribe(updateDatabaseAccount);
        try {
          const result = await window.DamgDatabase.initialize();
          updateDatabaseAccount(result.user);
        } catch (error) {
          updateDatabaseAccount(null);
          showToast(error.message);
        }
      }

      function init() {
        const minDate = getLocalISODate(0);
        const defaultPickup = getLocalISODate(2);
        el.pickupDate.min = minDate;
        el.pickupDate.value = defaultPickup;
        state.pickupDate = defaultPickup;

        el.pickupTime.value = "1:00 PM - 2:00 PM";
        state.pickupTime = "1:00 PM - 2:00 PM";

        renderSizes();
        renderSelections();
        renderAddons();
        renderColors();
        updateCakePreview();
        renderSummary();
        bindEvents();
        initializeDatabase();
      }

      init();
    })();
