

// ════════════════════════════════════════════════
// pages/Contact.jsx
// ════════════════════════════════════════════════
import { useState as useState5, useEffect as useEff5 } from "react";
import { useLocation } from "react-router-dom";
import data5 from "../data/data.json";
import styles5 from "../styles/Contact.module.css";

export function Contact() {
  const location = useLocation();
  const prefill = location.state || {};

  const [form, setForm] = useState5({
    name: "", email: "", phone: "",
    subject: prefill.product ? `Demande de devis – ${prefill.product}` : "",
    service: prefill.service || "",
    message: "", sent: false, loading: false,
  });

  useEff5(() => {
    const els = document.querySelectorAll("[data-animate]");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.email || !form.message) {
      alert("Veuillez remplir les champs obligatoires (*).");
      return;
    }
    setForm((f) => ({ ...f, loading: true }));
    setTimeout(() => {
      setForm({ name: "", email: "", phone: "", subject: "", service: "", message: "", sent: true, loading: false });
      setTimeout(() => setForm((f) => ({ ...f, sent: false })), 5000);
    }, 1200);
  };

  return (
    <main style={{ paddingTop: 68 }}>
      <div className={styles5.pageHero}>
        <div className={styles5.heroOverlay} />
        <div className={styles5.heroContent} data-animate>
          <span className={styles5.badge}>Contact</span>
          <h1>Parlons de votre Projet</h1>
          <p>Devis gratuit • Réponse sous 24h • Had Soualem, Maroc</p>
        </div>
      </div>

      <section className={styles5.section}>
        <div className={styles5.inner}>
          <div className={styles5.grid}>
            {/* Info side */}
            <div className={styles5.infoCol} data-animate>
              <h2>Nos Coordonnées</h2>
              <p>{data5.company.description}</p>

              {[
                { icon: "📍", title: "Adresse", val: data5.company.address, href: null },
                { icon: "📞", title: "Téléphone", val: data5.company.phone, href: `tel:${data5.company.phone.replace(/\s/g,"")}` },
                { icon: "💬", title: "WhatsApp", val: data5.company.whatsapp, href: `https://wa.me/${data5.company.whatsapp.replace(/\D/g,"")}` },
                { icon: "✉️", title: "Email", val: data5.company.email, href: `mailto:${data5.company.email}` },
                { icon: "🕐", title: "Horaires", val: data5.company.hours, href: null },
              ].map(({ icon, title, val, href }) => (
                <div key={title} className={styles5.infoCard}>
                  <span className={styles5.infoIcon}>{icon}</span>
                  <div>
                    <strong>{title}</strong>
                    {href ? <a href={href}>{val}</a> : <p>{val}</p>}
                  </div>
                </div>
              ))}

              <div className={styles5.socialRow}>
                <a href={data5.company.social.facebook} className={styles5.socialBtn}>f</a>
                <a href={data5.company.social.linkedin} className={styles5.socialBtn}>in</a>
                <a href={data5.company.social.whatsapp} className={styles5.socialBtn}>💬</a>
              </div>
            </div>

            {/* Form side */}
            <div className={styles5.formCard} data-animate>
              <h2>Demande de Devis</h2>
              {form.sent && (
                <div className={styles5.successMsg}>
                  ✅ Message envoyé ! Nous vous répondrons dans les 24h. Merci !
                </div>
              )}
              <div className={styles5.formGrid}>
                <div className={styles5.group}>
                  <label>* Nom complet</label>
                  <input name="name" value={form.name} onChange={handle} placeholder="Mohamed El Hassan" />
                </div>
                <div className={styles5.group}>
                  <label>* Email</label>
                  <input name="email" type="email" value={form.email} onChange={handle} placeholder="contact@entreprise.ma" />
                </div>
                <div className={styles5.group}>
                  <label>Téléphone</label>
                  <input name="phone" value={form.phone} onChange={handle} placeholder="+212 6XX XXX XXX" />
                </div>
                <div className={styles5.group}>
                  <label>Sujet</label>
                  <input name="subject" value={form.subject} onChange={handle} placeholder="Demande de devis..." />
                </div>
                <div className={`${styles5.group} ${styles5.full}`}>
                  <label>Service souhaité</label>
                  <select name="service" value={form.service} onChange={handle}>
                    <option value="">-- Choisir un service --</option>
                    {data5.categories.map((c) => <option key={c.id} value={c.label}>{c.label}</option>)}
                    <option value="Maintenance">Maintenance Industrielle</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div className={`${styles5.group} ${styles5.full}`}>
                  <label>* Message</label>
                  <textarea name="message" value={form.message} onChange={handle} rows={5} placeholder="Décrivez votre projet, besoins et quantités..." />
                </div>
              </div>
              <button className={styles5.submitBtn} onClick={submit} disabled={form.loading}>
                {form.loading ? "⏳ Envoi en cours..." : "🚀 Envoyer le Message"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}