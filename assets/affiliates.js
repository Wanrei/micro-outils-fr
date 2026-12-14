// Configuration centralisee des liens de monetisation (0 EUR de cout fixe).
// Remplacez simplement les URLs par vos liens Affilae / PartnerStack / parrainage / Gumroad.
window.AFFILIATES = {
  shine: {
    name: "Shine",
    badge: "Compte pro + facturation",
    pitch: "Compte pro dédié micro-entrepreneur avec outil de facturation et préparation e-invoicing 2026-2027.",
    cta: "Découvrir Shine",
    url: "https://www.shine.fr/?utm_source=micro-outils-fr&utm_medium=referral"
  },
  indy: {
    name: "Indy",
    badge: "Compta & déclarations URSSAF",
    pitch: "Automatisation comptable, compte pro gratuit et préparation aux déclarations pour indépendants.",
    cta: "Découvrir Indy",
    url: "https://www.indy.fr/?utm_source=micro-outils-fr&utm_medium=referral"
  },
  abby: {
    name: "Abby",
    badge: "Spécial micro-entrepreneur",
    pitch: "Facturation conforme, suivi URSSAF et livre des recettes pensé pour les auto-entrepreneurs.",
    cta: "Tester Abby gratuitement",
    url: "https://www.abby.fr/?utm_source=micro-outils-fr&utm_medium=referral"
  },
  qonto: {
    name: "Qonto",
    badge: "Compte pro B2B",
    pitch: "Compte professionnel rapide avec gestion de factures fournisseurs compatible réforme 2026-2027.",
    cta: "Voir l'offre Qonto",
    url: "https://qonto.com/fr?utm_source=micro-outils-fr&utm_medium=referral"
  },
  pack_pilotage: {
    name: "Pack Pilotage Micro-Entrepreneur 2026",
    price: "15 €",
    cta: "Voir le Pack Pilotage (15 €) →",
    // Remplacer par l'URL publique Gumroad / Lemon Squeezy des que publiee
    url: "https://arar9191.gumroad.com/l/lrnxwe"
  },
  bundle_complet: {
    name: "Bundle Complet 2026 (Pack Pilotage + Kit Emails & CGV)",
    price: "19 €",
    cta: "Prendre le Bundle Complet — 19 € (économisez 5 €) →",
    url: "https://arar9191.gumroad.com/l/wzglzm"
  }
};

window.renderPartnerCards = function (containerId, basePath) {
  const el = document.getElementById(containerId);
  if (!el || !window.AFFILIATES) return;
  const partners = ["indy", "abby", "shine", "qonto"];
  const cards = partners.map((key) => {
    const p = window.AFFILIATES[key];
    return `
      <article class="partner-card">
        <span class="badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p>${p.pitch}</p>
        <a class="btn btn-secondary" href="${p.url}" target="_blank" rel="noopener noreferrer sponsored">${p.cta} →</a>
      </article>`;
  }).join("");
  const pack = window.AFFILIATES.pack_pilotage;
  const packHref = pack.url.startsWith("./") && basePath ? basePath + pack.url.slice(2) : pack.url;
  el.innerHTML = `
    <div class="partner-grid">${cards}</div>
    <div class="upsell-banner">
      <div>
        <span class="badge badge-accent">Excel &amp; Google Sheets · Paiement unique ${pack.price}</span>
        <h3>Ou pilotez tout vous-même : ${pack.name}</h3>
        <p>Une ligne par encaissement : cotisations URSSAF 2026, revenu net et alertes à 80 % des seuils TVA/CA calculés automatiquement. Sans abonnement.</p>
      </div>
      <a class="btn btn-primary" href="${packHref}">${pack.cta}</a>
    </div>
    <p class="disclosure">Transparence : certains liens partenaires ci-dessus peuvent générer une commission sans aucun surcoût pour vous. Aucun outil payant n'est requis pour utiliser le générateur ou le simulateur.</p>
  `;
};

// Boutons d'achat de la landing Pack : pointent vers Gumroad/Lemon Squeezy des que l'URL est renseignee.
window.wirePackLinks = function () {
  const pack = window.AFFILIATES && window.AFFILIATES.pack_pilotage;
  if (!pack) return;
  const live = /^https?:/.test(pack.url);
  document.querySelectorAll(".js-checkout").forEach((b) => {
    if (live) {
      b.href = pack.url;
      b.rel = "noopener noreferrer";
    }
  });
  const bundle = window.AFFILIATES && window.AFFILIATES.bundle_complet;
  if (bundle && /^https?:/.test(bundle.url)) {
    document.querySelectorAll(".js-bundle-checkout").forEach((b) => {
      b.href = bundle.url;
      b.rel = "noopener noreferrer";
    });
  }
  const note = document.getElementById("checkoutNote");
  if (note && !live) note.textContent = "Lancement imminent : le lien de paiement sécurisé Gumroad sera activé ici sous peu.";
};
