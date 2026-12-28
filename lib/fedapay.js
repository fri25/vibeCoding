// Appels à l'API FedaPay. Exécuté côté serveur uniquement : la clé secrète ne quitte jamais Vercel.
const FORMATION = "nocode-fevrier-2027";
const MONTANT = 15000; // F CFA

async function fedapay(chemin, options = {}) {
  const cle = process.env.FEDAPAY_SECRET_KEY;
  if (!cle) throw new Error("FEDAPAY_SECRET_KEY n'est pas configurée");
  // sk_live_… = vrais paiements, sinon bac à sable.
  const base = cle.startsWith("sk_live") ? "https://api.fedapay.com/v1" : "https://sandbox-api.fedapay.com/v1";
  const r = await fetch(base + chemin, {
    method: options.method || "GET",
    headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const texte = await r.text();
  if (!r.ok) {
    const err = new Error(`FedaPay ${r.status} ${chemin} : ${texte.slice(0, 500)}`);
    err.status = r.status;
    throw err;
  }
  const data = JSON.parse(texte);
  // L'API peut envelopper l'objet : { "v1/transaction": { … } }
  return data["v1/transaction"] || data;
}

module.exports = { fedapay, FORMATION, MONTANT };
