
import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import data from "../data/data.json";
import styles from "../styles/Home.module.css";

export function Home() {
  const heroRef = useRef(null);
  const navigate = useNavigate();

  // Parallax on hero
  useEffect(() => {
    const hero = heroRef.current;
    const onScroll = () => {
      if (!hero) return;
      hero.style.backgroundPositionY = `${window.scrollY * 0.4}px`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const els = document.querySelectorAll("[data-animate]");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const featured = data.products.filter((p) => p.featured).slice(0, 6);

  return (
    <main>
      {/* ── HERO ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.badge}>🇲🇦 Had Soualem, Maroc</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.blue}>Chaudro</span>{" "}
            <span className={styles.red}>Industrie</span> Plast
          </h1>
          <p className={styles.heroSub}>{data.company.tagline}</p>
          <p className={styles.heroDesc}>{data.company.description}</p>
          <div className={styles.heroBtns}>
            <button className={styles.btnPrimary} onClick={() => navigate("/products")}>
              🔍 Voir nos Produits
            </button>
            <button className={styles.btnOutline} onClick={() => navigate("/contact")}>
              📋 Demander un Devis
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className={styles.statsBar}>
          {data.company.stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Animated shapes */}
        <div className={styles.shape1} />
        <div className={styles.shape2} />
        <div className={styles.shape3} />
      </section>

      {/* ── SERVICES STRIP ── */}
      <section className={styles.services}>
        <div className={styles.inner}>
          {data.services.map((s, i) => (
            <div key={s.title} className={styles.serviceCard} data-animate style={{ animationDelay: `${i * 0.1}s` }}>
              <span className={styles.serviceIcon}>{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className={styles.categories}>
        <div className={styles.inner}>
          <div className={styles.sectionHead} data-animate>
            <span className={styles.sectionLabel}>Nos Activités</span>
            <h2>Domaines d'expertise</h2>
            <p>CIP intervient dans 4 grandes familles de produits et services industriels.</p>
          </div>
          <div className={styles.catGrid}>
            {data.categories.map((c, i) => (
              <Link
                key={c.id}
                to={`/products?cat=${c.id}`}
                className={styles.catCard}
                data-animate
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className={styles.catBg} style={{ background: c.bg }} />
                <span className={styles.catIcon}>{c.icon}</span>
                <h3>{c.label}</h3>
                <p>{c.description.substring(0, 90)}…</p>
                <span className={styles.catArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className={styles.featuredSection}>
        <div className={styles.inner}>
          <div className={styles.sectionHead} data-animate>
            <span className={styles.sectionLabel}>Produits Phares</span>
            <h2>Nos meilleures réalisations</h2>
          </div>
          <div className={styles.productsGrid}>
            {featured.map((p, i) => {
              const cat = data.categories.find((c) => c.id === p.category);
              return (
                <div key={p.id} className={styles.productCard} data-animate style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className={styles.productImg} style={{ background: cat?.bg }}>
                    <span>{p.emoji}</span>
                    <span className={styles.catBadge} style={{ background: cat?.color }}>{cat?.label}</span>
                  </div>
                  <div className={styles.productBody}>
                    <h3>{p.name}</h3>
                    <p>{p.shortDesc}</p>
                    <div className={styles.tags}>{p.tags.map((t) => <span key={t}>#{t}</span>)}</div>
                    <div className={styles.productActions}>
                      <button onClick={() => navigate("/contact", { state: { product: p.name } })} className={styles.btnDevis}>
                        Devis Rapide
                      </button>
                      <Link to={`/products?cat=${p.category}`} className={styles.btnMore}>
                        Voir plus →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.centerBtn}>
            <Link to="/products" className={styles.btnPrimary}>Voir tout le catalogue →</Link>
          </div>
        </div>
      </section>

      {/* ── WHY US (parallax band) ── */}
      <section className={styles.whyBand}>
        <div className={styles.whyOverlay} />
        <div className={styles.inner} style={{ position: "relative", zIndex: 2 }}>
          <div className={styles.sectionHead} data-animate style={{ color: "#fff" }}>
            <span className={styles.sectionLabel} style={{ color: "#f4a261" }}>Pourquoi Nous Choisir</span>
            <h2 style={{ color: "#fff" }}>Notre Philosophie d'Entreprise</h2>
          </div>
          <div className={styles.philosophyGrid}>
            {data.company.philosophy.map((p, i) => (
              <div key={i} className={styles.philoCard} data-animate style={{ animationDelay: `${i * 0.1}s` }}>
                <span className={styles.philoNum}>{`0${i + 1}`}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className={styles.ctaBanner}>
        <div className={styles.inner}>
          <div className={styles.ctaContent} data-animate>
            <h2>Prêt à démarrer votre projet ?</h2>
            <p>Contactez notre équipe pour un devis personnalisé sous 24h.</p>
            <button className={styles.btnPrimary} onClick={() => navigate("/contact")}>
              Contactez-nous maintenant
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

