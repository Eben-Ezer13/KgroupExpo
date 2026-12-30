/* KGROUP PARFUMERY : rendu et interactions. Le contenu se modifie dans data/site-data.js. */
(function () {
  "use strict";
  const D = window.KGROUP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sansAccent = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").toLowerCase();
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 760px)");
  const eco = !!(navigator.connection && navigator.connection.saveData);
  document.documentElement.classList.add("js");

  const GENRES = { lui: "Pour lui", elle: "Pour elle", mixte: "Mixtes" };
  const TONS = { lui: "noir", elle: "blanc", mixte: "vert" };
  const mono = '<svg aria-hidden="true"><use href="#mono"/></svg>';
  const croix = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1l14 14M15 1L1 15"/></svg>';

  /* ---------- Catalogue unifié ---------- */
  const FAMILLES = [
    ["Boisé", /\bbois/], ["Floral", /\bflor|\bfleur/], ["Ambré", /\bambre/], ["Vanillé", /\bvanill/],
    ["Frais", /\bfrais|\bfraich/], ["Épicé", /\bepic/], ["Aromatique", /\baromatique/],
    ["Gourmand", /\bgourmand/], ["Fruité", /\bfruit/], ["Musqué", /\bmusc|\bmusqu/], ["Solaire", /\bsolaire/]
  ];
  const parfums = [];
  D.creations.parfums.forEach(p => parfums.push({ ...p, origine: "Création signature", ton: TONS[p.genre] }));
  D.collections.presence.parfums.forEach((p, i) => parfums.push({ ...p, origine: "Collection PRÉSENCE", ton: i === 2 ? "soir" : "soleil" }));
  D.collections.zawadi.parfums.forEach(p => parfums.push({ ...p, origine: "Collection ZAWADI", ton: TONS[p.genre] }));
  const maisons = D.maisons.parfums.map(p => {
    const txt = sansAccent(p.description);
    return { ...p, id: sansAccent((p.maison || "") + " " + p.nom).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      ton: "maison", familles: FAMILLES.filter(f => f[1].test(txt)).map(f => f[0]) };
  });
  parfums.push(...maisons);
  /* Notes : pyramide (tête, cœur, fond) ou notes principales ; seules les lignes remplies s'affichent */
  const lignesNotes = p => { const n = p.notes || {};
    return [["Tête", n.tete], ["Cœur", n.coeur], ["Fond", n.fond], ["Notes principales", n.principales]].filter(l => l[1]); };
  const toutesNotes = p => lignesNotes(p).map(l => l[1]).join(", ");
  function apercuNotes(p) {
    const l = lignesNotes(p).map(x => x[1].replace(/ \([^)]*\)/g, "").split(/,\s*/));
    return (l.length > 1 ? l.map(x => x[0]) : (l[0] || []).slice(0, 3)).map((x, i) => i ? x[0].toLowerCase() + x.slice(1) : x).join(", ");
  }
  /* Moyennes sur 10 traduites en mots ; la jauge garde la valeur exacte */
  const MOTS = { sillage: [[6, "Discret"], [7, "Modéré"], [7.8, "Présent"], [11, "Intense"]], tenue: [[6, "Légère"], [7, "Moyenne"], [7.8, "Longue"], [11, "Très longue"]] };
  const TEMPS = { "Tête": "À la première vaporisation", "Cœur": "Quand le parfum s’installe", "Fond": "Ce qui reste sur la peau" };
  const soude = t => esc(t).replace(/[^\s,]+-[^\s,]+/g, '<span class="soude">$&</span>'); // « ylang-ylang » reste sur une ligne
  function jauge(titre, cle, v) {
    const mot = MOTS[cle].find(m => v < m[0])[1], sur10 = String(v).replace(".", ",");
    return `<div class="jauge"><dt>${titre}</dt><dd><b>${mot}</b> <span>${sur10}<small>/10</small></span><i aria-hidden="true"><i style="width:${v * 10}%"></i></i></dd></div>`;
  }
  function profil(p) {
    const n = lignesNotes(p), pyr = n.length > 1, a = p.avis, maison = p.ton === "maison";
    const rang = l => l.filter(x => x[1]).map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("");
    const notes = pyr
      ? `<h3>Pyramide olfactive</h3><ol class="pyramide">${n.map(([t, v]) => `<li><p class="etage">${t}<span>${TEMPS[t]}</span></p><p class="matieres">${soude(v)}</p></li>`).join("")}</ol>`
      : n.length ? `<h3>Notes principales</h3><p class="matieres">${soude(n[0][1])}</p>`
      : p.accords ? `<h3>${p.accords.includes(",") ? "Accords" : "Accord"}</h3><p class="matieres">${soude(p.accords)}</p>` : "";
    const portrait = rang([["Caractère", p.caractere], ["Évoque", p.evoque], ["Saison", p.moment], ["Sillage", a ? "" : p.sillage], ["Tenue", a ? "" : p.tenue], ["Concentration", p.concentration]]);
    const jauges = a ? `<dl class="jauges">${jauge("Sillage", "sillage", a.sillage)}${jauge("Tenue", "tenue", a.tenue)}</dl>` : "";
    const source = [n.length && maison && D.maisons.noteFiche, a && (D.maisons.noteAvis || "").replace("{version}", a.version)].filter(Boolean).join(" ");
    if (!notes && !portrait && !jauges) return "";
    return `<div class="profil">${notes}${jauges}${portrait ? `<dl class="portrait">${portrait}</dl>` : ""}${source ? `<p class="source">${esc(source)}</p>` : ""}</div>`;
  }
  const trouver = id => parfums.find(p => p.id === id);
  const V = D.vente || {}, CMD = V.commandeEnLigne !== false, PRIX = V.afficherPrix !== false;
  const QMAX = D.quantiteMax || 99, nombre = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
  const prixMin = Math.min(...D.formats.map(f => f.prix));

  /* ---------- Liens WhatsApp ---------- */
  const wa = msg => `https://wa.me/${D.liens.whatsapp}?text=${encodeURIComponent(msg)}`;
  const remplir = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  const ext = 'target="_blank" rel="noopener"';
  const EQUIPE = (D.equipe || []).filter(c => c && c.nom && c.whatsapp && (c.villes || []).length);
  const choix = EQUIPE.length ? "data-choix" : ""; // ces liens passent par le choix de la ville
  const nomComplet = p => p.nom + (p.ton === "maison" ? (p.maison ? ` (${p.maison})` : "") : ` (${p.origine})`);

  /* ---------- Étiquette : visuel composé quand il n'y a pas de photo ---------- */
  const decor = p => p.fond ? `<img class="decor" src="${esc(p.fond)}" alt="" loading="lazy" decoding="async" data-decor>` : "";
  function etiquette(p, ml) {
    if (p.ton === "maison") {
      const long = Math.max(...p.nom.split(" ").map(m => m.length));
      const fs = Math.min(12, 66 / long, 60 / Math.sqrt(p.nom.length * 1.6));
      return `<div class="etq-fond fond--maison"><div class="etq-boite"><div class="etq etq--maison" style="--fs:${fs.toFixed(1)}cqw"><div>
        <span class="u">${esc(p.maison || "")}</span><b>${esc(p.nom)}</b><span class="u"><span data-ml>${ml}</span> ml</span></div></div></div></div>`;
    }
    return `<div class="etq-fond fond--${p.ton} ${p.fond ? "avec-decor" : ""}">${decor(p)}<div class="etq-boite"><div class="etq etq--${p.ton}" style="--len:${Math.max(p.nom.length, 5)}">${mono}
      <span class="v"><i>${esc(p.nom)}</i></span><span class="u">${esc((p.univers || []).join(", "))}</span><span class="m"><span data-ml>${ml}</span> ml</span></div></div></div>`;
  }
  function visuel(p, src, ml, attr = 'loading="lazy"') {
    return src ? `<img src="${esc(src)}" alt="Flacon ${esc(p.nom)}" data-parfum="${esc(p.id)}" ${attr} decoding="async">`
               : `<div aria-hidden="true">${etiquette(p, ml)}</div>`;
  }
  // Une image absente laisse place à l'étiquette ou au motif de la maison.
  document.addEventListener("error", e => {
    const el = e.target;
    if (el.tagName !== "IMG" || el.dataset.repli) return;
    el.dataset.repli = 1;
    if ("decor" in el.dataset) return el.remove();
    const p = el.dataset.parfum && trouver(el.dataset.parfum);
    const d = document.createElement("div");
    if (p) d.innerHTML = etiquette(p, D.formatParDefaut);
    else { d.className = "vide"; d.style.cssText = "position:absolute;inset:0"; d.innerHTML = mono; }
    el.replaceWith(d);
  }, true);

  /* ---------- Médias ---------- */
  function media(b, { parallaxe = true, prioritaire = false } = {}) {
    const portrait = b.imageMobile ? `<source media="(max-width: 760px)" srcset="${esc(b.imageMobile)}">` : "";
    const img = b.image ? `<picture>${portrait}<img src="${esc(b.image)}" alt="" ${prioritaire ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></picture>`
                        : `<div class="vide">${mono}</div>`;
    const vid = b.video ? `<video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="${esc(b.video)}" data-mobile="${esc(b.videoMobile || b.video)}"></video>` : "";
    return `<div class="media">${parallaxe ? `<div class="px">${img}${vid}</div>` : img + vid}</div>`;
  }
  const boutonPause = b => b.video && !calme.matches && !eco
    ? `<button class="pause" type="button" aria-pressed="false" aria-label="Mettre la vidéo en pause"><svg class="p1" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1h3v12H2zM9 1h3v12H9z"/></svg><svg class="p2" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1l11 6-11 6z"/></svg></button>` : "";

  /* ---------- Cartes ---------- */
  function carte(p, { large, haute, detail } = {}) {
    const src = (large || haute) ? (p.vedette || p.image) : p.image;
    return `<button type="button" class="carte ${large || haute ? "large" : ""} ${haute ? "haute" : ""}" data-fiche="${esc(p.id)}" aria-haspopup="dialog">
      <span class="vue">${visuel(p, src, D.formatParDefaut)}</span>
      <span class="nom">${esc(p.nom)}</span>
      ${p.titre ? `<span class="titre">${esc(p.titre)}</span>` : ""}
      ${detail && p.accroche ? `<span class="accroche">« ${esc(p.accroche)} »</span>` : ""}
      <span class="uni">${esc((p.univers || []).join(" • "))}</span>
      ${PRIX ? `<span class="prix">Dès ${prixMin} DH</span>` : ""}</button>`;
  }

  /* ---------- Rendu ---------- */
  const B = D.bannieres;
  $("#entete").innerHTML = `
    <a class="marque" href="#accueil"><img src="${esc(D.marque.logo)}" alt="" width="50" height="50"><span>${esc(D.marque.nom)}</span></a>
    <nav id="menu" aria-label="Menu principal"><ul>${D.menu.map(m => `<li><a href="${esc(m.cible)}">${esc(m.texte)}</a></li>`).join("")}</ul></nav>
    ${CMD ? `<button type="button" class="cmd" data-panier aria-haspopup="dialog">Panier<span class="nb" data-nb hidden></span></button>` : ""}
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu"><i></i><i></i></button>`;

  const [s1, s2] = D.marque.slogan.split(/,\s*/);
  $("#accueil").innerHTML = `${media(B.accueil, { parallaxe: false, prioritaire: true })}
    <p class="senteur">${esc(D.marque.signature)}</p>
    <div class="dedans"><h1 aria-label="${esc(D.marque.slogan)}"><span aria-hidden="true"><i style="font-style:normal">${esc(s1)}${s2 ? "," : ""}</i></span>${s2 ? `<span aria-hidden="true"><em>${esc(s2)}</em></span>` : ""}</h1>
      <div class="actions"><a class="btn" href="${esc(B.accueil.bouton1.lien)}">${esc(B.accueil.bouton1.texte)}</a>
      ${CMD ? `<a class="btn btn--voile" href="${wa(D.messages.general)}" ${choix} ${ext}>${esc(B.accueil.bouton2.texte)}</a>` : `<a class="btn btn--voile" href="${esc(B.accueil.boutonCatalogue.lien)}">${esc(B.accueil.boutonCatalogue.texte)}</a>`}</div></div>${boutonPause(B.accueil)}`;

  const U = D.univers;
  $("#univers").innerHTML = `<div class="film"><div class="fixe">${media(B.univers, { parallaxe: false })}${boutonPause(B.univers)}</div>
      <div class="recit"><div><h2 id="t-univers" class="rev">${esc(U.titre)}</h2></div>${U.textes.map(t => `<div><p class="rev">${esc(t)}</p></div>`).join("")}</div></div>
    <div class="mission"><div class="enonce rev"><h3>${esc(U.missionTitre)}</h3><p>${esc(U.mission)}</p></div>
      <div class="valeurs rev"><h3>${esc(U.valeursTitre)}</h3><dl>${U.valeurs.map(v => `<div><dt>${esc(v.nom)}</dt><dd>${esc(v.texte)}</dd></div>`).join("")}</dl></div></div>`;

  if ((U.planche || []).length) $("#univers").insertAdjacentHTML("beforeend", `<div class="planche" aria-hidden="true">${U.planche.map(i => `<div class="rev"><div class="media"><div class="px"><img src="${esc(i)}" alt="" loading="lazy" decoding="async"></div></div></div>`).join("")}</div>`);

  $("#noms").innerHTML = `<div class="decors" aria-hidden="true"><div>${D.noms.liste.map(n => n.fond ? `<picture>${n.fondLarge ? `<source media="(min-width: 761px)" srcset="${esc(n.fondLarge)}">` : ""}<img src="${esc(n.fond)}" alt="" loading="lazy" decoding="async" data-decor data-mot="${esc(n.mot)}"></picture>` : "").join("")}</div></div><div class="frise" aria-hidden="true"></div><h2 id="t-noms" class="rev">${esc(D.noms.titre)}</h2><ul>${D.noms.liste.map(n => {
    const c = `<span class="mot">${esc(n.mot)}</span><span class="sens">${esc(n.sens)}</span>`;
    return `<li data-mot="${esc(n.mot)}">${n.parfum ? `<button type="button" class="rang" data-fiche="${esc(n.parfum)}" aria-haspopup="dialog">${c}</button>` : `<a class="rang" href="${esc(n.lien)}">${c}</a>`}</li>`;
  }).join("")}</ul>`;

  $("#creations").innerHTML = `<div class="tete"><h2 id="t-creations" class="rev">${esc(D.creations.titre)}</h2><div class="rev">${D.creations.textes.map(t => `<p class="corps">${esc(t)}</p>`).join("")}</div></div>
    <div class="onglets" role="tablist" aria-label="Créations signature">${Object.entries(GENRES).map(([g, n], i) => `<button role="tab" type="button" id="o-${g}" aria-controls="panneau" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-genre="${g}">${n}</button>`).join("")}</div>
    <div class="grille" id="panneau" role="tabpanel" tabindex="-1"></div>`;
  function montrerGenre(g) {
    $$(".onglets button").forEach(b => { const a = b.dataset.genre === g; b.setAttribute("aria-selected", a); b.tabIndex = a ? 0 : -1; });
    const l = parfums.filter(p => p.origine === "Création signature" && p.genre === g);
    const impair = l.length % 4 === 1;   // 5 parfums : grande carte sur deux rangées
    $("#panneau").setAttribute("aria-labelledby", "o-" + g);
    $("#panneau").innerHTML = l.map(p => carte(p, { large: !!p.vedette, haute: !!p.vedette && impair })).join("");
  }
  montrerGenre("lui");
  $(".onglets").addEventListener("click", e => { const b = e.target.closest("[data-genre]"); if (b) montrerGenre(b.dataset.genre); });
  $(".onglets").addEventListener("keydown", e => {
    const t = $$(".onglets button"), i = t.indexOf(document.activeElement);
    const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: t.length - 1 }[e.key];
    if (j === undefined || i < 0) return;
    e.preventDefault(); const c = t[(j + t.length) % t.length]; montrerGenre(c.dataset.genre); c.focus();
  });

  const banniere = (b, id, phrase) => `<div class="banniere">${media(b)}<div class="dedans">
      <h2 id="${id}" class="${phrase ? "phrase" : ""}">${esc(b.titre)}</h2>${b.sousTitre ? `<p class="sous">${esc(b.sousTitre)}</p>` : ""}
      <a class="btn btn--clair" href="${esc(b.bouton.lien)}">${esc(b.bouton.texte)}</a></div>${boutonPause(b)}</div>`;
  const saison = (c, id) => `<p class="intro rev">${esc(c.texte)}</p><ul class="trio">${c.parfums.map(p => `<li class="rev">${carte(trouver(p.id), { detail: true })}<p class="txt">${esc(p.description)}</p></li>`).join("")}</ul>`;
  $("#presence").innerHTML = banniere(B.presence, "t-presence") + `<div class="saison" id="presence-parfums">${saison(D.collections.presence)}</div>`;

  const P = D.promo, jour = new Date(), iso = `${jour.getFullYear()}-${String(jour.getMonth() + 1).padStart(2, "0")}-${String(jour.getDate()).padStart(2, "0")}`;
  const promoActive = P && PRIX && iso >= P.debut && iso <= P.fin;
  const promo = !promoActive ? "" : `<div class="promo rev"><div><h3>${esc(P.titre)}</h3><p class="dates">${esc(P.dates)}</p></div>
    <div class="offres">${P.offres.map(o => `<div class="offre"><p class="somme">${o.prix}<small>DH</small></p><ul>${o.lignes.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
      ${CMD ? `<a class="btn btn--clair" href="${wa(remplir(D.messages.offre, { offre: o.lignes.join(" + "), prix: o.prix }))}" ${choix} data-recap="Promo Zawadi, ${o.prix} DH" ${ext} aria-label="Commander l’offre à ${o.prix} DH sur WhatsApp">Commander</a>` : ""}</div>`).join("")}</div></div>`;
  $("#zawadi").innerHTML = banniere(B.zawadi, "t-zawadi") + `<div class="saison" id="zawadi-parfums">${saison(D.collections.zawadi)}${promo}</div>`;

  /* ---------- Parfums de maisons ---------- */
  const M = D.maisons, etat = { q: "", genre: "", maison: "", famille: "", tout: false }, APERCU = 14;
  const listeMaisons = [...new Set(maisons.map(p => p.maison).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  const famillesPresentes = FAMILLES.map(f => f[0]).filter(f => maisons.some(p => p.familles.includes(f)));
  $("#maisons").innerHTML = banniere(B.maisons, "t-maisons-b", true) + `<div class="index" id="maisons-liste">
    <div class="tete"><h2 id="t-maisons" class="rev">${esc(M.titre)}</h2><p class="corps rev">${esc(M.texte)}</p></div>
    <form class="outils" role="search" onsubmit="return false"><div class="ligne">
      <label class="champ"><span>Rechercher</span><input type="search" id="q" placeholder="Un parfum, une maison, une note" autocomplete="off"></label>
      <label class="champ"><span>Pour qui</span><select id="f-genre"><option value="">Tous</option>${Object.entries(GENRES).map(([g, n]) => `<option value="${g}">${n}</option>`).join("")}</select></label>
      <label class="champ"><span>Maison</span><select id="f-maison"><option value="">Toutes les maisons</option>${listeMaisons.map(m => `<option>${esc(m)}</option>`).join("")}</select></label></div>
      <div class="puces" role="group" aria-label="Univers olfactif">${famillesPresentes.map(f => `<button type="button" aria-pressed="false" data-famille="${f}">${f}</button>`).join("")}</div></form>
    <div class="compte"><span id="compte" role="status"></span><button type="button" class="lien" id="effacer" hidden>Effacer les filtres</button></div>
    <ul class="registre" id="registre"></ul><button type="button" class="btn btn--foret plus" id="plus"></button>
    <p class="note">${esc(M.note)}</p></div>`;
  function filtrer() {
    const mots = sansAccent(etat.q).split(/\s+/).filter(Boolean);
    const r = maisons.filter(p => (!etat.genre || p.genre === etat.genre) && (!etat.maison || p.maison === etat.maison) && (!etat.famille || p.familles.includes(etat.famille)) &&
      mots.every(m => sansAccent([p.nom, p.maison, p.description, p.accords, toutesNotes(p)].join(" ")).includes(m)));
    const filtre = !!(mots.length || etat.genre || etat.maison || etat.famille);
    const vus = filtre || etat.tout ? r : r.slice(0, APERCU);
    $("#compte").textContent = r.length ? `${r.length} parfum${r.length > 1 ? "s" : ""}` : "";
    $("#effacer").hidden = !filtre;
    $("#plus").hidden = vus.length === r.length; $("#plus").textContent = `Voir les ${r.length} parfums`;
    $("#registre").innerHTML = vus.map(p => `<li><button type="button" data-fiche="${esc(p.id)}" aria-haspopup="dialog"><b>${esc(p.nom)}</b>${p.maison ? `<span class="ma">${esc(p.maison)}</span>` : ""}<span class="fa">${esc(p.familles.slice(0, 3).join(", "))}</span>${apercuNotes(p) ? `<span class="no">${esc(apercuNotes(p))}</span>` : ""}</button></li>`).join("")
      || `<li class="rien">Aucun parfum ne correspond. Essayez un autre mot${CMD ? ", ou écrivez-nous : nous vous conseillerons" : ""}.</li>`;
  }
  filtrer();
  $("#q").addEventListener("input", e => { etat.q = e.target.value; filtrer(); });
  $("#f-genre").addEventListener("change", e => { etat.genre = e.target.value; filtrer(); });
  $("#f-maison").addEventListener("change", e => { etat.maison = e.target.value; filtrer(); });
  $(".puces").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    etat.famille = etat.famille === b.dataset.famille ? "" : b.dataset.famille;
    $$(".puces button").forEach(x => x.setAttribute("aria-pressed", x.dataset.famille === etat.famille)); filtrer();
  });
  $("#effacer").addEventListener("click", () => {
    Object.assign(etat, { q: "", genre: "", maison: "", famille: "" });
    $("#q").value = $("#f-genre").value = $("#f-maison").value = "";
    $$(".puces button").forEach(x => x.setAttribute("aria-pressed", false)); filtrer(); $("#q").focus();
  });
  $("#plus").addEventListener("click", () => { etat.tout = true; filtrer(); $$("#registre button")[APERCU]?.focus({ preventScroll: true }); });

  /* ---------- Actualités ---------- */
  const A = D.actualites.affiches, cols = [];
  A.forEach((a, i) => (cols[Math.floor(i * Math.min(4, A.length) / A.length)] ??= []).push([a, i]));
  $("#actualites").innerHTML = `<h2 id="t-actualites" class="rev">${esc(D.actualites.titre)}</h2><div class="murs">${cols.map(c => `<div class="col">${c.map(([a, i]) => `
    <button type="button" class="affiche" data-affiche="${i}" aria-haspopup="dialog"><span class="cadre" style="--r:${a.ratio || 0.8};display:block"><img src="${esc(a.vignette || a.image)}" alt="" loading="lazy" decoding="async">
    ${a.video ? '<span class="lire"><svg viewBox="0 0 11 12" aria-hidden="true"><path d="M0 0l11 6-11 6z"/></svg>Voir le film</span>' : ""}</span><b>${esc(a.titre)}</b><span class="leg">${esc(a.texte)}</span></button>`).join("")}</div>`).join("")}</div>`;

  /* ---------- Recrutement, communauté, commande, pied ---------- */
  const R = B.recrutement;
  $("#recrutement").innerHTML = `<div class="visuel"><img src="${esc(R.image)}" alt="Un flacon Ivresse d’Ambre posé sur un fauteuil vert, dans un bureau KGROUP PARFUMERY" loading="lazy" data-px></div>
    <div class="dedans"><h2 id="t-recrutement" class="rev">${esc(R.titre)}</h2><p class="corps rev">${esc(R.texte)}</p>
    <ul class="villes rev" aria-label="Villes concernées">${R.villes.map(v => `<li>${esc(v)}</li>`).join("")}</ul>
    <a class="btn" href="${esc(D.liens.recrutement)}" ${ext}>${esc(R.bouton.texte)}</a></div>`;

  const C = B.chaine;
  $("#communaute").innerHTML = `<div class="film-v">${media(C, { parallaxe: false })}${boutonPause(C)}</div><div class="dedans"><h2 id="t-communaute" class="rev">${esc(C.titre)}</h2>
    <a class="btn btn--foret" href="${esc(D.liens.chaine)}" ${ext}>${esc(C.bouton.texte)}</a>
    <div class="insta"><span>Sur Instagram</span><a href="${esc(D.liens.instagram)}" ${ext}>@${esc(D.liens.compte)}</a><span>Aussi sur Facebook et TikTok : ${esc(D.liens.compte)}</span></div></div>`;

  const K = D.commander, E = D.engagements;
  if (!CMD) $("#commander").setAttribute("aria-labelledby", "t-engage");
  $("#commander").innerHTML = `${!CMD ? "" : `<div class="deux"><div class="colle"><h2 id="t-commander" class="rev">${esc(K.titre)}</h2><p class="corps">${esc(K.texte)}</p>
      <a class="btn" href="${wa(D.messages.general)}" ${choix} ${ext}>Commander sur WhatsApp</a></div>
      <ol class="etapes">${K.etapes.map(e => `<li><h3>${esc(e.nom)}</h3><p>${esc(e.texte)}</p></li>`).join("")}</ol></div>`}
    <div class="engage"><figure class="rev"><img src="${esc(E.image)}" alt="${esc(E.imageTexte || "")}" loading="lazy"></figure><div><h2 id="t-engage" class="rev">${esc(E.titre)}</h2><p style="margin-top:1rem">${esc(E.texte)}</p>
      <dl>${E.liste.map(e => `<div><dt>${esc(e.nom)}</dt><dd>${esc(e.texte)}</dd></div>`).join("")}</dl><p class="fin">${esc(E.conclusion)}</p></div></div>`;

  const T = D.contact;
  $("#contact").innerHTML = `<div class="appel">${media(T)}<div class="dedans"><h2>${esc(T.titre)}</h2><p class="corps">${esc(CMD ? T.texte : V.message)}</p>
      ${CMD ? `<a class="tel" href="tel:+${esc(D.liens.whatsapp)}">${esc(D.liens.telephone)}</a><a class="btn" href="${wa(D.messages.general)}" ${ext}>Écrire sur WhatsApp</a>` : `<a class="btn" href="#creations">${esc(B.accueil.bouton1.texte)}</a>`}</div></div>
    <div class="frise" aria-hidden="true"></div>
    <div class="bas"><img src="${esc(D.marque.logo)}" alt="KGROUP PARFUMERY" width="88" height="88" loading="lazy"><p class="sig">${esc(D.marque.signature)}</p>
      <ul><li><a href="${esc(D.liens.instagram)}" ${ext}>Instagram</a></li><li><a href="${esc(D.liens.chaine)}" ${ext}>Chaîne WhatsApp</a></li><li><a href="${esc(D.liens.recrutement)}" ${ext}>Recrutement</a></li><li><a href="#accueil">Haut de page</a></li></ul></div>`;

  /* ---------- Fiche parfum ---------- */
  const fiche = $("#fiche");
  function ouvrirFiche(id) {
    const p = trouver(id); if (!p) return;
    const uni = p.univers || p.familles || [];
    const depart = D.formats.find(f => f.ml === D.formatParDefaut) || D.formats[0];
    const de = p.ton === "maison" ? [p.maison, GENRES[p.genre]] : [p.origine, GENRES[p.genre]];
    fiche.innerHTML = `<div class="fermer"><button type="button" data-fermer aria-label="Fermer la fiche">${croix}</button></div><div class="grille-f">
      <div class="vue">${visuel(p, p.image, depart.ml, "")}</div>
      <div class="infos"><div><h2 id="f-nom" tabindex="-1">${esc(p.nom)}</h2>${p.titre ? `<p class="titre">${esc(p.titre)}</p>` : ""}</div>
        <p class="de">${esc(de.filter(Boolean).join(", "))}</p>
        ${p.accroche ? `<p class="titre">« ${esc(p.accroche)} »</p>` : ""}
        ${p.description ? `<p>${esc(p.description)}</p>` : ""}
        ${uni.length ? `<p class="uni"><strong>Univers olfactif</strong> ${esc(uni.join(" • "))}</p>` : ""}
        ${profil(p)}
        <fieldset><legend>${CMD ? "Choisissez votre format" : PRIX ? "Prix selon le format" : "Formats disponibles"}</legend><div class="formats">${D.formats.map(f => `<label><input type="radio" name="format" value="${f.ml}" ${f === depart ? "checked" : ""}><span>${f.ml} ml</span></label>`).join("")}</div></fieldset>
        ${CMD ? `<div class="quantite"><label for="f-qte">Quantité</label><div class="pas-qte"><button type="button" data-qte="-1" aria-label="Diminuer la quantité">−</button><input id="f-qte" type="number" inputmode="numeric" min="1" max="${QMAX}" step="1" value="1"><button type="button" data-qte="1" aria-label="Augmenter la quantité">+</button></div>${PRIX ? `<span class="unite" data-unite></span>` : ""}</div>` : ""}
        <div class="achat">${PRIX ? `<p class="somme" aria-live="polite"><span data-prix></span> <small>DH</small></p>` : ""}${CMD ? `<button type="button" class="btn" data-ajouter>Ajouter au panier</button>` : `<p class="conseil">${esc(V.message)}</p>`}</div>${CMD ? `<p class="direct"><a class="lien" data-commander ${choix} ${ext}>Commander uniquement ce parfum</a></p>` : ""}</div></div>`;
    const qte = $("#f-qte", fiche);
    const lireQte = () => qte ? Math.min(QMAX, Math.max(1, Math.floor(+qte.value) || 1)) : 1;
    const maj = () => {
      const f = D.formats.find(x => x.ml === +fiche.querySelector("input:checked").value);
      const q = lireQte(), total = nombre(f.prix * q);
      if (PRIX) $("[data-prix]", fiche).textContent = total;
      if (qte) {
        $('[data-qte="-1"]', fiche).disabled = q <= 1; $('[data-qte="1"]', fiche).disabled = q >= QMAX;
        if (PRIX) $("[data-unite]", fiche).textContent = q > 1 ? `${q} × ${f.prix} DH` : "";
      }
      $$("[data-ml]", fiche).forEach(x => x.textContent = f.ml);
      const a = $("[data-commander]", fiche); if (!a) return;
      a.href = wa(remplir(D.messages.parfum, { parfum: nomComplet(p), format: f.ml, prix: f.prix, quantite: q, total }));
      a.dataset.recap = `${q} × ${p.nom}, ${f.ml} ml${PRIX ? `, ${total} DH` : ""}`;
      a.setAttribute("aria-label", `Commander ${q} × ${p.nom}, ${f.ml} ml, ${total} DH sur WhatsApp`);
    };
    $(".formats", fiche).addEventListener("change", maj); maj();
    if (qte) {
      $("[data-ajouter]", fiche).addEventListener("click", () => {
        ajouter(p.id, +fiche.querySelector("input:checked").value, lireQte());
        fiche.close(); ouvrirPanier();
      });
      qte.addEventListener("input", maj);
      qte.addEventListener("change", () => { qte.value = lireQte(); maj(); });
      $$("[data-qte]", fiche).forEach(b => b.addEventListener("click", () => { qte.value = Math.min(QMAX, Math.max(1, lireQte() + +b.dataset.qte)); maj(); }));
    }
    fiche.showModal(); fiche.scrollTop = 0; $("#f-nom", fiche).focus({ preventScroll: true });
    document.body.classList.add("fige");
    history.replaceState(null, "", "#parfum-" + id);
  }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-panier]")) return ouvrirPanier();
    const f = e.target.closest("[data-fiche]"); if (f) return ouvrirFiche(f.dataset.fiche);
    const a = e.target.closest("[data-affiche]"); if (a) return ouvrirAffiche(+a.dataset.affiche);
    if (e.target.closest("[data-fermer]") || e.target === fiche || e.target === panier || e.target === contacts) e.target.closest("dialog").close();
  });
  const liberer = () => document.body.classList.toggle("fige", !!$("dialog[open]"));
  fiche.addEventListener("close", () => { liberer(); history.replaceState(null, "", location.pathname + location.search); });

  /* ---------- Panier : gardé sur l'appareil, prix toujours relus dans site-data.js ---------- */
  const panier = $("#panier"), CLE = "kgroup-panier";
  const formatDe = ml => D.formats.find(f => f.ml === ml);
  const borne = n => Math.min(QMAX, Math.max(1, Math.floor(+n) || 1));
  function lirePanier() {
    try {
      const l = JSON.parse(localStorage.getItem(CLE));
      return Array.isArray(l) ? l.filter(x => x && trouver(x.id) && formatDe(x.ml)).map(x => ({ id: x.id, ml: x.ml, q: borne(x.q) })) : [];
    } catch { return []; }
  }
  let lignes = CMD ? lirePanier() : [];
  const sousTotal = l => formatDe(l.ml).prix * l.q;
  const totalPanier = () => lignes.reduce((s, l) => s + sousTotal(l), 0);
  function ajouter(id, ml, q) {
    const l = lignes.find(x => x.id === id && x.ml === ml);
    if (l) l.q = borne(l.q + q); else lignes.push({ id, ml, q });
    noter();
  }
  function noter() {
    try { localStorage.setItem(CLE, JSON.stringify(lignes)); } catch {}
    compter();
  }
  function compter() {
    const n = lignes.reduce((s, l) => s + l.q, 0), nb = $("[data-nb]"); if (!nb) return;
    nb.hidden = !n; nb.textContent = n;
    nb.parentElement.setAttribute("aria-label", n ? `Panier, ${n} article${n > 1 ? "s" : ""}` : "Panier vide");
  }
  // Met à jour les montants sans reconstruire la liste : le champ en cours garde le curseur.
  function chiffrer() {
    $$("[data-ligne]", panier).forEach((li, i) => {
      const l = lignes[i];
      $('[data-pas-panier="-1"]', li).disabled = l.q <= 1; $('[data-pas-panier="1"]', li).disabled = l.q >= QMAX;
      if (PRIX) $("[data-sous]", li).textContent = nombre(sousTotal(l)) + " DH";
    });
    if (PRIX) $("[data-total]", panier).textContent = nombre(totalPanier());
    const n = lignes.reduce((s, l) => s + l.q, 0);
    $("[data-envoyer]", panier).dataset.recap = `${n} article${n > 1 ? "s" : ""}${PRIX ? `, ${nombre(totalPanier())} DH` : ""}`;
    $("[data-envoyer]", panier).href = wa(remplir(D.messages.panier, {
      total: nombre(totalPanier()),
      lignes: lignes.map((l, i) => remplir(D.messages.lignePanier, { numero: i + 1, parfum: nomComplet(trouver(l.id)), format: l.ml, quantite: l.q, prix: formatDe(l.ml).prix, sousTotal: nombre(sousTotal(l)) })).join("\n\n")
    }));
  }
  function peindrePanier() {
    const tete = `<div class="tete"><h2 id="t-panier" tabindex="-1">Votre panier</h2><button type="button" class="x" data-fermer aria-label="Fermer le panier">${croix}</button></div>`;
    if (!lignes.length) {
      panier.innerHTML = tete + `<div class="panier-vide"><p>Votre panier est vide. Choisissez un parfum, un format et une quantité pour commencer.</p><a class="btn" href="#creations" data-fermer>${esc(B.accueil.bouton1.texte)}</a></div>`;
      return;
    }
    panier.innerHTML = tete + `<ul class="choix-p">${lignes.map(l => {
      const p = trouver(l.id), nom = esc(p.nom);
      return `<li data-ligne><div class="qui"><b>${nom}</b><span>${esc([p.ton === "maison" ? p.maison : p.origine, l.ml + " ml"].filter(Boolean).join(", "))}</span></div>
        ${PRIX ? '<p class="sous" data-sous></p>' : ""}
        <div class="pas-qte"><button type="button" data-pas-panier="-1" aria-label="Diminuer la quantité de ${nom}">−</button><input type="number" inputmode="numeric" min="1" max="${QMAX}" step="1" value="${l.q}" aria-label="Quantité de ${nom}, ${l.ml} ml"><button type="button" data-pas-panier="1" aria-label="Augmenter la quantité de ${nom}">+</button></div>
        <button type="button" class="lien" data-retirer aria-label="Retirer ${nom}, ${l.ml} ml">Retirer</button></li>`; }).join("")}</ul>
      <div class="bilan">${PRIX ? '<p class="total" aria-live="polite"><span>Total</span><b><span data-total></span> <small>DH</small></b></p>' : ""}
        <a class="btn" data-envoyer ${choix} ${ext}>Commander sur WhatsApp</a>
        <div class="suite"><button type="button" class="lien" data-fermer>Ajouter un autre parfum</button><button type="button" class="lien" data-vider>Vider le panier</button></div></div>`;
    chiffrer();
  }
  function ouvrirPanier() {
    menu(false); peindrePanier();
    if (!panier.open) panier.showModal();
    document.body.classList.add("fige"); $("#t-panier").focus({ preventScroll: true });
  }
  const rang = el => $$("[data-ligne]", panier).indexOf(el.closest("[data-ligne]"));
  panier.addEventListener("click", e => {
    const b = e.target.closest("[data-pas-panier]");
    if (b) {
      const l = lignes[rang(b)]; l.q = borne(l.q + +b.dataset.pasPanier);
      $("input", b.parentElement).value = l.q; noter(); chiffrer();
    } else if (e.target.closest("[data-retirer]")) {
      lignes.splice(rang(e.target), 1); noter(); peindrePanier(); $("#t-panier").focus({ preventScroll: true });
    } else if (e.target.closest("[data-vider]")) {
      lignes = []; noter(); peindrePanier(); $("#t-panier").focus({ preventScroll: true });
    }
  });
  panier.addEventListener("input", e => { lignes[rang(e.target)].q = borne(e.target.value); noter(); chiffrer(); });
  panier.addEventListener("change", e => { e.target.value = lignes[rang(e.target)].q; });
  panier.addEventListener("close", liberer);
  addEventListener("storage", e => { if (CMD && e.key === CLE) { lignes = lirePanier(); compter(); if (panier.open) peindrePanier(); } });
  compter();

  /* ---------- Ville puis commercial, avant l'envoi sur WhatsApp ---------- */
  const contacts = $("#contacts"), CLE_VILLE = "kgroup-ville", AUTRE = "Autre ville";
  const VILLES = [...new Set(EQUIPE.flatMap(c => c.villes))];
  const equipe = EQUIPE.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const lisible = n => /^212\d{9}$/.test(n) ? n.replace(/^212(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, "+212 $1 $2 $3 $4 $5") : "+" + n.replace(/(\d{3})(?=\d)/g, "$1 ");
  const fleche = '<svg viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5"/></svg>';
  const deVille = v => v === AUTRE ? [{ nom: D.marque.nom, whatsapp: D.liens.whatsapp }] : equipe.filter(c => c.villes.includes(v));
  let commande = "";
  function messagePour(c, ville) {
    const m = c.villes ? commande.replace("Bonjour " + D.marque.nom, `Bonjour ${c.nom} (${D.marque.nom})`) : commande;
    return `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(ville === AUTRE ? m : m + "\n\nVille : " + ville)}`;
  }
  function peindreVille(ville) {
    const l = deVille(ville), seul = l.length === 1;
    contacts.classList.add("choisie");
    $$("[data-ville]", contacts).forEach(b => b.setAttribute("aria-pressed", b.dataset.ville === ville));
    $(".gens", contacts).innerHTML = `<button type="button" class="lien retour" data-retour>Changer de ville</button>
      <h3 tabindex="-1">${esc(ville)}</h3>
      <p>${ville === AUTRE ? "Votre commande sera prise en charge directement par notre équipe." : seul ? "Votre contact pour cette commande." : "Choisissez la personne à qui confier votre commande."}</p>
      <ul>${l.map((c, i) => `<li style="--i:${i}"><a href="${esc(messagePour(c, ville))}" ${ext} aria-label="Envoyer la commande à ${esc(c.nom)} sur WhatsApp, ${lisible(c.whatsapp)}">
        <span class="sceau" aria-hidden="true">${c.villes ? esc(c.nom[0]) : mono}</span><span class="qui"><b>${esc(c.nom)}</b><span>${lisible(c.whatsapp)}</span></span><span class="aller">Envoyer ${fleche}</span></a></li>`).join("")}</ul>`;
  }
  function ouvrirContacts(lien) {
    commande = new URL(lien.href).searchParams.get("text");
    let ville = null; try { ville = localStorage.getItem(CLE_VILLE); } catch {}
    contacts.classList.remove("choisie");
    contacts.innerHTML = `<button type="button" class="x" data-fermer aria-label="Fermer">${croix}</button>
      <div class="villes"><img src="${esc(D.contact.imageMobile || D.contact.image)}" alt="" decoding="async">
        <div class="haut"><h2 id="t-villes" tabindex="-1">Où êtes-vous&nbsp;?</h2>${lien.dataset.recap ? `<p>${esc(lien.dataset.recap)}</p>` : ""}</div>
        <ul>${[...VILLES, AUTRE].map((v, i) => `<li style="--i:${i}"><button type="button" data-ville="${esc(v)}" aria-pressed="false"><span>${esc(v)}</span>${fleche}</button></li>`).join("")}</ul></div>
      <div class="gens" aria-live="polite"><div class="attente">${mono}<p>Choisissez votre ville pour voir vos contacts KGROUP.</p></div></div>`;
    if (VILLES.includes(ville) || ville === AUTRE) peindreVille(ville);
    contacts.showModal(); document.body.classList.add("fige");
    ($(".gens h3", contacts) || $("#t-villes")).focus({ preventScroll: true });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-choix]"); if (!a) return;
    e.preventDefault(); ouvrirContacts(a);
  });
  contacts.addEventListener("click", e => {
    const b = e.target.closest("[data-ville]");
    if (b) {
      try { localStorage.setItem(CLE_VILLE, b.dataset.ville); } catch {}
      peindreVille(b.dataset.ville); $(".gens", contacts).scrollTop = 0; $(".gens h3", contacts).focus({ preventScroll: true });
    } else if (e.target.closest("[data-retour]")) {
      contacts.classList.remove("choisie"); $("#t-villes").focus({ preventScroll: true });
    }
  });
  contacts.addEventListener("close", liberer);

  /* ---------- Visionneuse ---------- */
  const vis = $("#visionneuse"); let courant = 0;
  function peindre() {
    const a = A[courant], fl = d => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
    vis.innerHTML = `<button type="button" class="x" data-fermer aria-label="Fermer">${croix}</button>
      <div class="scene">${a.video ? `<video src="${esc(a.video)}" poster="${esc(a.image)}" controls playsinline ${calme.matches ? "" : "autoplay"} aria-label="${esc(a.titre)}"></video>` : `<img src="${esc(a.image)}" alt="${esc(a.titre + " : " + a.texte)}">`}</div>
      <div class="barre"><p aria-live="polite"><b>${esc(a.titre)}</b>${esc(a.texte)}</p><button type="button" data-pas="-1" aria-label="Affiche précédente">${fl("M10 2L4 8l6 6")}</button><button type="button" data-pas="1" aria-label="Affiche suivante">${fl("M6 2l6 6-6 6")}</button></div>`;
  }
  const pas = n => { courant = (courant + n + A.length) % A.length; peindre(); $(`[data-pas="${n}"]`, vis).focus(); };
  function ouvrirAffiche(i) { courant = i; peindre(); vis.showModal(); document.body.classList.add("fige"); }
  vis.addEventListener("click", e => { const b = e.target.closest("[data-pas]"); if (b) pas(+b.dataset.pas); else if (e.target.classList.contains("scene")) vis.close(); });
  vis.addEventListener("keydown", e => { if (e.target.tagName === "VIDEO") return; if (e.key === "ArrowRight") pas(1); if (e.key === "ArrowLeft") pas(-1); });
  vis.addEventListener("close", () => { vis.innerHTML = ""; document.body.classList.remove("fige"); });

  /* ---------- Menu ---------- */
  const burger = $(".burger"), nav = $("#menu");
  const menu = o => { nav.classList.toggle("ouvert", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu"); document.body.classList.toggle("fige", o); };
  burger.addEventListener("click", () => menu(burger.getAttribute("aria-expanded") !== "true"));
  $("#entete").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("ouvert")) { menu(false); burger.focus(); } });
  matchMedia("(min-width: 1081px)").addEventListener("change", e => { if (e.matches) menu(false); });

  /* ---------- Vidéos : chargement différé, pause hors écran ---------- */
  if (!calme.matches && !eco) {
    const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) {
        if (!v.src) { v.src = mobile.matches ? v.dataset.mobile : v.dataset.src; v.muted = true; v.addEventListener("playing", () => v.classList.add("joue")); v.addEventListener("error", () => v.classList.remove("joue")); }
        if (!v.dataset.arret) v.play().catch(() => {});
      } else if (v.src) v.pause();
    }), { rootMargin: "150px 0px" });
    $$(".media video").forEach(v => io.observe(v));
    document.addEventListener("click", e => {
      const b = e.target.closest(".pause"); if (!b) return;
      const v = $("video", b.parentElement), stop = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", stop); b.setAttribute("aria-label", stop ? "Reprendre la vidéo" : "Mettre la vidéo en pause");
      if (stop) { v.dataset.arret = 1; v.pause(); } else { delete v.dataset.arret; v.play().catch(() => {}); }
    });
  }

  /* ---------- Défilement ---------- */
  const entete = $("#entete"), px = calme.matches ? [] : $$(".px");
  let attente = false;
  function defile() {
    attente = false;
    entete.classList.toggle("pose", scrollY > innerHeight * .6);
    px.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const t = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      el.style.transform = `translate3d(0,${(-t * r.height * .08).toFixed(1)}px,0)`;
    });
  }
  addEventListener("scroll", () => { if (!attente) { attente = true; requestAnimationFrame(defile); } }, { passive: true });
  addEventListener("resize", defile); defile();

  const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); rev.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rev").forEach(e => rev.observe(e));
  const mots = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("actif", e.isIntersecting);
    if (e.isIntersecting) $$(".decors img").forEach(i => i.classList.toggle("vu", i.dataset.mot === e.target.dataset.mot));
  }), { rootMargin: "-46% 0px -46% 0px" });
  $$(".noms li").forEach(e => mots.observe(e));
  const ici = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a").forEach(a => a.getAttribute("href") === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")); }), { rootMargin: "-50% 0px -50% 0px" });
  $$("main > section").forEach(s => ici.observe(s));

  /* ---------- Liens directs ---------- */
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("parfum-")) ouvrirFiche(h.slice(7));
  else if (h) { const aller = () => document.getElementById(h)?.scrollIntoView({ behavior: "instant" }); aller(); document.fonts?.ready.then(aller); }
})();
