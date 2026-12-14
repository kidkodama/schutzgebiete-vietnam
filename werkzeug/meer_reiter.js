/* --- Reiter „Meer“: Meeresarten um die Karte, mit giftigen Meerestieren, Verhalten und Erster Hilfe --- */
const MEERFARBE='#0277bd';
const MEERGRUPPEN=[['quallen','Quallen'],['seeschlangen','Seeschlangen'],['korallen','Korallen und Anemonen'],['fische','Fische'],['haie','Haie und Rochen'],['schildkroeten','Meeresschildkröten'],['saeuger','Wale, Delfine und Seekühe'],['stachelhaeuter','Seeigel, Seesterne und Seegurken'],['weichtiere','Tintenfische, Kegelschnecken und Nacktschnecken']];
/* Redaktionelle Einstufung nach den unten genannten Quellen, keine Datenbankangabe */
function meerGift(a){
  if(a.c==='Cubozoa'||a.g==='Physalia'||a.gruppe==='seeschlangen'||a.f==='Conidae'||a.g==='Hapalochlaena'||a.f==='Synanceiidae'||/^Synanceia\b/.test(a.sci)) return [3,'lebensgefährlich'];
  if(/^(Scorpaenidae|Plotosidae|Siganidae|Dasyatidae|Urolophidae|Gymnuridae|Myliobatidae|Aetobatidae|Diadematidae|Acanthasteridae|Toxopneustidae)$/.test(a.f||'')) return [2,'giftige Stacheln'];
  if(a.c==='Scyphozoa') return [2,'nesselt'];
  if(/^(Tetraodontidae|Diodontidae)$/.test(a.f||'')) return [2,'giftig beim Essen'];
  return null;
}
const MEERGEFAHR=[
 {titel:'Quallen',stufe:3,stufeText:'teils lebensgefährlich',
  text:'Würfelquallen (Cubozoa) und die Portugiesische Galeere (Physalia) gehören zu den gefährlichsten Nesseltieren. Ihre Tentakel sind lang und im Wasser kaum zu sehen. Andere Quallen nesseln meist nur schmerzhaft.',
  vorbeugen:['Bei Quallenwarnungen und angespülten Quallen nicht baden.','Beim Schnorcheln einen Lycra- oder Neoprenanzug tragen, er schützt vor den meisten Nesseln.'],
  hilfe:['Raus aus dem Wasser, bei mehreren Stichstellen, Atemnot oder Schwäche: Notruf 115.','Würfelqualle vermutet: mindestens 30 Sekunden Essig darübergießen, dann Tentakel entfernen. Ohne Essig mit Meerwasser spülen, nie mit Süßwasser.','Portugiesische Galeere: kein Essig, Tentakel abspülen, Stelle bis zu 20 Minuten in heißes Wasser (etwa 45 °C) halten.','Bewusstlos und keine Atmung: sofort Wiederbelebung.'],
  hinweis:'Die Essig-Empfehlung ist in der Forschung umstritten: Laborversuche zeigten, dass Essig aus bereits ausgelösten Nesselzellen weiteres Gift freisetzen kann. Die australischen Behörden empfehlen ihn bei Würfelquallen trotzdem weiter.',
  quellen:[['NSW Emergency Care Institute: Venomous marine stings (2024)','https://aci.health.nsw.gov.au/networks/eci/clinical/tools/venomous-marine-stings'],['healthdirect: Sea creature stings','https://healthdirect.gov.au/sea-creature-stings'],['NSW Poisons Information Centre: Marine animals','https://www.poisonsinfo.nsw.gov.au/Frequently-Asked-Questions/Have-I-been-bitten-by-something-poisonous/Marine-Animals.aspx'],['James Cook University 2014: Vinegar may do harm','https://www.jcu.edu.au/news/releases/2014/april/news-and-media1111111111111111111117']]},
 {titel:'Seeschlangen',stufe:3,stufeText:'lebensgefährlich',
  text:'Seeschlangen sind hochgiftige Giftnattern, beißen aber selten. Weltweit trifft es vor allem Fischer, die Netze leeren oder Schlangen greifen. Im Golf von Thailand fangen vietnamesische Tintenfischfischer jedes Jahr rund 225.000 Seeschlangen als Beifang, Bisse sind dort ein Berufsrisiko.',
  vorbeugen:['Seeschlangen nie anfassen, auch nicht am Strand angespülte oder scheinbar tote.','Beim Schnorcheln Abstand halten, sie sind neugierig, aber kaum angriffslustig.'],
  hilfe:['Wie bei Landschlangen: ruhigstellen und sofort ins Krankenhaus, Notruf 115.','Die australischen Leitlinien empfehlen einen Druckverband mit Ruhigstellung.','Bisse schmerzen oft kaum. Muskelschmerzen und Schwäche können Stunden später kommen.'],
  quellen:[['Van Cao u. a.: Sea snake harvest in the Gulf of Thailand (Conservation Biology 2014)','https://digitalcommons.trinity.edu/socanthro_faculty/7'],['Australian Sea Snake Envenoming (Front. Pharmacol. 2022)','https://pmc.ncbi.nlm.nih.gov/articles/PMC8977552'],['NSW Emergency Care Institute: Venomous marine stings (2024)','https://aci.health.nsw.gov.au/networks/eci/clinical/tools/venomous-marine-stings']]},
 {titel:'Steinfische, Rotfeuerfische und Stachelrochen',stufe:3,stufeText:'sehr schmerzhaft, teils gefährlich',
  text:'Steinfische liegen perfekt getarnt auf Riff und Sand, ihre Rückenstacheln spritzen Gift, wenn man darauftritt. Rotfeuerfische sind auffällig gefärbt und stechen nur bei Berührung. Stachelrochen liegen im Sand und schlagen mit dem Schwanzstachel zu, wenn man auf sie tritt.',
  vorbeugen:['Badeschuhe mit fester Sohle tragen, nicht barfuß über Riffe und Felsen gehen.','Im flachen Wasser mit den Füßen schlurfen statt stapfen, das vertreibt Rochen.','Fische nicht anfassen, auch nicht für Fotos.'],
  hilfe:['Wunde mit Wasser spülen, Fremdkörper entfernen.','Stelle in heißes Wasser halten, etwa 45 °C, höchstens 90 Minuten. Die Hitze lindert den Schmerz.','Zum Arzt: Steinfischstiche brauchen oft Gegengift, Rochenwunden infizieren sich leicht.'],
  quellen:[['NSW Poisons Information Centre: Venomous fish','https://www.poisonsinfo.nsw.gov.au/bites-and-stings/venomous-fish'],['healthdirect: Sea creature stings','https://healthdirect.gov.au/sea-creature-stings'],['Sydney Children’s Hospitals: Marine bites and stings','https://www.schn.health.nsw.gov.au/fact-sheets/bites-and-stings']]},
 {titel:'Kegelschnecken und Blaugeringelter Krake',stufe:3,stufeText:'lebensgefährlich',
  text:'Kegelschnecken haben hübsche, kegelförmige Gehäuse und leben in flachem Wasser, an Riffen und im Sand. Sie schießen einen harpunenartigen Zahn mit starkem Gift ab. Der Blaugeringelte Krake ist klein und zeigt leuchtend blaue Ringe, wenn er sich bedroht fühlt.',
  vorbeugen:['Keine Muscheln und Schneckengehäuse aufheben, in denen noch ein Tier sitzt.','Kleine Kraken nie in die Hand nehmen.'],
  hilfe:['Druckverband anlegen und ruhigstellen.','Sofort Notruf 115. Lähmungen und Atemstillstand sind möglich, dann beatmen.'],
  quellen:[['NSW Emergency Care Institute: Venomous marine stings (2024)','https://aci.health.nsw.gov.au/networks/eci/clinical/tools/venomous-marine-stings'],['NSW DPI Fisheries: Marine animal stings and venomous bites','https://www.dpi.nsw.gov.au/dpi/fishing/recreational-fishing/responsible-fishing/fishing-safely/marine-animals-stings-and-venomous-bites']]},
 {titel:'Seeigel und Dornenkronen',stufe:2,stufeText:'schmerzhaft',
  text:'Seeigelstacheln brechen in der Haut ab, bei manchen Arten sind sie giftig. Die Dornenkrone, ein großer Seestern an Korallenriffen, hat giftige Stacheln.',
  vorbeugen:['Badeschuhe tragen, nicht auf dunkle Flecken am Felsen treten.','Nichts am Riff anfassen.'],
  hilfe:['Stelle in heißes Wasser halten, Stacheln entfernen, die sich leicht lösen.','Wunde gründlich reinigen und auf Entzündung achten, bei tiefen Stacheln zum Arzt.'],
  quellen:[['NPS MedicineWise: Managing injuries by venomous sea creatures','https://www.nps.org.au/assets/703485dd688127e1-4ad2bb98f138-1474b14e6e69abbab2d312ce4edce30e39adbcb5249bbce0a827f60b9582.pdf']]}
];
const M={arten:null,el:document.getElementById('a-meer'),cfg:{id:'meer',farbe:MEERFARBE,marke:a=>{const g=meerGift(a);return g?` <span class="gift${g[0]<3?' schwach':''}">${g[1]}</span>`:'';},titel:'Meer'}};
function meerZeile(a){ const zweit=[a.de?a.en:null,a.vi].filter(Boolean).join(' · ');
  return `<div class="va" data-k="${a.k}"><span class="zn">${fmtN(a.n)}</span>${esc(vName(a))} <span class="iucn i-${a.ic}">${a.ic}</span>${M.cfg.marke(a)}<small><i>${esc(a.sci)}</i>${zweit?' · '+esc(zweit):''}</small></div>`; }
