// Les matières et documents ci-dessous sont des EXEMPLES à remplacer par ceux de l'INSEPS.
const COMMUNES = {
  "eps": ["Anatomie", "Physiologie", "Didactique de l'EPS"],
  "management": ["Management du sport", "Droit du sport", "Gestion de projet"],
  "socio-educative": ["Sociologie", "Psychopédagogie", "Animation socio-éducative"]
};
// Une liste par année : remplacez "COMMUNES" par la liste propre à l'année.
window.MATIERES = {1: COMMUNES, 2: COMMUNES, 3: COMMUNES, 4: COMMUNES, 5: COMMUNES, 6: COMMUNES};

// Fichiers à placer dans le dossier "documents", puis indiquer le chemin dans "fichier".
window.DOCUMENTS = [
  {titre:"Introduction à l’anatomie (exemple)", annee:1, dep:"eps", matiere:"Anatomie", type:"Cours", fichier:""},
  {titre:"QCM d’anatomie (exemple)", annee:1, dep:"eps", matiere:"Anatomie", type:"Exercice", fichier:""}
];
window.MEMOIRES = [
  {titre:"Outils numériques et enseignement de l’EPS (exemple)", auteur:"Auteur fictif", annee:2025, mots:"numérique, TICE, EPS", resume:"Exemple à remplacer.", fichier:""},
  {titre:"Gestion des clubs sportifs (exemple)", auteur:"Auteur fictif", annee:2024, mots:"management, club, financement", resume:"Exemple à remplacer.", fichier:""}
];

