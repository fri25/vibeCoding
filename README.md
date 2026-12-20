# Formation NoCode — page d'inscription

Pages statiques (index.html, merci.html, assets/) et deux fonctions serveur Vercel (api/). Aucun build nécessaire.

## Mettre en ligne sur Vercel
1. vercel.com > Add New > Project > glisser ce dossier (ou pousser sur GitHub puis importer).
2. Framework Preset : "Other". Laisser Build Command et Output Directory vides.
3. Deploy.

Ou en ligne de commande, dans ce dossier : `npx vercel --prod`

## Inscriptions
Le choix « Payer sur place » ouvre WhatsApp vers le +229 01 60 76 76 98 avec l'inscription déjà rédigée.
Pour changer le numéro : constante WHATSAPP en bas de index.html et de merci.html.
Pour enregistrer aussi les inscriptions dans un Google Sheet : coller l'URL d'un script
Google Apps Script dans SHEET_URL.

## Paiement FedaPay
1. Dans le tableau de bord FedaPay, en mode test, copier la clé secrète (`sk_sandbox_…`).
2. Vercel > projet > Settings > Environment Variables : ajouter `FEDAPAY_SECRET_KEY`, puis redéployer.
3. Tester avec le numéro 64000001 ou 66000001 (succès) ; tout autre numéro simule un échec.
4. Pour encaisser : remplacer par la clé `sk_live_…` et redéployer.

Ne jamais mettre la clé secrète dans index.html ni la publier sur GitHub.
Le montant se change dans lib/fedapay.js (MONTANT) et dans les textes de index.html et merci.html.
Les coordonnées de chaque inscrit sont jointes à sa transaction FedaPay (custom_metadata).
En ouvrant index.html directement ou via XAMPP, le paiement ne marche pas : utiliser `npx vercel dev`
avec la clé dans un fichier `.env` et `SITE_URL=http://localhost:3000`.
