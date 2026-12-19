/* Clothline – shared script */

const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");
if (menuBtn && navList) menuBtn.addEventListener("click", () => navList.classList.toggle("open"));

const yr = document.getElementById("year");
if (yr) yr.textContent = new Date().getFullYear();

/* ---------- Brand data ----------
   tier is a rough guide (Budget / Mid-range / Premium / Luxury).
   Edit or add brands here. */
const BRANDS = [
  // Pakistan
  { name: "Khaadi", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Popular for printed lawn, unstitched fabric and ready-to-wear for women, men and kids." },
  { name: "Sapphire", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Known for seasonal unstitched collections and ready-to-wear." },
  { name: "Gul Ahmed", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Long-running textile brand famous for lawn and festive collections." },
  { name: "Alkaram Studio", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Seasonal unstitched collections and ready-to-wear." },
  { name: "Nishat Linen", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Unstitched fabric, pret and home textiles." },
  { name: "Bonanza Satrangi", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Everyday and festive wear for the whole family." },
  { name: "Generation", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Women's ready-to-wear with modern eastern styles." },
  { name: "Cross Stitch", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Women's pret and unstitched collections." },
  { name: "Ethnic", origin: "Pakistan", cat: "Eastern Wear", tier: "Mid-range", desc: "Contemporary eastern wear and casual pret." },
  { name: "Sana Safinaz", origin: "Pakistan", cat: "Designer", tier: "Premium", desc: "Well-known designer label for luxury pret and formal wear." },
  { name: "Maria B.", origin: "Pakistan", cat: "Designer", tier: "Premium", desc: "Designer label known for formal, bridal and pret collections." },
  { name: "J. (Junaid Jamshed)", origin: "Pakistan", cat: "Menswear", tier: "Mid-range", desc: "Known for men's kurtas and shalwar kameez, plus women's wear." },
  { name: "Outfitters", origin: "Pakistan", cat: "Western Wear", tier: "Budget", desc: "Trendy western casualwear such as tees, jeans and jackets." },
  { name: "Breakout", origin: "Pakistan", cat: "Western Wear", tier: "Budget", desc: "Affordable western fashion for men and women." },
  { name: "Engine", origin: "Pakistan", cat: "Western Wear", tier: "Budget", desc: "Casual everyday clothing including denim and tees." },

  // International
  { name: "Zara", origin: "Spain", cat: "Fast Fashion", tier: "Mid-range", desc: "Fast-moving trend-led collections for women, men and kids." },
  { name: "H&M", origin: "Sweden", cat: "Fast Fashion", tier: "Budget", desc: "Affordable everyday fashion and basics." },
  { name: "Mango", origin: "Spain", cat: "Fast Fashion", tier: "Mid-range", desc: "Contemporary fashion, strong in women's wear." },
  { name: "Shein", origin: "China", cat: "Fast Fashion", tier: "Budget", desc: "Online-only ultra fast fashion at very low prices." },
  { name: "Uniqlo", origin: "Japan", cat: "Basics", tier: "Budget", desc: "Simple, functional basics and innerwear known for fabric technology." },
  { name: "Gap", origin: "USA", cat: "Basics", tier: "Mid-range", desc: "Classic American casualwear and basics." },
  { name: "Levi's", origin: "USA", cat: "Denim", tier: "Mid-range", desc: "Original blue jeans brand with iconic 501 style." },
  { name: "Nike", origin: "USA", cat: "Sportswear", tier: "Mid-range", desc: "Global sportswear and sneaker leader." },
  { name: "Adidas", origin: "Germany", cat: "Sportswear", tier: "Mid-range", desc: "Sportswear, sneakers and lifestyle apparel." },
  { name: "Puma", origin: "Germany", cat: "Sportswear", tier: "Mid-range", desc: "Sports and lifestyle clothing and footwear." },
  { name: "Under Armour", origin: "USA", cat: "Sportswear", tier: "Mid-range", desc: "Performance training wear." },
  { name: "Tommy Hilfiger", origin: "USA", cat: "Designer", tier: "Premium", desc: "Preppy American classics in red, white and blue." },
  { name: "Ralph Lauren", origin: "USA", cat: "Designer", tier: "Premium", desc: "Polo shirts and refined classic American style." },
  { name: "Burberry", origin: "UK", cat: "Luxury", tier: "Luxury", desc: "British luxury house famous for trench coats and check pattern." },
  { name: "Gucci", origin: "Italy", cat: "Luxury", tier: "Luxury", desc: "Italian luxury fashion house." },
  { name: "Louis Vuitton", origin: "France", cat: "Luxury", tier: "Luxury", desc: "French luxury house known for leather goods and fashion." }
];

const CAT_EMOJI = { "Eastern Wear": "👘", "Western Wear": "👕", "Designer": "✨", "Menswear": "🧥", "Fast Fashion": "🛍️", "Basics": "🧦", "Denim": "👖", "Sportswear": "👟", "Luxury": "💎" };

const getSaved = () => { try { return JSON.parse(localStorage.getItem("clothline_saved")) || []; } catch (e) { return []; } };
const setSaved = (l) => { try { localStorage.setItem("clothline_saved", JSON.stringify(l)); } catch (e) {} };
const q = (s) => encodeURIComponent(s);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* ---------- Brands page ---------- */
const grid = document.getElementById("brandGrid");
if (grid) {
  const search = document.getElementById("search");
  const catSel = document.getElementById("category");
  const originSel = document.getElementById("origin");
  const tierSel = document.getElementById("tier");
  const savedOnly = document.getElementById("savedOnly");
  const info = document.getElementById("resultInfo");
  const empty = document.getElementById("empty");

  [...new Set(BRANDS.map((b) => b.cat))].sort().forEach((c) => catSel.add(new Option(c, c)));

  const params = new URLSearchParams(location.search);
  if (params.get("cat")) catSel.value = params.get("cat");
  if (params.get("origin")) originSel.value = params.get("origin");

  function render() {
    const term = search.value.trim().toLowerCase();
    const saved = getSaved();
    const list = BRANDS.filter((b) => {
      const text = (b.name + " " + b.cat + " " + b.origin + " " + b.desc).toLowerCase();
      const isPK = b.origin === "Pakistan";
      const originOk = !originSel.value || (originSel.value === "Pakistan" ? isPK : !isPK);
      return (!term || text.includes(term)) &&
             (!catSel.value || b.cat === catSel.value) &&
             originOk &&
             (!tierSel.value || b.tier === tierSel.value) &&
             (!savedOnly.checked || saved.includes(b.name));
    });

    grid.innerHTML = list.map((b) => {
      const isSaved = saved.includes(b.name);
      const query = q(b.name + " official website");
      return `
      <article class="card brand-card">
        <div class="brand-top">
          <div class="avatar">${esc(b.name.charAt(0))}</div>
          <div><h3>${esc(b.name)}</h3><small>${b.origin}</small></div>
        </div>
        <div class="tags"><span class="tag">${b.cat}</span><span class="tag tier">${b.tier}</span></div>
        <p class="desc">${b.desc}</p>
        <div class="actions">
          <a class="btn-sm" target="_blank" rel="noopener" href="https://www.google.com/search?q=${query}">Visit site</a>
          <a class="btn-sm" target="_blank" rel="noopener" href="https://www.google.com/search?q=${q(b.name)}&tbm=isch">Photos</a>
          <button class="btn-sm ${isSaved ? "saved" : ""}" data-name="${esc(b.name)}">${isSaved ? "♥ Saved" : "♡ Save"}</button>
        </div>
      </article>`;
    }).join("");

    info.textContent = `Showing ${list.length} of ${BRANDS.length} brands`;
    empty.style.display = list.length ? "none" : "block";
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-name]");
    if (!btn) return;
    const name = btn.dataset.name;
    let saved = getSaved();
    saved = saved.includes(name) ? saved.filter((n) => n !== name) : [...saved, name];
    setSaved(saved);
    render();
  });

  [search, catSel, originSel, tierSel, savedOnly].forEach((el) => el.addEventListener("input", render));
  render();
}

/* ---------- Home ---------- */
const catGrid = document.getElementById("catGrid");
if (catGrid) {
  const cats = [...new Set(BRANDS.map((b) => b.cat))];
  catGrid.innerHTML = cats.map((c) => {
    const n = BRANDS.filter((b) => b.cat === c).length;
    return `<a class="card cat-card" href="brands.html?cat=${q(c)}"><div class="emoji">${CAT_EMOJI[c] || "👗"}</div><h3>${c}</h3><p>${n} brand${n > 1 ? "s" : ""}</p></a>`;
  }).join("");
}
const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
set("brandCount", BRANDS.length);
set("catCount", new Set(BRANDS.map((b) => b.cat)).size);
set("pkCount", BRANDS.filter((b) => b.origin === "Pakistan").length);
set("worldCount", BRANDS.filter((b) => b.origin !== "Pakistan").length);

/* ---------- About: contact form ---------- */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const subject = q("Clothline: brand suggestion from " + form.name.value.trim());
    const body = q(form.message.value.trim() + "\n\n— " + form.name.value.trim() + " (" + form.email.value.trim() + ")");
    // Replace with your own email address:
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
    document.getElementById("formMsg").style.display = "block";
    form.reset();
  });
}
