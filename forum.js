(() => {
  const url = (window.FORUM_URL || "").replace(/\/$/, "");
  const el = (balise, texte, attrs) => { const e = document.createElement(balise); if (texte) e.textContent = texte; Object.assign(e, attrs); return e; };
  const local = () => { try { return JSON.parse(localStorage.getItem("forum")) || {}; } catch (e) { return {}; } };

  async function charger() {
    if (!url) return local();
    const r = await fetch(url + "/forum.json");
    if (!r.ok) throw new Error();
    return (await r.json()) || {};
  }
  async function envoyer(question, message) {
    if (url) {
      const r = await fetch(url + "/forum" + (question ? "/" + question + "/reponses" : "") + ".json", {method: "POST", body: JSON.stringify(message)});
      if (!r.ok) throw new Error();
      return;
    }
    const tout = local(), id = "m" + Date.now();
    if (question) (tout[question].reponses ||= {})[id] = message;
    else tout[id] = message;
    localStorage.setItem("forum", JSON.stringify(tout));
  }

  const bouton = el("button", "", {id: "plus"});
  bouton.setAttribute("aria-label", "Questions et réponses");
  bouton.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8zm0 4v2h7v-2z"/></svg>';
  const boite = el("section", "", {id: "forum"});
  const etat = el("p", "", {className: "note"});
  etat.setAttribute("aria-live", "polite");
  const fil = el("div");

  function formulaire(question, indication, action) {
    const f = el("form"), texte = el("textarea", "", {placeholder: indication, maxLength: 1000, rows: question ? 2 : 3, required: true});
    texte.setAttribute("aria-label", indication);
    texte.dataset.q = question || "";
    const ok = el("button", action, {className: "principal"});
    f.append(texte, ok);
    f.onsubmit = async e => {
      e.preventDefault();
      if (!texte.value.trim()) return;
      ok.disabled = true;
      try {
        await envoyer(question, {texte: texte.value.trim(), date: Date.now()});
        texte.value = "";
        await afficherFil();
      } catch (err) { etat.textContent = "Message non envoyé. Vérifiez la connexion puis réessayez."; }
      ok.disabled = false;
    };
    return f;
  }

  function depuis(date) {
    const min = Math.floor((Date.now() - date) / 60000);
    if (min < 1) return "à l’instant";
    if (min < 60) return "il y a " + min + " min";
    if (min < 1440) return "il y a " + Math.floor(min / 60) + " h";
    return new Date(date).toLocaleDateString("fr-FR");
  }
  function message(m) {
    const d = el("div", "", {className: "message"}), bulle = el("div", "", {className: "bulle"});
    bulle.append(el("strong", "Étudiant"), el("p", m.texte));
    d.append(bulle, el("small", depuis(m.date)));
    return d;
  }
  const ouvertes = new Set();

  let dernier = "";
  async function afficherFil() {
    try {
      const tout = await charger(), copie = JSON.stringify(tout);
      etat.textContent = url ? "" : "Mode d’essai : les messages restent sur cet appareil.";
      if (copie === dernier) return;
      dernier = copie;
      const brouillons = {};
      fil.querySelectorAll("textarea").forEach(t => { brouillons[t.dataset.q] = t.value; });
      const liste = Object.entries(tout).sort((a, b) => b[1].date - a[1].date);
      fil.replaceChildren(...liste.map(([id, q]) => {
        const bloc = el("article");
        const reponses = Object.values(q.reponses || {}).sort((a, b) => a.date - b.date);
        const zone = el("div", "", {className: "reponses"});
        const saisie = formulaire(id, "Écrivez une réponse…", "Envoyer");
        saisie.hidden = !ouvertes.has(id);
        const repondre = el("button", "Répondre" + (reponses.length ? " (" + reponses.length + ")" : ""), {type: "button", className: "lien", onclick: () => {
          ouvertes.add(id); saisie.hidden = false; saisie.querySelector("textarea").focus();
        }});
        zone.append(...reponses.map(message), saisie);
        zone.querySelector("textarea").value = brouillons[id] || "";
        bloc.append(message(q), repondre, zone);
        return bloc;
      }));
      if (!liste.length) fil.append(el("p", "Aucun commentaire pour le moment. Écrivez le premier.", {className: "note"}));
    } catch (e) { etat.textContent = "Impossible de charger les messages."; }
  }

  boite.append(el("button", "Retour", {type: "button", onclick: () => history.back()}), el("h1", "Commentaires"),
    formulaire(null, "Qu’est-ce que vous n’avez pas compris ?", "Publier"), etat, fil);
  bouton.onclick = () => { location.hash = "commentaires"; };
  window.pageCommentaires = page => { page.append(boite); bouton.hidden = true; afficherFil(); };
  addEventListener("hashchange", () => { bouton.hidden = location.hash === "#commentaires"; });
  setInterval(() => { if (boite.isConnected) afficherFil(); }, 15000);
  document.body.append(bouton);
  if (location.hash === "#commentaires") afficher();
})();
