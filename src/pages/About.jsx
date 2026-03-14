

// ════════════════════════════════════════════════
// pages/About.jsx
// ════════════════════════════════════════════════
import { useEffect as useEff3 } from "react";
import data3 from "../data/data.json";
import styles3 from "../styles/About.module.css";

export function About() {
  useEff3(() => {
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
      {/* Hero */}
      <div className={styles3.pageHero}>
        <div className={styles3.heroOverlay} />
        <div className={styles3.heroContent} data-animate>
          <span className={styles3.badge}>À Propos</span>
          <h1>Chaudro Industrie Plast</h1>
          <p>Votre partenaire industriel de confiance à Had Soualem, Maroc.</p>
        </div>
      </div>

      {/* About section */}
      <section className={styles3.section}>
        <div className={styles3.inner}>
          <div className={styles3.grid}>
            <div className={styles3.visual} data-animate>
              <div className={styles3.visualCard}>
                <span style={{ fontSize: 80 }}>🏭</span>
                <div className={styles3.visualBadge}>
                  <span>10+</span> Ans d'expérience
                </div>
              </div>
            </div>
            <div data-animate>
              <span className={styles3.label}>Qui sommes-nous</span>
              <h2>Expert en industrie inox & plasturgie</h2>
              <p>{data3.company.description}</p>
              <p style={{ marginTop: 12, color: "#6b7280", lineHeight: 1.7 }}>
                Dans le domaine de la plasturgie, nous assurons l'installation et le renouvellement des machines d'injection ainsi que la fabrication de mélangeurs verticaux et horizontaux. Basés à Had Soualem, nous livrons clé en main partout au Maroc.
              </p>
              <div className={styles3.statsRow}>
                {data3.company.stats.map((s) => (
                  <div key={s.label} className={styles3.statBox}>
                    <span className={styles3.statNum}>{s.value}</span>
                    <span className={styles3.statLabel}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy parallax band */}
      <section className={styles3.philoBand}>
        <div className={styles3.philoOverlay} />
        <div className={styles3.inner} style={{ position: "relative", zIndex: 2 }}>
          <div className={styles3.sectionHead} data-animate>
            <span className={styles3.labelGold}>Notre Philosophie</span>
            <h2 style={{ color: "#fff" }}>Les 4 piliers de CIP</h2>
          </div>
          <div className={styles3.philoGrid}>
            {data3.company.philosophy.map((p, i) => (
              <div key={i} className={styles3.philoCard} data-animate style={{ animationDelay: `${i * 0.12}s` }}>
                <span className={styles3.philoNum}>{`0${i + 1}`}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={styles3.section} style={{ background: "#f8f9fc" }}>
        <div className={styles3.inner}>
          <div className={styles3.sectionHead} data-animate>
            <span className={styles3.label}>Nos Services</span>
            <h2>De la conception à la livraison</h2>
          </div>
          <div className={styles3.servicesGrid}>
            {data3.services.map((s, i) => (
              <div key={s.title} className={styles3.serviceCard} data-animate style={{ animationDelay: `${i * 0.1}s` }}>
                <span className={styles3.serviceIcon}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