// 2e année, département EPS
window.MATIERES[2] = {"eps": ["APAS adaptées", "Biomécanique", "Comptabilité", "Économie du sport", "Entrepreneuriat", "Handball", "Législation et droit administratif", "Marketing", "Pédagogie des APS", "Physiologie de l’exercice", "Psychologie sociale et du sport", "Rédaction administrative", "Secourisme", "Sociologie des organisations"], "management": [], "socio-educative": []};
window.DOCUMENTS.push(...[
 {
  "titre": "compendium-activite svf",
  "annee": 2,
  "dep": "eps",
  "matiere": "APAS adaptées",
  "type": "Cours",
  "fichier": "documents/l2/compendium-activite-svf.pdf"
 },
 {
  "titre": "FAIRE LE JUSTE POIDS 2 dseck",
  "annee": 2,
  "dep": "eps",
  "matiere": "APAS adaptées",
  "type": "Cours",
  "fichier": "documents/l2/faire-le-juste-poids-2-dseck.pdf"
 },
 {
  "titre": "LEM2 APAS 2025 FEV 05",
  "annee": 2,
  "dep": "eps",
  "matiere": "APAS adaptées",
  "type": "Cours",
  "fichier": "documents/l2/lem2-apas-2025-fev-05.pdf"
 },
 {
  "titre": "LEM2 APAS POULSetRPE 2025",
  "annee": 2,
  "dep": "eps",
  "matiere": "APAS adaptées",
  "type": "Cours",
  "fichier": "documents/l2/lem2-apas-poulsetrpe-2025.pdf"
 },
 {
  "titre": "QASP APAS JUIN 2025",
  "annee": 2,
  "dep": "eps",
  "matiere": "APAS adaptées",
  "type": "Exercice",
  "fichier": "documents/l2/qasp-apas-juin-2025.pdf"
 },
 {
  "titre": "Biomeca  INSEPS QASP L2 JUIN 2026",
  "annee": 2,
  "dep": "eps",
  "matiere": "Biomécanique",
  "type": "Exercice",
  "fichier": "documents/l2/biomeca-inseps-qasp-l2-juin-2026.pdf"
 },
 {
  "titre": "BIOMECANIQUE rappel ROLES DES MUSCLES ACTIONS dsec 240430 121520",
  "annee": 2,
  "dep": "eps",
  "matiere": "Biomécanique",
  "type": "Cours",
  "fichier": "documents/l2/biomecanique-rappel-roles-des-muscles-actions-dsec-240430-121520.pdf"
 },
 {
  "titre": "correction TD- bilan",
  "annee": 2,
  "dep": "eps",
  "matiere": "Comptabilité",
  "type": "Exercice",
  "fichier": "documents/l2/correction-td-bilan.pdf"
 },
 {
  "titre": "correction-Exercice-comptabilite",
  "annee": 2,
  "dep": "eps",
  "matiere": "Comptabilité",
  "type": "Exercice",
  "fichier": "documents/l2/correction-exercice-comptabilite.pdf"
 },
 {
  "titre": "exercice-comptabilite-STAPS JL2-26",
  "annee": 2,
  "dep": "eps",
  "matiere": "Comptabilité",
  "type": "Exercice",
  "fichier": "documents/l2/exercice-comptabilite-staps-jl2-26.pdf"
 },
 {
  "titre": "SUPPORT DE COURS DE COMPTABILITE GENERALE",
  "annee": 2,
  "dep": "eps",
  "matiere": "Comptabilité",
  "type": "Cours",
  "fichier": "documents/l2/support-de-cours-de-comptabilite-generale.pdf"
 },
 {
  "titre": "cours economie sport Dr GASSAMA INSEPS UCAD",
  "annee": 2,
  "dep": "eps",
  "matiere": "Économie du sport",
  "type": "Cours",
  "fichier": "documents/l2/cours-economie-sport-dr-gassama-inseps-ucad.pdf"
 },
 {
  "titre": "Entrepreneuriat Doc1",
  "annee": 2,
  "dep": "eps",
  "matiere": "Entrepreneuriat",
  "type": "Cours",
  "fichier": "documents/l2/entrepreneuriat-doc1.pdf"
 },
 {
  "titre": "Entrepreneuriat Doc2",
  "annee": 2,
  "dep": "eps",
  "matiere": "Entrepreneuriat",
  "type": "Cours",
  "fichier": "documents/l2/entrepreneuriat-doc2.pdf"
 },
 {
  "titre": "cours de handball LEM 2 reactualise  Word",
  "annee": 2,
  "dep": "eps",
  "matiere": "Handball",
  "type": "Cours",
  "fichier": "documents/l2/cours-de-handball-lem-2-reactualise-word.pdf"
 },
 {
  "titre": "Etat et service public",
  "annee": 2,
  "dep": "eps",
  "matiere": "Législation et droit administratif",
  "type": "Cours",
  "fichier": "documents/l2/etat-et-service-public.pdf"
 },
 {
  "titre": "n°2024-1622 du 07 août 2024 portant organisation du Ministère de la Jeunesse, des Sports et de la Culture (1) (2)",
  "annee": 2,
  "dep": "eps",
  "matiere": "Législation et droit administratif",
  "type": "Cours",
  "fichier": "documents/l2/n2024-1622-du-07-aout-2024-portant-organisation-du-ministere-de-la-jeu.pdf"
 },
 {
  "titre": "system éducatif",
  "annee": 2,
  "dep": "eps",
  "matiere": "Législation et droit administratif",
  "type": "Cours",
  "fichier": "documents/l2/system-educatif.pdf"
 },
 {
  "titre": "systeme sportif",
  "annee": 2,
  "dep": "eps",
  "matiere": "Législation et droit administratif",
  "type": "Cours",
  "fichier": "documents/l2/systeme-sportif.pdf"
 },
 {
  "titre": "Marketing de Base",
  "annee": 2,
  "dep": "eps",
  "matiere": "Marketing",
  "type": "Cours",
  "fichier": "documents/l2/marketing-de-base.pdf"
 },
 {
  "titre": "Intervention en activité physique Licence",
  "annee": 2,
  "dep": "eps",
  "matiere": "Pédagogie des APS",
  "type": "Cours",
  "fichier": "documents/l2/intervention-en-activite-physique-licence.pdf"
 },
 {
  "titre": "Muscles du squelette - LEM1 MAAPS1",
  "annee": 2,
  "dep": "eps",
  "matiere": "Physiologie de l’exercice",
  "type": "Cours",
  "fichier": "documents/l2/muscles-du-squelette-lem1-maaps1.pdf"
 },
 {
  "titre": "respiration partie1",
  "annee": 2,
  "dep": "eps",
  "matiere": "Physiologie de l’exercice",
  "type": "Cours",
  "fichier": "documents/l2/respiration-partie1.pdf"
 },
 {
  "titre": "Système cardiovasculaire LEM2 2024 2025",
  "annee": 2,
  "dep": "eps",
  "matiere": "Physiologie de l’exercice",
  "type": "Cours",
  "fichier": "documents/l2/systeme-cardiovasculaire-lem2-2024-2025.pdf"
 },
 {
  "titre": "PSYCHOLOGIE SOCIALE 2024",
  "annee": 2,
  "dep": "eps",
  "matiere": "Psychologie sociale et du sport",
  "type": "Cours",
  "fichier": "documents/l2/psychologie-sociale-2024.pdf"
 },
 {
  "titre": "syllabus psycho sociale",
  "annee": 2,
  "dep": "eps",
  "matiere": "Psychologie sociale et du sport",
  "type": "Cours",
  "fichier": "documents/l2/syllabus-psycho-sociale.pdf"
 },
 {
  "titre": "La psycho du sport. 2026",
  "annee": 2,
  "dep": "eps",
  "matiere": "Psychologie sociale et du sport",
  "type": "Cours",
  "fichier": "documents/l2/la-psycho-du-sport-2026.pdf"
 },
 {
  "titre": "La psycho du sport",
  "annee": 2,
  "dep": "eps",
  "matiere": "Psychologie sociale et du sport",
  "type": "Cours",
  "fichier": "documents/l2/la-psycho-du-sport.pdf"
 },
 {
  "titre": "correspondance administrative IA",
  "annee": 2,
  "dep": "eps",
  "matiere": "Rédaction administrative",
  "type": "Cours",
  "fichier": "documents/l2/correspondance-administrative-ia.pdf"
 },
 {
  "titre": "PREMIERS SECOURS COMPLET",
  "annee": 2,
  "dep": "eps",
  "matiere": "Secourisme",
  "type": "Cours",
  "fichier": "documents/l2/premiers-secours-complet.pdf"
 },
 {
  "titre": "Cours sociologie des organisations L2",
  "annee": 2,
  "dep": "eps",
  "matiere": "Sociologie des organisations",
  "type": "Cours",
  "fichier": "documents/l2/cours-sociologie-des-organisations-l2.pdf"
 }
]);

