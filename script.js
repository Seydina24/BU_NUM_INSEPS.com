const DEPS = {"eps": "EPS", "management": "Management", "socio-educative": "Socio-éducative"};
const $ = s => document.querySelector(s);
let ajouts = [], base = null, recherche = "";
const el = (balise, texte, attrs) => { const e = document.createElement(balise); if (texte) e.textContent = texte; Object.assign(e, attrs); return e; };
const nom = n => (n == 1 ? "1re" : n + "e") + " année";
const simple = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const lien = (texte, cible, classe) => el("a", texte, {href: "#" + cible, className: classe || ""});
const bloc = (classe, enfants) => { const d = el("div", "", {className: classe}); d.append(...enfants); return d; };

function route() {
  const h = location.hash.slice(1);
  const l = h.match(/^lire(?:-(\d+))?$/);
  if (l) return {page: "lire", n: +(l[1] || 0)};
  const m = h.match(/^(annee)-([1-6])(?:-(eps|management|socio-educative))?$/);
  return m ? {page: m[1], annee: +m[2], dep: m[3]} : {page: ["memoires", "livres", "commentaires"].includes(h) ? h : "accueil"};
}

function afficher() {
  const r = route(), page = $("#page");
  const menu = [["Accueil", "accueil"], ...[1,2,3,4,5,6].map(n => [nom(n), "annee-" + n]), ["Mémoires", "memoires"], ["Livres", "livres"]];
  $("#menu").replaceChildren(...menu.map(([t, c]) => {
    const a = lien(t, c);
    if (c === (r.page === "annee" ? "annee-" + r.annee : r.page)) a.setAttribute("aria-current", "page");
    return a;
  }));
  page.replaceChildren();
  lecture++;
  if (r.page === "commentaires") window.pageCommentaires?.(page);
  else if (r.page === "lire") pageLecture(page, r.n);
  else if (r.page === "accueil") {
    accueil(page);
  } else if (!r.dep && r.annee) {
    page.append(el("h1", (r.page === "livres" ? "Livres, " : "") + nom(r.annee)), el("p", "Choisissez un département."),
      bloc("grille", Object.entries(DEPS).map(([c, t]) => lien(t, r.page + "-" + r.annee + "-" + c, "tuile"))));
  } else if (r.dep) pageDep(page, r);
  else pageRecherche(page, r.page === "livres");
}

function section(titre, ...textes) {
  const x = el("section");
  x.append(el("h2", titre), ...textes.map(t => el("p", t)));
  return x;
}

function accueil(page) {
  const hero = bloc("hero", [el("h1", "Le savoir de l’INSEPS, à portée de main"),
    el("p", "Cours, exercices et mémoires en STAPS réunis dans une seule bibliothèque."),
    lien("Commencer par la 1re année", "annee-1", "cta"), lien("Chercher un mémoire", "memoires", "cta clair")]);
  const insepsTexte = section("L’INSEPS",
    "L’Institut National Supérieur de l’Éducation Populaire et du Sport a été créé par une loi adoptée en juin 1979.",
    "Intégré à l’Université Cheikh Anta Diop de Dakar depuis 1994, il a rang de faculté et une vocation régionale. Il forme notamment des professeurs et des inspecteurs au service du sport africain.",
    "L’institut est implanté au stade Iba Mar Diop, dans le quartier de la Médina à Dakar.");
  const histoire = section("Son histoire",
    "La plateforme est née en 2026–2027 d’un mémoire de Master 1 STAPS consacré à l’intégration des outils numériques dans l’enseignement et l’apprentissage à l’INSEPS.");
  const objectif = section("Son objectif",
    "Rassembler les ressources pédagogiques de la 1re à la 6e année, les rendre faciles à trouver sur téléphone comme sur ordinateur, et mettre en valeur les mémoires déjà écrits.");
  const dev = section("Son développeur", "Étudiant en Master 1 STAPS à l’INSEPS, concepteur de la plateforme dans le cadre de son mémoire.");
  dev.prepend(el("p", "Seydina FALL", {className: "nom"}));
  dev.className = "dev";
  page.append(hero, bloc("duo", [insepsTexte, bloc("", [histoire, objectif])]), dev,
    el("h2", "Choisissez votre année"),
    bloc("grille", [...[1,2,3,4,5,6].map(n => lien(nom(n), "annee-" + n, "tuile")), lien("Mémoires", "memoires", "tuile"), lien("Livres", "livres", "tuile")]));
}

const ajouter = () => el("button", "Ajouter un document", {className: "principal", onclick: ouvrirForm});

