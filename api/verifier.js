// GET /api/verifier?id=123 : demande à FedaPay le vrai statut (celui de l'URL de retour est falsifiable).
// Ne renvoie aucune donnée personnelle, car l'identifiant est facile à deviner.
const { fedapay, FORMATION, MONTANT } = require("../lib/fedapay");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const id = String(req.query.id || "");
  if (!/^\d{1,15}$/.test(id)) return res.status(400).json({ erreur: "Identifiant invalide" });
  try {
    const t = await fedapay(`/transactions/${id}`);
    const meta = t.custom_metadata || {};
    if (meta.formation !== FORMATION || Number(t.amount) !== MONTANT)
      return res.status(404).json({ erreur: "Paiement introuvable" });
    res.status(200).json({
      paye: t.status === "approved" || t.status === "transferred",
      statut: t.status,
      reference: t.reference,
    });
  } catch (e) {
    console.error(e);
    if (e.status === 404) return res.status(404).json({ erreur: "Paiement introuvable" });
    res.status(502).json({ erreur: "Vérification impossible" });
  }
};
