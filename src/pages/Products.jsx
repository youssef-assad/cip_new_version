

// ════════════════════════════════════════════════
// pages/Products.jsx
// ════════════════════════════════════════════════
import { useState, useEffect as useEff2 } from "react";
import { useSearchParams, useNavigate as useNav2 } from "react-router-dom";
import data2 from "../data/data.json";
import styles2 from "../styles/Products.module.css";

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const nav2 = useNav2();
  const [search, setSearch] = useState("");
  const [activeSort, setActiveSort] = useState("default");
  const activeCat = searchParams.get("cat") || "all";

  useEff2(() => {
    const els = document.querySelectorAll("[data-animate]");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [activeCat, search]);

  const setCategory = (id) => {
    setSearch("");
    if (id === "all") { setSearchParams({}); } else { setSearchParams({ cat: id }); }
  };

  let filtered = data2.products.filter((p) => {
    const matchCat = activeCat === "all" || p.category === activeCat;
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q));
    return matchCat && matchSearch;
  });

  if (activeSort === "az") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  if (activeSort === "za") filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  if (activeSort === "featured") filtered = [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  const activeCatData = data2.categories.find((c) => c.id === activeCat);

  return (
    <main style={{ paddingTop: 68 }}>
      {/* Page Hero */}
      <div className={styles2.pageHero} style={{ background: activeCatData?.bg || "linear-gradient(135deg,#1a3a6b,#0d2452)" }}>
        <div className={styles2.heroOverlay} />
        <div className={styles2.heroContent} data-animate>
          <span className={styles2.badge}>Catalogue</span>
          <h1>{activeCatData ? activeCatData.label : "Tous nos Produits"}</h1>
          <p>{activeCatData ? activeCatData.description : "Explorez l'ensemble de notre catalogue industriel."}</p>
        </div>
      </div>

      <div className={styles2.layout}>
        {/* ── Sidebar ── */}
        <aside className={styles2.sidebar}>
          <div className={styles2.sidebarBox}>
            <h3>Catégories</h3>
            <button className={`${styles2.catBtn} ${activeCat === "all" ? styles2.catActive : ""}`} onClick={() => setCategory("all")}>
              🗂️ Tous ({data2.products.length})
            </button>
            {data2.categories.map((c) => {
              const count = data2.products.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  className={`${styles2.catBtn} ${activeCat === c.id ? styles2.catActive : ""}`}
                  onClick={() => setCategory(c.id)}
                >
                  {c.icon} {c.label} ({count})
                </button>
              );
            })}
          </div>
          <div className={styles2.sidebarBox}>
            <h3>Contact Rapide</h3>
            <p>Besoin d'un devis pour un produit spécifique ?</p>
            <button className={styles2.sidebarCta} onClick={() => nav2("/contact")}>
              📋 Demander un Devis
            </button>
            <a href="tel:+212661946011" className={styles2.sidebarPhone}>📞 +212 661 946 011</a>
          </div>
        </aside>

        {/* ── Products ── */}
        <section className={styles2.content}>
          {/* Toolbar */}
          <div className={styles2.toolbar}>
            <div className={styles2.searchWrap}>
              <span className={styles2.searchIcon}>🔍</span>
              <input
                className={styles2.searchInput}
                placeholder="Rechercher un produit, tag..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && <button className={styles2.clearBtn} onClick={() => setSearch("")}>✕</button>}
            </div>
            <div className={styles2.sortWrap}>
              <select className={styles2.sortSelect} value={activeSort} onChange={(e) => setActiveSort(e.target.value)}>
                <option value="default">Trier par défaut</option>
                <option value="featured">Produits phares</option>
                <option value="az">A → Z</option>
                <option value="za">Z → A</option>
              </select>
            </div>
            <span className={styles2.count}>{filtered.length} produit(s)</span>
          </div>

          {filtered.length === 0 ? (
            <div className={styles2.noResults}>
              <span>🔎</span>
              <h3>Aucun résultat pour "{search}"</h3>
              <button onClick={() => setSearch("")}>Réinitialiser</button>
            </div>
          ) : (
            <div className={styles2.grid}>
              {filtered.map((p, i) => {
                const cat = data2.categories.find((c) => c.id === p.category);
                return (
                  <div key={p.id} className={styles2.card} data-animate style={{ animationDelay: `${i * 0.07}s` }}>
                    <div className={styles2.cardImg} style={{ background: cat?.bg }}>
                      <span>{p.emoji}</span>
                      {p.featured && <span className={styles2.featuredBadge}>⭐ Phare</span>}
                    </div>
                    <div className={styles2.cardBody}>
                      <span className={styles2.catPill} style={{ background: cat?.color }}>{cat?.label}</span>
                      <h3>{p.name}</h3>
                      <p className={styles2.cardDesc}>{p.description}</p>
                      <ul className={styles2.specs}>
                        {p.specs.map((s) => <li key={s}>{s}</li>)}
                      </ul>
                      <div className={styles2.tags}>{p.tags.map((t) => <span key={t}>#{t}</span>)}</div>
                      <div className={styles2.cardActions}>
                        <button
                          className={styles2.btnContact}
                          onClick={() => nav2("/contact", { state: { product: p.name } })}
                        >
                          📩 Contact
                        </button>
                        <button
                          className={styles2.btnDevis}
                          onClick={() => nav2("/contact", { state: { product: p.name, service: cat?.label } })}
                        >
                          📋 Devis
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