function meerGruppe(titel,l,offen){ return `<details${offen?' open':''}><summary>${esc(titel)}<small></small><span>${l.length} Art${l.length===1?'':'en'}</span></summary>${l.map(meerZeile).join('')||'<div class="spin">Keine Nachweise im Ausschnitt.</div>'}</details>`; }
async function meerLaden(){
  if(M.arten) return;
  M.el.innerHTML=`<div class="pad"><h1>Meer: Arten und Gefahren</h1><div class="sub vsub">Liste wird geladen …</div></div>
    <div class="warnung"><b>Notruf in Vietnam: 115.</b> Die Erste-Hilfe-Schritte stammen aus australischen Leitlinien, weil es für Vietnam keine vergleichbaren gibt. Sie sind keine medizinische Beratung. Nach jedem ernsten Stich oder Biss ins Krankenhaus.</div>
    <div class="pad" style="padding-bottom:0"><b style="font-size:13px">Giftig im Meer</b></div><div class="vliste mgefahr"></div>
    <div class="pad" style="padding-bottom:0"><b style="font-size:13px">Nachgewiesene Arten</b><div class="sub">Art antippen für Bild, Text und Fundorte auf der Karte.</div></div>
    <input class="vq" placeholder="Art suchen: deutsch, englisch, vietnamesisch, lateinisch" autocomplete="off">
    <div class="vliste"></div>
    <div class="src" style="padding-top:12px"><p><b>Arten:</b> GBIF, Nachweise im Kartenausschnitt, wöchentlich abgerufen. Die Gruppen sind nach Verwandtschaft gewählt. „Fische“ enthält deshalb auch Süßwasserfische aus Flüssen und Lagunen, „Tintenfische, Kegelschnecken und Nacktschnecken“ nur diese drei Gruppen, nicht alle Meeresschnecken.</p>
    <p><b>Gefahrenstufen</b> sind meine Einordnung nach den genannten Quellen, keine amtliche Einteilung. „Giftig beim Essen“ betrifft Kugel- und Igelfische, deren Gift Tetrodotoxin auch durch Kochen nicht zerstört wird. Fehlt eine Art, heißt das nicht, dass sie hier nicht vorkommt: Quallen und Seeschlangen werden selten gemeldet.</p></div>`;
  M.el.querySelector('.mgefahr').innerHTML=MEERGEFAHR.map(g=>`<details><summary>${esc(g.titel)}<span class="stufe s${g.stufe}">${esc(g.stufeText)}</span><small></small><span></span></summary>
    <div class="gtext">${esc(g.text)}<h4>Vorbeugen</h4><ul>${g.vorbeugen.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>Erste Hilfe</h4><ul>${g.hilfe.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
    ${g.hinweis?`<p style="margin:8px 0 0 0;color:var(--muted)">${esc(g.hinweis)}</p>`:''}<div class="q">Quellen: ${g.quellen.map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</div></div></details>`).join('');
  const sub=M.el.querySelector('.vsub'), host=M.el.querySelector('.vliste:not(.mgefahr)');
  try{ const r=await laden('meer',()=>holeDatei('meer'));
    M.arten=r.daten.arten.filter(a=>!/ spec$/.test(a.sci)).map(a=>({...a,ic:CODE[a.iucn]||'NE'}));
    const zeichne=()=>{ const s=M.el.querySelector('.vq').value.trim().toLowerCase();
      if(s.length>=2){ host.innerHTML=meerGruppe('Treffer',M.arten.filter(a=>[a.de,a.en,a.vi,a.sci,a.f,a.g].some(x=>x&&x.toLowerCase().includes(s))),true); return; }
      const gift=M.arten.filter(a=>meerGift(a)).sort((a,b)=>meerGift(b)[0]-meerGift(a)[0]||b.n-a.n);
      host.innerHTML=meerGruppe(gift.length?'Giftige und gefährliche Arten':'Giftige Arten: keine gemeldet, was nicht heißt, dass es keine gibt',gift,gift.length>0)+MEERGRUPPEN.map(([id,t],i)=>{const l=M.arten.filter(a=>a.gruppe===id);return meerGruppe(t,l,!gift.length&&l.length>0&&MEERGRUPPEN.findIndex(([j])=>M.arten.some(a=>a.gruppe===j))===i);}).join(''); };
    M.el.querySelector('.vq').addEventListener('input',zeichne); zeichne();
    const gef=M.arten.filter(a=>THREAT.includes(a.ic)).length;
    sub.innerHTML=`${VZAHL.format(M.arten.length)} Arten aus Meer und Küste (Fische auch aus Flüssen und Lagunen), davon ${gef} gefährdet (IUCN VU, EN, CR) und ${M.arten.filter(a=>meerGift(a)).length} giftig oder gefährlich. Stand ${esc(r.daten.stand)}.`;
    host.addEventListener('click',async e=>{
      const knopf=e.target.closest('.vk'); if(knopf){ vAufKarte(M.cfg,M.arten.find(a=>a.k===+knopf.dataset.k)); return; }
      const z=e.target.closest('.va'); if(!z) return;
      if(z.nextElementSibling&&z.nextElementSibling.classList.contains('vd')){ z.nextElementSibling.remove(); return; }
      const a=M.arten.find(x=>x.k===+z.dataset.k), box=document.createElement('div'); box.className='vd'; box.textContent='Wird geladen …'; z.after(box);
      const s=await enrich({key:a.k,sci:a.sci,cls:a.c,order:a.o,family:a.f,iucn:a.ic,n:a.n});
      box.innerHTML=spCard({...s,de:a.de||s.de,en:a.en||s.en})+`<button class="vk" data-k="${a.k}">Fundorte auf der Karte zeigen</button>`;
    });
  }catch(e){ sub.textContent='Liste konnte nicht geladen werden ('+e.message+'). Die Gefahrenhinweise oben gelten trotzdem.'; M.arten=null; }
}