function pageDep(page, r) {
  const onglets = bloc("onglets", Object.entries(DEPS).map(([c, t]) => {
    const a = lien(t, r.page + "-" + r.annee + "-" + c);
    if (c === r.dep) a.setAttribute("aria-current", "page");
    return a;
  }));
  page.append(el("h1", (r.page === "livres" ? "Livres : " : "") + DEPS[r.dep] + ", " + nom(r.annee)), onglets);
  const docs = [...window.DOCUMENTS, ...ajouts].filter(d => d.annee === r.annee && d.dep === r.dep);
  window.MATIERES[r.annee][r.dep].forEach((matiere, i) => {
    const bloque = el("details", "", {open: i === 0});
    bloque.append(el("summary", matiere));
    (r.page === "livres" ? [["Livre", "Livres"]] : [["Cours", "Cours"], ["Exercice", "Exercices"]]).forEach(([type, titre]) => {
      const liste = docs.filter(d => d.matiere === matiere && d.type === type);
      const ul = el("ul"); ul.append(...liste.map(carte));
      bloque.append(el("h3", titre), liste.length ? ul : el("p", "Aucun document pour le moment.", {className: "note"}));
    });
    page.append(bloque);
  });
  if (!window.MATIERES[r.annee][r.dep].length) page.append(el("p", "Aucune matière pour ce département pour le moment.", {className: "note"}));
}

function pageRecherche(page, livres) {
  const champ = el("input", "", {id: "q", type: "search", value: recherche, placeholder: "Mots-clés : numérique, club, motivation…"});
  champ.setAttribute("aria-label", livres ? "Rechercher un livre" : "Rechercher un mémoire");
  const compte = el("p", "", {className: "note"}), ul = el("ul");
  compte.setAttribute("aria-live", "polite");
  const chercher = () => {
    recherche = champ.value;
    const mots = simple(recherche).split(/[\s,;]+/).filter(Boolean);
    const res = (livres ? [...window.DOCUMENTS, ...ajouts].filter(d => d.type === "Livre") : [...window.MEMOIRES, ...ajouts.filter(d => d.type === "Mémoire")]).map(d => {
      const fort = simple(d.titre + " " + d.mots), tout = fort + " " + simple(d.resume + " " + d.auteur);
      return {d, ok: mots.every(m => tout.includes(m)), score: mots.filter(m => fort.includes(m)).length};
    }).filter(x => x.ok).sort((a, b) => b.score - a.score);
    compte.textContent = res.length ? res.length + (livres ? " livre(s)" : " mémoire(s)") : recherche ? "Aucun résultat. Essayez un mot plus général." : livres ? "Aucun livre pour le moment." : "Aucun mémoire pour le moment.";
    ul.replaceChildren(...res.map(x => carte(x.d)));
  };
  champ.oninput = chercher;
  page.append(el("h1", livres ? "Livres" : "Mémoires"), champ, compte, ul);
  chercher();
}

function carte(d) {
  const li = el("li");
  li.append(el("h3", d.titre));
  if (d.type === "Mémoire" || d.mots) li.append(el("p", [d.auteur, d.annee].filter(Boolean).join(", ")),
    el("p", d.resume), el("p", d.mots ? "Mots-clés : " + d.mots : ""));
  if (!d.blob && !d.fichier) { li.append(el("p", d.type === "Livre" ? "Référence seule : à consulter en bibliothèque ou en librairie." : "Fichier à ajouter")); return li; }
  if (/\.pdf$/i.test(d.nom || d.fichier)) li.append(el("button", "Lire", {className: "principal action", onclick: () => { location.hash = "lire-" + lisibles().indexOf(d); }}));
  li.append(boutonTelecharger(d));
  if (d.blob) {
    const s = el("button", "Retirer");
    s.onclick = () => {
      if (s.textContent === "Retirer") { s.textContent = "Confirmer le retrait"; return; }
      if (base) base.transaction("docs", "readwrite").objectStore("docs").delete(d.id);
      ajouts = ajouts.filter(x => x !== d); afficher();
    };
    li.append(s);
  }
  return li;
}

let telechargements = null;
const nomFichier = d => d.nom || d.fichier.split("/").pop();
function lienDirect(d) {
  const a = el("a", "", {href: d.blob ? URL.createObjectURL(d.blob) : d.fichier, download: nomFichier(d)});
  document.body.append(a); a.click(); a.remove();
}
function boutonTelecharger(d) {
  const b = el("button", "Télécharger", {className: "action"});
  b.onclick = async () => {
    if (!telechargements) return lienDirect(d);
    b.textContent = "Préparation…"; b.disabled = true;
    try {
      const data = d.blob || await (await fetch(d.fichier)).blob();
      await telechargements.save({filename: nomFichier(d), data});
      b.textContent = "Télécharger";
    } catch (e) { b.textContent = "Échec, réessayer"; }
    b.disabled = false;
  };
  return b;
}

let lecture = 0;
const lisibles = () => [...window.DOCUMENTS, ...window.MEMOIRES, ...ajouts].filter(d => /\.pdf$/i.test(d.nom || d.fichier || ""));

function pageLecture(page, n) {
  const docs = lisibles(), d = docs[n] || docs[0];
  page.append(el("h1", "Lecture"));
  if (!d) { page.append(el("p", "Aucun document à lire pour le moment.")); return; }
  const choix = el("select", "", {id: "choix"});
  choix.setAttribute("aria-label", "Choisir un document");
  docs.forEach((x, i) => choix.add(new Option([x.matiere || x.type || "Mémoire", x.titre].join(" : "), i)));
  choix.value = docs.indexOf(d);
  choix.onchange = () => { location.hash = "lire-" + choix.value; };
  const etat = el("p", "Chargement…", {className: "note"}), pages = el("div", "", {id: "pages"});
  page.append(choix, el("h2", d.titre),
    el("button", "Retour", {className: "action", onclick: () => history.back()}), boutonTelecharger(d), etat, pages);
  lire(d, pages, etat);
}

