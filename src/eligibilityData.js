// Test d’auto-éligibilité — programme agricole Canada (10 questions éliminatoires)
export const eligibilityQuestions = [
  {
    id: "q1",
    title: "Passeport",
    text: "Avez-vous un passeport biométrique valide avec au moins 2 ans de validité ?",
    type: "yesno",
    good: "yes",
    failText: "Sans passeport biométrique valide au moins 2 ans, le dossier ne peut pas être déposé. Renouvelez votre passeport puis reprenez le test."
  },
  {
    id: "q2",
    title: "Expérience physique prouvable",
    text: "Pouvez-vous me décrire votre dernier travail physique ? Quelle charge souleviez-vous, combien d’heures par jour, en extérieur ? Avez-vous des photos/vidéos de vous au travail et une attestation de votre patron avec son numéro ?",
    type: "proof",
    hint: "Décrivez le travail, la charge, la durée quotidienne et confirmez que vous disposez des preuves (photos/vidéos + attestation avec numéro du patron).",
    failText: "L’expérience physique doit être documentée : photos/vidéos et attestation de l’employeur avec son numéro. Rassemblez ces preuves avant de poursuivre."
  },
  {
    id: "q3",
    title: "Casier judiciaire",
    text: "Avez-vous déjà eu un problème avec la police, même au Bénin ? Un refus de visa Canada, France, USA ?",
    type: "yesno",
    good: "no",
    failText: "Un antécédent policier ou un refus de visa nécessite un examen individuel avant toute suite. Contactez notre équipe pour en discuter."
  },
  {
    id: "q4",
    title: "Santé & endurance",
    text: "Pouvez-vous travailler 10h debout sous -10°C ou +35°C, soulever 25 kg toute la journée ? Avez-vous mal de dos chronique, hypertension, problèmes respiratoires ?",
    type: "health",
    hint: "Répondez aux deux points : votre capacité physique d’une part, puis vos éventuels problèmes de santé d’autre part.",
    failText: "Les conditions physiques et de santé doivent permettre 10h debout en extérieur et le port de 25 kg. Consultez un médecin si nécessaire."
  },
  {
    id: "q5",
    title: "Situation familiale et intention",
    text: "Êtes-vous prêt à partir seul 8 à 12 mois sans votre famille la première année ? Et à vivre en milieu rural, loin de Montréal/Toronto, dans un logement fourni par la ferme ?",
    type: "yesno",
    good: "yes",
    failText: "Le programme implique un départ seul, 8 à 12 mois, en milieu rural avec logement de ferme. Assurez-vous d’y être prêt."
  },
  {
    id: "q6",
    title: "Anglais de base",
    text: "Dites-moi en anglais : « My name is… I work on a farm. I can lift 25 kilos ».",
    type: "english",
    hint: "Écrivez la phrase en anglais exactement comme demandée.",
    expected: "My name is… I work on a farm. I can lift 25 kilos.",
    failText: "L’anglais de base est indispensable pour l’entretien avec l’employeur. Révisez la phrase demandée et réessayez."
  },
  {
    id: "q7",
    title: "Finances",
    text: "Avez-vous 1 500 000 FCFA disponibles pour couvrir : frais CRIC partenaire (≈ 800 $ CAD), biométrie, examen médical, billet et 3 mois de réserve ? L’employeur paie l’EIMT et une partie du billet, mais pas tout.",
    type: "yesno",
    good: "yes",
    failText: "Ce budget est nécessaire pour les frais CRIC, la biométrie, la visite médicale et la réserve. Prévoyez-le avant le démarrage du dossier."
  },
  {
    id: "q8",
    title: "Motivation réelle",
    text: "Pourquoi le Canada et pourquoi l’agriculture ?",
    type: "text",
    manual: true,
    hint: "Répondez avec vos mots : cette réponse sera évaluée en entretien par notre équipe."
  },
  {
    id: "q9",
    title: "Disponibilité",
    text: "Si un employeur vous choisit en mars, pouvez-vous partir en mai/juin ? Votre famille est-elle d’accord ?",
    type: "yesno",
    good: "yes",
    failText: "La disponibilité et l’accord de la famille sont indispensables pour respecter les délais EIMT/IRCC."
  },
  {
    id: "q10",
    title: "Compréhension du modèle",
    text: "Répétez-moi ce que Nan Nin Travel va faire pour vous ?",
    type: "model",
    hint: "Montrez que vous avez compris : employeur, EIMT, CV canadien, CRIC, permis de travail — et surtout qu’aucun visa n’est vendu.",
    expected: "Vous me trouvez un employeur avec EIMT, vous préparez mon CV canadien, votre partenaire CRIC dépose mon permis de travail. Vous ne me vendez pas un visa.",
    failText: "Réponse attendue : « Vous me trouvez un employeur avec EIMT, vous préparez mon CV canadien, votre partenaire CRIC dépose mon permis de travail. Vous ne me vendez pas un visa. »"
  }
];

export const eligibilityDisclaimer = "Ce test est une auto-évaluation indicative. Il ne garantit ni visa ni EIMT : la décision finale appartient à EDSC/IRCC. Nan Nin Travel n’est pas un cabinet d’immigration agréé et ne vend pas de visa.";
