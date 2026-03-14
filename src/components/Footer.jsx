
import { Link } from "react-router-dom";
import CipLogo from "./CipLogo";
import data from "../data/data.json";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <CipLogo size={50} />
            <p className={styles.brandDesc}>{data.company.description}</p>
            <div className={styles.contacts}>
              <a href={`tel:${data.company.phone.replace(/\s/g,"")}`}>📞 {data.company.phone}</a>
              <a href={`mailto:${data.company.email}`}>✉️ {data.company.email}</a>
              <span>📍 {data.company.address}</span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4>Navigation</h4>
            <ul>
              {["/", "/about", "/products", "/sectors", "/contact"].map((to, i) => {
                const labels = ["Accueil", "À Propos", "Produits", "Secteurs", "Contact"];
                return <li key={to}><Link to={to}>{labels[i]}</Link></li>;
              })}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4>Nos Activités</h4>
            <ul>
              {data.categories.map((c) => (
                <li key={c.id}><Link to={`/products?cat=${c.id}`}>{c.icon} {c.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h4>Secteurs</h4>
            <ul>
              {data.sectors.map((s) => (
                <li key={s.label}><Link to="/sectors">{s.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2024 Chaudro Industrie Plast (CIP) — Had Soualem, Maroc. Tous droits réservés.</span>
          <div className={styles.social}>
            <a href={data.company.social.facebook} aria-label="Facebook">f</a>
            <a href={data.company.social.linkedin} aria-label="LinkedIn">in</a>
            <a href={data.company.social.whatsapp} aria-label="WhatsApp">💬</a>
            <a href={`mailto:${data.company.email}`} aria-label="Email">@</a>
          </div>
        </div>
      </div>
    </footer>
  );
}