// Site ouvert sans serveur : le navigateur interdit fetch, on charge la copie du PDF placée dans "donnees".
function lireSurAppareil(chemin) {
  return new Promise((ok, echec) => {
    const s = document.createElement("script");
    s.src = "donnees/" + chemin.split("/").pop() + ".js";
    s.onload = () => { ok(Uint8Array.from(atob(window.PDF_DATA[chemin]), c => c.charCodeAt(0))); delete window.PDF_DATA[chemin]; s.remove(); };
    s.onerror = echec;
    document.head.append(s);
  });
}

async function lire(d, pages, etat) {
  const moi = lecture;
  try {
    let octets;
    if (d.blob) octets = await d.blob.arrayBuffer();
    else if (location.protocol === "file:") octets = await lireSurAppareil(d.fichier);
    else { const rep = await fetch(d.fichier); if (!rep.ok) throw 0; octets = await rep.arrayBuffer(); }
    const pdf = await pdfjsLib.getDocument({data: octets, isEvalSupported: false}).promise;
    if (moi !== lecture) return;
    etat.textContent = pdf.numPages + " page(s)";
    const voir = new IntersectionObserver(entrees => entrees.forEach(async x => {
      if (!x.isIntersecting) return;
      voir.unobserve(x.target);
      const p = await pdf.getPage(+x.target.dataset.n);
      const taille = p.getViewport({scale: 1});
      const vue = p.getViewport({scale: Math.min(1600, pages.clientWidth * devicePixelRatio) / taille.width});
      x.target.width = vue.width; x.target.height = vue.height; x.target.style.aspectRatio = "auto";
      p.render({canvasContext: x.target.getContext("2d"), viewport: vue});
    }), {rootMargin: "600px"});
    for (let i = 1; i <= pdf.numPages; i++) {
      const c = el("canvas"); c.dataset.n = i; pages.append(c); voir.observe(c);
    }
  } catch (e) {
    etat.textContent = "La lecture ici a échoué. ";
    if (d.fichier) etat.append(el("a", "Ouvrir le PDF", {href: d.fichier, target: "_blank"}));
  }
}

window.claude?.use("downloads").then(x => { if (x) { telechargements = x; afficher(); } });

const f = $("#form");
[1,2,3,4,5,6].forEach(n => f.annee.add(new Option(nom(n), n)));
Object.entries(DEPS).forEach(([c, t]) => f.dep.add(new Option(t, c)));
const matieres = () => f.matiere.replaceChildren(...window.MATIERES[f.annee.value][f.dep.value].map(m => new Option(m)));
f.annee.onchange = f.dep.onchange = matieres;

function ouvrirForm() {
  const r = route(), memoire = r.page === "memoires" || r.page === "livres";
  f.reset(); $("#erreur").textContent = "";
  f.type.replaceChildren(...(r.page === "livres" ? ["Livre"] : memoire ? ["Mémoire"] : ["Cours", "Exercice"]).map(t => new Option(t)));
  $("#champs-cours").hidden = $("#l-annee").hidden = memoire;
  $("#champs-memoire").hidden = !memoire;
  if (!memoire) { f.annee.value = r.annee; f.dep.value = r.dep; }
  matieres();
  $("#boite").showModal();
}
$("#fermer").onclick = () => $("#boite").close();

f.onsubmit = e => {
  e.preventDefault();
  const fichier = f.fichier.files[0], type = f.type.value, memoire = type === "Mémoire";
  const d = {titre: f.titre.value, auteur: f.auteur.value, type, blob: fichier, nom: fichier.name};
  Object.assign(d, route().page !== "annee" ? {mots: f.mots.value, resume: f.resume.value}
    : {annee: +f.annee.value, dep: f.dep.value, matiere: f.matiere.value});
  const echec = () => { $("#erreur").textContent = "Enregistrement impossible. Vérifiez l’espace libre ou quittez la navigation privée."; };
  if (!base) return echec();
  const tx = base.transaction("docs", "readwrite");
  const req = tx.objectStore("docs").add(d);
  req.onsuccess = () => { d.id = req.result; };
  tx.oncomplete = () => { ajouts.push(d); $("#boite").close(); afficher(); };
  tx.onabort = echec;
};

window.onhashchange = () => { recherche = ""; afficher(); scrollTo(0, 0); };
afficher();
try {
  const o = indexedDB.open("bibliotheque-inseps", 1);
  o.onupgradeneeded = () => o.result.createObjectStore("docs", {keyPath: "id", autoIncrement: true});
  o.onsuccess = () => {
    base = o.result;
    base.transaction("docs").objectStore("docs").getAll().onsuccess = e => { ajouts = e.target.result; afficher(); };
  };
} catch (e) {}
