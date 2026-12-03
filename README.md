# NANNIN GROUP — Site vitrine React

Site vitrine responsive réalisé avec React JS, Vite et CSS personnalisé (JSX, sans TypeScript).

## Direction visuelle

Le site utilise une identité **moderne et dynamique** : fonds navy profonds, bleu électrique, corail et or discret, typographies `Space Grotesk` (titres) et `Manrope` (texte). Le hero sombre, la grille « bento » des départements, les cartes flottantes et les icônes Lucide structurent l’ensemble. La navigation principale est simplifiée : Accueil, À propos, Départements, Programme Canada, Contact et un bouton Devis.

Les styles historiques restent en début de `src/styles.css` ; le bloc « Refonte 2026 » en fin de fichier contient le système visuel actuel et ses adaptations responsive. Toute nouvelle règle doit être ajoutée après ce bloc pour rester prioritaire.

## Lancer le projet

1. Installer Node.js (version LTS recommandée).
2. Ouvrir le dossier dans VS Code / Cursor.
3. Dans le terminal :

```bash
npm install
npm run dev
```

4. Ouvrir l’adresse locale affichée par Vite, généralement `http://localhost:5173`.

## Production

```bash
npm run build
npm run preview
```

Le dossier de production est `dist/`.

## Pages département

Chaque département dispose de sa propre page (`/departements/<slug>`) avec : présentation, services détaillés, avantages clients, conditions d’accès, bouton « Demander un devis » (le département est pré-sélectionné dans le formulaire) et bouton WhatsApp dédié.

Les contenus sont centralisés dans `src/data.js` : `presentation`, `services`, `advantages`, `conditions` et, pour la mobilité internationale, un `notice` sur les services de visa (assistance uniquement, sans garantie d’obtention).

## Programme Canada

La page `/programme-canada` contient le programme agricole et agroalimentaire Canada (professions TEER 5) : engagements, profils éligibles, processus légal en 5 étapes, employeurs partenaires, modèle de CV canadien, avertissement légal CICC/IRCC et FAQ. Le contenu est centralisé dans `src/canadaData.js` et un accès est proposé depuis la page « Mobilité internationale ». Le numéro WhatsApp figurant dans le document source étant un exemple, le numéro officiel du site est utilisé.

## Test d’éligibilité Canada

La page `/programme-canada/eligibilite` propose un parcours de recrutement en 10 questions éliminatoires (contenu dans `src/eligibilityData.js`) : passeport, expérience physique documentée, casier judiciaire, santé/endurance, situation familiale, anglais de base, finances, motivation, disponibilité et compréhension du modèle Nan Nin Travel.

Le test affiche une question à la fois avec barre de progression, navigation précédent/suivant et un résultat indicatif. Neuf critères sont vérifiés automatiquement ; la motivation (Q8) est explicitement laissée à l’appréciation de l’équipe en entretien. Le résultat est transmissible en un clic sur le WhatsApp officiel avec le récapitulatif complet des réponses et les points à régulariser.

Ce test est une auto-évaluation : il ne garantit ni visa ni EIMT (décision EDSC/IRCC) et ne remplace ni l’entretien ni la vérification des pièces par le CRIC partenaire.

## Personnalisation

- Les départements et les textes se trouvent dans `src/data.js`.
- Les couleurs, espacements et responsive se trouvent dans `src/styles.css`.
- Les images utilisent des URLs Unsplash distantes : une connexion internet est nécessaire pour les afficher.
- Le formulaire de contact ouvre le logiciel de messagerie via `mailto:`. Pour un envoi automatique depuis le site, connecter un backend ou un service email (Resend, EmailJS, etc.).
- Contacts actuels : bureau **+229 96 59 18 18** · WhatsApp **+229 96 89 57 80** · `contact@nanningroup.com` (général) · `mobility@nanningroup.com` (mobilité internationale). Ils sont définis dans `src/App.jsx` (topbar, section contact, pied de page).
- Les partenaires de la maquette sont des éléments de présentation, pas une confirmation de partenariat officiel.
