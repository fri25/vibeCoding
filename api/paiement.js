// POST /api/paiement : crée la transaction et renvoie l'adresse de la page de paiement FedaPay.
const { fedapay, FORMATION, MONTANT } = require("../lib/fedapay");

const propre = (v, max = 100) => (typeof v === "string" ? v.trim().slice(0, max) : "");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ erreur: "Méthode non autorisée" });
  try {
    const b = req.body || {};
    const nom = propre(b.nom), prenom = propre(b.prenom), tel = propre(b.tel, 30), email = propre(b.email);
    if (nom.length < 2 || prenom.length < 2 || tel.replace(/\D/g, "").length < 8)
      return res.status(400).json({ erreur: "Nom, prénom ou numéro manquant" });

    const site = process.env.SITE_URL || `https://${req.headers.host}`;
    const customer = { firstname: prenom, lastname: nom };
    if (email) customer.email = email;

    const transaction = await fedapay("/transactions", {
      method: "POST",
      body: {
        description: `Formation NoCode 22-24 février 2027 - ${prenom} ${nom}`,
        amount: MONTANT,
        currency: { iso: "XOF" },
        callback_url: `${site.replace(/\/$/, "")}/merci.html`,
        customer,
        custom_metadata: {
          formation: FORMATION, nom, prenom, whatsapp: tel,
          ville: propre(b.ville), profil: propre(b.profil),
          ordinateur: propre(b.ordi, 10), niveau: propre(b.niveau, 30), projet: propre(b.projet, 300),
        },
      },
    });
    const { url } = await fedapay(`/transactions/${transaction.id}/token`, { method: "POST" });
    if (!url) throw new Error("FedaPay n'a pas renvoyé d'adresse de paiement");
    res.status(200).json({ url });
  } catch (e) {
    console.error(e);
    res.status(502).json({ erreur: "Le paiement en ligne est indisponible" });
  }
};
