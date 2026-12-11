
(() => {
  const model = window.COMPETENCE_MODEL;
  const main = document.getElementById('main');
  const backBtn = document.getElementById('backBtn');
  const homeBtn = document.getElementById('homeBtn');
  const brandBtn = document.getElementById('brandBtn');
  const progress = document.getElementById('progress');

  const state = { domain: null, competency: null, item: null, simple: false };
  // Vereinfachte Auswahl: eine Facette je Teilkompetenz, Indikatoren aus der Vorlage beobachtbar formuliert.
  const simpleGroups = [["1.1 Selbstreflexion","eigene Ressourcen kennen und nutzen",["analysiert eigene Fehler und nennt alternative Lösungswege.","zieht aus Selbst- und Fremdeinschätzungen Schlüsse und setzt diese um.","beschreibt den eigenen Lernweg rückblickend und beurteilt ihn.","vergleicht eigene Einschätzungen und Beurteilungen mit jenen anderer."]],["1.2 Selbständigkeit","Schulalltag und Lernprozesse zunehmend selbständig bewältigen, Ausdauer entwickeln",["richtet den eigenen Lernplatz ein, organisiert das Lernen, teilt die Zeit ein und macht Pausen.","setzt bei Hindernissen Strategien ein, um eine Aufgabe zu Ende zu führen.","erledigt Hausaufgaben eigenverantwortlich und bereitet sich selbständig auf Lernkontrollen vor."]],["1.3 Eigenständigkeit","Eigene Ziele und Werte reflektieren und verfolgen",["wägt Argumente ab und vertritt einen eigenen Standpunkt.","ändert die eigene Meinung im Gespräch aufgrund neuer Einsichten.","trägt die Argumente für einen Standpunkt verständlich und glaubwürdig vor."]],["2.1 Dialog- und Kooperationsfähigkeit","Sich mit Menschen austauschen, zusammenarbeiten",["arbeitet mit anderen zusammen und plant Gruppenarbeiten mit.","stellt eigene Interessen situationsgerecht zurück oder setzt sie durch."]],["2.2 Konfliktfähigkeit","Konflikte benennen, Lösungsvorschläge suchen, Konflikte lösen",["beschreibt die Sichtweise und Gefühle anderer Menschen und berücksichtigt diese im eigenen Verhalten.","nimmt Kritik an, äussert Kritik angemessen und hinterfragt die eigene Position."]],["2.3 Respektvoller Umgang","Vielfalt als Bereicherung erfahren, Gleichberechtigung mittragen",["benennt herabwürdigende sprachliche Äusserungen als solche.","reagiert auf abwertende Äusserungen anderer.","geht respektvoll mit Menschen um, die unterschiedliche Lernvoraussetzungen mitbringen oder sich hinsichtlich Geschlecht, Hautfarbe, Sprache, sozialer Herkunft, Religion oder Lebensformen unterscheiden."]]];
  const simpleDomains = model.domains.map((d,di)=>({...d, competencies: di===2 ? [] : simpleGroups.slice(di*3,di*3+3).map(([name,facet,indicators])=>({name,items:[{statement:facet,indicators}]}))}));
  const activeDomains = ()=>state.simple ? simpleDomains : model.domains;

  const escapeHtml = (value) => String(value)
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'","&#039;");

  const totalIndicators = (competency) =>
    competency.items.reduce((n, item) => n + item.indicators.length, 0);

  const currentStep = () => state.item !== null ? (state.simple ? 3 : 4) : state.competency !== null ? 3 : state.domain !== null ? 2 : 1;

  function setNav(){
    const step = currentStep();
    backBtn.classList.toggle('hidden', step === 1 && !state.simple);
    homeBtn.classList.toggle('hidden', step === 1);
    progress.classList.toggle('hidden', step === 1);
    progress.style.gridTemplateColumns = `repeat(${state.simple ? 3 : 4},1fr)`;
    [...progress.children].forEach((el, i) => { el.style.display = state.simple && i === 3 ? 'none' : ''; el.classList.toggle('active', i < step); });
  }

  function scrollTop(){
    window.scrollTo({top:0, behavior:'instant'});
  }

  function pathHtml(parts){
    return `<div class="path">${parts.map((p,i) =>
      `${i ? '<i>›</i>' : ''}<b>${escapeHtml(p)}</b>`).join('')}</div>`;
  }

  function renderHome(){
    state.simple = false;
    state.domain = state.competency = state.item = null;
    setNav();
    main.innerHTML = `
      <section class="hero">
        <p class="eyebrow">Kanton Zug · Kompetenzmodell</p>
        <h1>${escapeHtml(model.title)}</h1>
        <p class="lead">${escapeHtml(model.subtitle)}</p>
        <div class="source-card">
          <strong>Kompetenzmodell des Kantons Zug</strong>
          <span>Gemeinsam von Zuger Lehrpersonen erarbeitet und durch das Amt für gemeindliche Schulen begleitet.</span>
        </div>
      </section>
      <div class="grid domains">
        ${model.domains.map((d,i) => {
          const cls = i===0 ? 'personal' : i===1 ? 'social' : 'method';
          const letter = i===0 ? 'P' : i===1 ? 'S' : 'M';
          return `<button class="card domain-card" data-domain="${i}">
            <span class="domain-icon ${cls}">${letter}</span>
            <span class="card-body">
              <span class="card-title">${escapeHtml(d.name)}</span>
              <span class="card-subtitle">${escapeHtml(d.description)}</span>
              <span class="count">${d.competencies.length} Teilkompetenzen</span>
            </span>
            <span class="chevron">›</span>
          </button>`;
        }).join('')}
      </div>
      <section style="margin-top:26px"><h2 style="font-size:19px;margin-bottom:12px">Kompetenzmodell des Kantons Zug vereinfacht</h2>
      <div class="grid domains compact-domains">
        ${simpleDomains.map((d,i)=>`<button class="card domain-card" data-simple-domain="${i}" style="min-height:0;padding:12px;gap:8px;border-radius:15px"><span class="domain-icon ${['personal','social','method'][i]}" style="flex:0 0 34px;width:34px;height:34px;border-radius:11px;font-size:14px">${['P','S','M'][i]}</span><span class="card-body"><span class="card-title" style="font-size:14px">${escapeHtml(d.name)}</span><span class="card-subtitle" style="font-size:12px">${d.competencies.length ? d.competencies.length+' Teilkompetenzen' : 'Noch keine Auswahl vorhanden'}</span></span><span class="chevron">›</span></button>`).join('')}
      </div></section>
      <div class="install-note"><strong>iPhone-Tipp:</strong> In Safari auf «Teilen» und danach «Zum Home-Bildschirm» tippen. Danach öffnet sich die App wie eine normale iPhone-App.</div>
    `;
    main.querySelectorAll('[data-simple-domain]').forEach(btn=>btn.addEventListener('click',()=>{
      state.simple=true; state.domain=Number(btn.dataset.simpleDomain); state.competency=state.item=null; renderCompetencies();
    }));
    main.querySelectorAll('[data-domain]').forEach(btn => btn.addEventListener('click', () => {
      state.domain = Number(btn.dataset.domain);
      state.competency = state.item = null;
      renderCompetencies();
    }));
    scrollTop();
  }

  function renderCompetencies(){
    setNav();
    const domain = activeDomains()[state.domain];
    main.innerHTML = `
      ${pathHtml([domain.name])}
      <section class="hero">
        <p class="eyebrow">Schritt 2 von ${state.simple ? 3 : 4}</p>
        <h2>${escapeHtml(domain.name)}</h2>
        <p class="lead">Wähle eine Teilkompetenz.</p>
      </section>
      ${state.simple ? '<p class="eyebrow">Vereinfachtes Kompetenzmodell</p>' : ''}
      <div class="grid">
        ${!domain.competencies.length ? '<div class="empty">Die vorliegende vereinfachte Auswahl enthält keine methodischen Kompetenzen.</div>' : ''}
        ${domain.competencies.map((c,i) => `<button class="card list-card" data-competency="${i}">
          <span class="card-body">
            <span class="card-title">${escapeHtml(c.name)}</span>
            <span class="card-subtitle">${state.simple ? `1 Bereich · ${totalIndicators(c)} Kompetenzen` : `${c.items.length} ${c.items.length === 1 ? "Facette" : "Facetten"} · ${totalIndicators(c)} Indikatoren`}</span>
          </span>
          <span class="chevron">›</span>
        </button>`).join('')}
      </div>
    `;
    main.querySelectorAll('[data-competency]').forEach(btn => btn.addEventListener('click', () => {
      state.competency = Number(btn.dataset.competency);
      state.item = state.simple ? 0 : null;
      if (state.simple) renderIndicators(); else renderStatements();
    }));
    scrollTop();
  }

  function renderStatements(filter=''){
    setNav();
    const domain = activeDomains()[state.domain];
    const competency = domain.competencies[state.competency];
    const q = filter.trim().toLocaleLowerCase('de-CH');
    const rows = competency.items
      .map((item,i)=>({item,i}))
      .filter(({item}) => !q || item.statement.toLocaleLowerCase('de-CH').includes(q) ||
        item.indicators.some(x => x.toLocaleLowerCase('de-CH').includes(q)));

    main.innerHTML = `
      ${pathHtml([domain.name, competency.name])}
      <section class="hero">
        <p class="eyebrow">Schritt 3 von 4</p>
        <h2>${escapeHtml(competency.name)}</h2>
        <p class="lead">Wähle eine Facette.</p>
      </section>
      <div class="search-wrap">
        <span class="search-icon">⌕</span>
        <input id="search" class="search" type="search" autocomplete="off" placeholder="Facette oder Indikator suchen" value="${escapeHtml(filter)}">
      </div>
      <div class="grid" id="statementList">
        ${rows.length ? rows.map(({item,i}) => `<button class="card statement-card" data-item="${i}">
          <span class="index">${i+1}</span>
          <span class="card-body">
            <span class="card-title">${escapeHtml(item.statement)}</span>
            <span class="count">${item.indicators.length} Indikatoren</span>
          </span>
          <span class="chevron">›</span>
        </button>`).join('') : '<div class="empty">Keine Treffer gefunden.</div>'}
      </div>
    `;

    const search = document.getElementById('search');
    search.addEventListener('input', () => {
      const value = search.value;
      renderStatements(value);
      requestAnimationFrame(() => {
        const el = document.getElementById('search');
        el.focus();
        el.setSelectionRange(value.length, value.length);
      });
    });
    main.querySelectorAll('[data-item]').forEach(btn => btn.addEventListener('click', () => {
      state.item = Number(btn.dataset.item);
      renderIndicators();
    }));
    if (!filter) scrollTop();
  }

  function renderIndicators(){
    setNav();
    const domain = activeDomains()[state.domain];
    const competency = domain.competencies[state.competency];
    const item = competency.items[state.item];
    main.innerHTML = `
      ${pathHtml([domain.name, competency.name])}
      <section class="hero">
        <p class="eyebrow">${state.simple ? 'Schritt 3 von 3 · Kompetenzen' : 'Schritt 4 von 4 · Indikatoren'}</p>
        ${state.simple ? `<p class="eyebrow">Teilkompetenz</p><h2>${escapeHtml(competency.name)}</h2><p class="eyebrow" style="margin-top:16px">Bereich</p>` : ""}
        <h2>${escapeHtml(item.statement)}</h2>
        <span class="summary-badge">${item.indicators.length} ${state.simple ? "Kompetenzen" : "beobachtbare Indikatoren"}</span>
      </section>
      <div class="indicator-box">
        <ol class="indicator-list">
          ${item.indicators.map((x,i)=>`<li><span class="indicator-num">${i+1}</span><span>${escapeHtml(x)}</span></li>`).join('')}
        </ol>
      </div>
    `;
    scrollTop();
  }

  function goBack(){
    if (state.item !== null){
      state.item = null;
      if (state.simple) { state.competency = null; renderCompetencies(); } else renderStatements();
    } else if (state.competency !== null){
      state.competency = null;
      renderCompetencies();
    } else if (state.domain !== null){
      renderHome();
    }
  }

  backBtn.addEventListener('click', goBack);
  homeBtn.addEventListener('click', renderHome);
  brandBtn.addEventListener('click', renderHome);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
  }

  renderHome();
})();