// Livres : mettez le PDF dans "documents/livres", puis ajoutez une ligne comme celle-ci (sans les //).
// window.DOCUMENTS.push({titre:"Titre", type:"Livre", auteur:"Auteur", mots:"physiologie, effort", fichier:"documents/livres/livre.pdf"});
window.DOCUMENTS.push({titre:"Modèle de tests physiques pour la détermination de potentiels talents sportifs à Mbour : le saut en longueur sans élan", type:"Livre",
  auteur:"Nalla Socé Fall, Malick Sy, Jean Lemoyne (2023)", mots:"détection de talents, tests physiques, force explosive, saut en longueur sans élan, EPS, Mbour, performance",
  resume:"Étude menée dans le département de Mbour sur l’usage du saut en longueur sans élan pour repérer de potentiels talents sportifs.",
  fichier:"documents/livres/modele-tests-physiques-talents-sportifs-fall.pdf"});

// 4e année, département EPS, et nouveaux livres
window.MATIERES[4] = {"eps": ["Biomécanique du mouvement", "Didactique de la gymnastique", "Didactique des APS : Athlétisme", "Histoire de l'EPS", "Option Athlétisme", "Option Basketball", "Option Gymnastique", "Physiologie de l'exercice physique", "Planification de l'intervention"], "management": [], "socio-educative": []};
window.DOCUMENTS.push(...[
 {
  "titre": "BIOMECANIQUE Ingénierie du Mouvement Humain nov 2026",
  "annee": 4,
  "dep": "eps",
  "matiere": "Biomécanique du mouvement",
  "type": "Cours",
  "fichier": "documents/l4/biomecanique-ingenierie-du-mouvement-humain-nov-2026.pdf"
 },
 {
  "titre": "GRILLE ANALYSE MOUVEMENT Nov2026",
  "annee": 4,
  "dep": "eps",
  "matiere": "Biomécanique du mouvement",
  "type": "Cours",
  "fichier": "documents/l4/grille-analyse-mouvement-nov2026.pdf"
 },
 {
  "titre": "QASP NOV BIOMECANIQUE",
  "annee": 4,
  "dep": "eps",
  "matiere": "Biomécanique du mouvement",
  "type": "Exercice",
  "fichier": "documents/l4/qasp-nov-biomecanique.pdf"
 },
 {
  "titre": "roleDesMuscles",
  "annee": 4,
  "dep": "eps",
  "matiere": "Biomécanique du mouvement",
  "type": "Cours",
  "fichier": "documents/l4/roledesmuscles.pdf"
 },
 {
  "titre": "CODE SCOLAIRE 2ème EDITION OK",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique de la gymnastique",
  "type": "Cours",
  "fichier": "documents/l4/code-scolaire-2eme-edition-ok.pdf"
 },
 {
  "titre": "exercice gym",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique de la gymnastique",
  "type": "Exercice",
  "fichier": "documents/l4/exercice-gym.pdf"
 },
 {
  "titre": "BAREMES AP PRFORMATIVES 2014",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique des APS : Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/baremes-ap-prformatives-2014.pdf"
 },
 {
  "titre": "Livret-guide-pour-Starter",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique des APS : Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/livret-guide-pour-starter.pdf"
 },
 {
  "titre": "P.P.G 2013",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique des APS : Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/p-p-g-2013.pdf"
 },
 {
  "titre": "REGLES DE COMPETITIONS 2026",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique des APS : Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/regles-de-competitions-2026.pdf"
 },
 {
  "titre": "World Athletics Scoring Tables of Athletics",
  "annee": 4,
  "dep": "eps",
  "matiere": "Didactique des APS : Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/world-athletics-scoring-tables-of-athletics.pdf"
 },
 {
  "titre": "HISTOIRE DE L'EPS",
  "annee": 4,
  "dep": "eps",
  "matiere": "Histoire de l'EPS",
  "type": "Cours",
  "fichier": "documents/l4/histoire-de-l-eps.pdf"
 },
 {
  "titre": "Histoire du Sport BON",
  "annee": 4,
  "dep": "eps",
  "matiere": "Histoire de l'EPS",
  "type": "Cours",
  "fichier": "documents/l4/histoire-du-sport-bon.pdf"
 },
 {
  "titre": "L'EPS du XXIe siècle Froissart Paintendre et Saint-Martin 2021",
  "annee": 4,
  "dep": "eps",
  "matiere": "Histoire de l'EPS",
  "type": "Cours",
  "fichier": "documents/l4/l-eps-du-xxie-siecle-froissart-paintendre-et-saint-martin-2021.pdf"
 },
 {
  "titre": "TD CHAP 1",
  "annee": 4,
  "dep": "eps",
  "matiere": "Histoire de l'EPS",
  "type": "Exercice",
  "fichier": "documents/l4/td-chap-1.pdf"
 },
 {
  "titre": "BAREMES AP PRFORMATIVES 2014",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/baremes-ap-prformatives-2014.pdf"
 },
 {
  "titre": "Livret-guide-pour-Starter",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/livret-guide-pour-starter.pdf"
 },
 {
  "titre": "P.P.G 2013",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/p-p-g-2013.pdf"
 },
 {
  "titre": "REGLES DE COMPETITIONS 2026",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/regles-de-competitions-2026.pdf"
 },
 {
  "titre": "World Athletics Scoring Tables of Athletics",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Athlétisme",
  "type": "Cours",
  "fichier": "documents/l4/world-athletics-scoring-tables-of-athletics.pdf"
 },
 {
  "titre": "Planification entrainement basketball STAPS",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Basketball",
  "type": "Cours",
  "fichier": "documents/l4/planification-entrainement-basketball-staps.pdf"
 },
 {
  "titre": "CODE SCOLAIRE 2ème EDITION OK",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Gymnastique",
  "type": "Cours",
  "fichier": "documents/l4/code-scolaire-2eme-edition-ok.pdf"
 },
 {
  "titre": "exercice gym",
  "annee": 4,
  "dep": "eps",
  "matiere": "Option Gymnastique",
  "type": "Exercice",
  "fichier": "documents/l4/exercice-gym.pdf"
 },
 {
  "titre": "ALTITUDE",
  "annee": 4,
  "dep": "eps",
  "matiere": "Physiologie de l'exercice physique",
  "type": "Cours",
  "fichier": "documents/l4/altitude.pdf"
 },
 {
  "titre": "IO",
  "annee": 4,
  "dep": "eps",
  "matiere": "Planification de l'intervention",
  "type": "Cours",
  "fichier": "documents/l4/io.pdf"
 },
 {
  "titre": "LOI D'ORIENTATION 1991",
  "annee": 4,
  "dep": "eps",
  "matiere": "Planification de l'intervention",
  "type": "Cours",
  "fichier": "documents/l4/loi-d-orientation-1991.pdf"
 },
 {
  "titre": "LOI D'ORIENTATION 2004",
  "annee": 4,
  "dep": "eps",
  "matiere": "Planification de l'intervention",
  "type": "Cours",
  "fichier": "documents/l4/loi-d-orientation-2004.pdf"
 },
 {
  "titre": "PLANIFICATION DE L’INTERVENTION EN EPS 2023-2024",
  "annee": 4,
  "dep": "eps",
  "matiere": "Planification de l'intervention",
  "type": "Cours",
  "fichier": "documents/l4/planification-de-lintervention-en-eps-2023-2024.pdf"
 },
 {
  "titre": "La marginalisation de l’éducation physique et sportive dans la formation des instituteurs au Sénégal",
  "type": "Livre",
  "auteur": "Souleymane Diallo",
  "mots": "EPS, formation des instituteurs, Sénégal",
  "fichier": "documents/livres/la-marginalisation-de-leps-dans-la-formation-des-instituteurs-au-seneg.pdf"
 },
 {
  "titre": "Guide pédagogique : l’enseignement de l’EPS par l’approche des compétences (2010)",
  "type": "Livre",
  "auteur": "Hamid Alim, Jean-Claude Pierre Amziane",
  "mots": "pédagogie, compétences, athlétisme, gymnastique, sports collectifs, judo, évaluation",
  "fichier": "documents/livres/guide-pedagogique-l-enseignement-de-leducation-physique-et-sportive-pa.pdf"
 },
 {
  "titre": "Apprendre et enseigner en éducation physique et sportive (éditions LEP)",
  "type": "Livre",
  "auteur": "C. Hayoz, N. Lanthemann, G. Patelli, G. Grossrieder (éd.)",
  "mots": "didactique, approche par compétences, EPS",
  "fichier": ""
 },
 {
  "titre": "Cours ! Saute ! Lance ! Guide officiel d’enseignement de l’athlétisme",
  "type": "Livre",
  "auteur": "IAAF (World Athletics)",
  "mots": "athlétisme, courses, sauts, lancers",
  "fichier": ""
 }
]);

// Un livre sans PDF ne s'affiche pas.
window.DOCUMENTS = window.DOCUMENTS.filter(d => d.type !== "Livre" || d.fichier);
