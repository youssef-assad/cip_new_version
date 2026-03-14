
// ════════════════════════════════════════════════
// pages/Sectors.jsx
// ════════════════════════════════════════════════
import { useEffect as useEff4 } from "react";
import { Link as Link4 } from "react-router-dom";
import data4 from "../data/data.json";
import styles4 from "../styles/Sectors.module.css";

export function Sectors() {
  useEff4(() => {
    const els = document.querySelectorAll("[data-animate]");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main style={{ paddingTop: 68 }}>
      <div className={styles4.pageHero}>
        <div className={styles4.heroOverlay} />
        <div className={styles4.heroContent} data-animate>
          <span className={styles4.badge}>Secteurs</span>
          <h1>Nos Secteurs d'Activité</h1>
          <p>CIP accompagne des clients dans 6 secteurs industriels majeurs.</p>
        </div>
      </div>

      <section className={styles4.section}>
        <div className={styles4.inner}>
          <div className={styles4.grid}>
            {data4.sectors.map((s, i) => (
              <div key={s.label} className={styles4.card} data-animate style={{ animationDelay: `${i * 0.1}s` }}>
                <span className={styles4.icon}>{s.icon}</span>
                <h3>{s.label}</h3>
                <p>{s.desc}</p>
                <Link4 to="/products" className={styles4.link}>Voir les produits →</Link4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles4.catsSection}>
        <div className={styles4.inner}>
          <div className={styles4.sectionHead} data-animate>
            <span className={styles4.label}>Nos Gammes</span>
            <h2>Explorer par catégorie de produit</h2>
          </div>
          <div className={styles4.catsGrid}>
            {data4.categories.map((c, i) => (
              <Link4 key={c.id} to={`/products?cat=${c.id}`} className={styles4.catCard} data-animate style={{ animationDelay: `${i * 0.12}s` }}>
                <div className={styles4.catBg} style={{ background: c.bg }} />
                <span className={styles4.catIcon}>{c.icon}</span>
                <h3>{c.label}</h3>
                <p>{c.description}</p>
                <span className={styles4.catArrow}>Voir les produits →</span>
              </Link4>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}