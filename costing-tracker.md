# DAM'G Delights — Synced Pricing, Costing Formulas & Margin Tracker

- **Brand:** DAM'G Delights
- **Facebook Page:** https://www.facebook.com/profile.php?id=61555746901723
- **Canonical Source:** `C:\Users\donat\DMG\damg-delights\pricing.json`
- **Currency:** PHP (₱)
- **Payment Policy:** 50% Downpayment to reserve slot (`price * 0.5`), 50% Balance upon pickup (`price - downpayment`)

---

## 1. Official Menu & Payment Breakdown

### A. Bento Cakes, Combos & Cupcakes

| ID | Item | Dimensions / Details | Official Price | 50% Downpayment | 50% Balance | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `bento-solo-4x2` | Solo Bento Cake | 4x2 in | ₱200 | ₱100 | ₱100 | Base bento tier |
| `bento-special-4x2` | Special Bento Cake | 4x2 in (Transparent/Cake Box) | ₱250 | ₱125 | ₱125 | +₱50 packaging upgrade over Solo |
| `bento-combo-4x2` | Bento Cake Combo | 4x2 cake + 8 cupcakes | ₱400 | ₱200 | ₱200 | Equivalent to Solo Bento (₱200) + 8 pcs @ ₱25/pc (₱200) |
| `cupcakes-12pcs-3oz` | Cupcakes | 12 pcs / 1 doz., 3oz size | ₱300 | ₱150 | ₱150 | ₱25.00 per 3oz cupcake |

### B. Custom Round Cakes (Width x Height in inches)

Volume formula for round cakes: `V = π × (W / 2)² × H` (in cubic inches).  
Price density formula: `PHP_per_in3 = Price / V`.

| ID | Series | Item | Dimensions (W×H) | Volume (in³) | Official Price | ₱ / in³ | Height Step Δ | 50% DP | 50% Balance |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `round-4x3` | 4-inch | 4-inch Custom Round Cake (4x3) | 4x3 | 37.70 | ₱250 | ₱6.63 | — (base; +₱50 over 4x2) | ₱125 | ₱125 |
| `round-4x4` | 4-inch | 4-inch Custom Round Cake (4x4) | 4x4 | 50.27 | ₱300 | ₱5.97 | +₱50 | ₱150 | ₱150 |
| `round-4x5` | 4-inch | 4-inch Custom Round Cake (4x5) | 4x5 | 62.83 | ₱350 | ₱5.57 | +₱50 | ₱175 | ₱175 |
| `round-4x6` | 4-inch | 4-inch Custom Round Cake (4x6) | 4x6 | 75.40 | ₱400 | ₱5.31 | +₱50 | ₱200 | ₱200 |
| `round-6x3` | 6-inch | 6-inch Regular Cake (6x3) | 6x3 | 84.82 | ₱400 | ₱4.72 | — (Regular Cake) | ₱200 | ₱200 |
| `round-6x4` | 6-inch | 6-inch Custom Round Cake (6x4) | 6x4 | 113.10 | ₱600 | ₱5.31 | +₱200 | ₱300 | ₱300 |
| `round-6x5` | 6-inch | 6-inch Custom Round Cake (6x5) | 6x5 | 141.37 | ₱700 | ₱4.95 | +₱100 | ₱350 | ₱350 |
| `round-6x6` | 6-inch | 6-inch Custom Round Cake (6x6) | 6x6 | 169.65 | ₱800 | ₱4.72 | +₱100 | ₱400 | ₱400 |
| `round-8x3` | 8-inch | 8-inch Jumbo Flat Cake (8x3) | 8x3 | 150.80 | ₱700 | ₱4.64 | — (Jumbo Flat Cake) | ₱350 | ₱350 |
| `round-8x4` | 8-inch | 8-inch Custom Round Cake (8x4) | 8x4 | 201.06 | ₱1,000 | ₱4.97 | +₱300 | ₱500 | ₱500 |
| `round-8x5` | 8-inch | 8-inch Custom Round Cake (8x5) | 8x5 | 251.33 | ₱1,200 | ₱4.77 | +₱200 | ₱600 | ₱600 |
| `round-8x6` | 8-inch | 8-inch Custom Round Cake (8x6) | 8x6 | 301.59 | ₱1,500 | ₱4.97 | +₱300 | ₱750 | ₱750 |

---

## 2. Costing Formulas & Order Tracker Math

```text
Base_Price        = Menu_Price(item_id)
Addons_Total      = Sum(selected_addon_prices)          # if applicable on custom orders
Order_Total       = Base_Price + Addons_Total
Downpayment_50    = round(Order_Total * 0.50, 2)
Balance_50        = Order_Total - Downpayment_50
Gross_Margin_PHP  = Order_Total - (Ingredients_Cost + Packaging_Cost + Direct_Labor + Overhead_Alloc)
Gross_Margin_Pct  = (Gross_Margin_PHP / Order_Total) * 100
```

> **Note:** Every base price in `pricing.json` is an even integer in PHP, so `Order_Total * 0.50` produces an exact whole-peso downpayment with zero centavos whenever add-ons are even integers (or zero).

---

## 3. Costing & Margin Observations

1. **Tight entry-tier margins on 6x3 & 8x3 anchor cakes:**
   - `6x3` Regular Cake (₱400, 84.82 in³ → **₱4.72/in³**) is priced identically to `4x6` (₱400, 75.40 in³ → **₱5.31/in³**), and `8x3` Jumbo Flat Cake (₱700, 150.80 in³ → **₱4.64/in³**) is priced identically to `6x5` (₱700, 141.37 in³ → **₱4.95/in³**).
   - `6x3` and `8x3` have the lowest price per cubic inch on the entire menu; keep buttercream thickness, cake board/box sizing, and included decor modest on those two flat tiers to protect gross margin.
2. **Height step-ups & structural labor (> 4 inches):**
   - `4-inch` scales evenly at **+₱50/inch** (`4x3` → `4x6`), matching `4x2` Solo Bento at ₱200.
   - `6-inch` jumps **+₱200** from `6x3` to `6x4`, then **+₱100/inch** (`6x5`, `6x6`).
   - `8-inch` jumps **+₱300** (`8x3` → `8x4`), **+₱200** (`8x4` → `8x5`), and **+₱300** (`8x5` → `8x6`).
   - Per `cake-design.md`, cakes taller than 4 inches (`4x5`, `4x6`, `6x5`, `6x6`, `8x5`, `8x6`) require dowel support and extra crumb-coat/chill time—the larger step-ups in `8x5`/`8x6` help absorb dowel, tall box, and labor costs.
3. **Packaging cost sensitivity on Bento vs. Special Bento:**
   - The **₱50** difference between Solo Bento (₱200) and Special Bento (₱250) covers the transparent/cake box upgrade. Watch transparent box procurement cost so box + ribbon stays well under ₱50.
4. **Combo vs. à la carte cupcake pricing:**
   - 12 cupcakes = ₱300 (**₱25/cupcake**). A Bento Cake Combo (`4x2` + 8 cupcakes = ₱400) equals `Solo Bento (₱200) + 8 × ₱25 (₱200)`, leaving no explicit discount over à la carte unless packaged in a Special Bento-style combo box (which saves the customer ₱50).
