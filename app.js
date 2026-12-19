/* =========================================================
   ALCARTEL CV BUILDER — 100% offline, mobile-first, single file
   ========================================================= */

const STORAGE_KEY = "alcartel_cv_builder_v1";

const ICONS = {
  personal:  '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-4 3.2-6.5 7-6.5s7 2.5 7 6.5"/></svg>',
  profile:   '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  education: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V17c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5"/></svg>',
  certifications: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5.2"/><path d="M9 13.5 7.5 21l4.5-2.4 4.5 2.4-1.5-7.5"/></svg>',
  experience: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',
  skills:    '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.85-4.25 4.15 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.65l5.9-.85L12 3.5Z"/></svg>',
  languages: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.4 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.4-3.6-8.5s1.2-6.1 3.6-8.5Z"/></svg>',
  references:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="8" r="3"/><path d="M2.5 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="8.5" r="2.4"/><path d="M15.5 13.3c2.6.4 4 2.2 4 5.2"/></svg>',
  portfolio: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M9 15l2.2-2.6 1.8 1.8 1.4-1.4L17 15"/></svg>',
  coverLetter:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>'
};

let __igN=0;
const SOCIAL_ICONS = {
  youtube: '<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><rect x="1" y="4.5" width="22" height="15" rx="4.6" fill="#FF0000"/><path d="M9.8 8.8v6.4l5.6-3.2-5.6-3.2Z" fill="#fff"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 21.5v-7.3h2.4l.4-2.9h-2.8V9.5c0-.8.3-1.4 1.5-1.4h1.4V5.5c-.3 0-1.1-.1-2.1-.1-2.2 0-3.7 1.3-3.7 3.800v2.100H8.200v2.900h2.400v7.300h2.900Z"/></svg>',
  get instagram(){ const id="igg"+(++__igN); return '<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><defs><radialGradient id="'+id+'" cx="0.3" cy="1.07" r="1.25"><stop offset="0" stop-color="#FFDD55"/><stop offset=".1" stop-color="#FFDD55"/><stop offset=".5" stop-color="#FF543E"/><stop offset=".6" stop-color="#C837AB"/><stop offset="1" stop-color="#3771C8"/></radialGradient></defs><rect x="1" y="1" width="22" height="22" rx="6.2" fill="url(#'+id+')"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.4" cy="7.7" r="1.05" fill="#fff"/></svg>'; },
  whatsapp: '<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path d="M12 4.6a7.4 7.4 0 0 0-6.4 11.100L4.700 19.300l3.700-.9A7.400 7.400 0 1 0 12 4.600Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.300 8.600c.2-.3.6-.3.800 0l.7 1.300c.1.2.1.4 0 .6l-.4.5c.6 1.100 1.500 2 2.600 2.600l.5-.5c.2-.2.4-.2.600-.1l1.300.7c.3.2.3.600 0 .9-.6.800-1.500 1-2.400.7-2.200-.8-3.800-2.400-4.600-4.500-.2-.8 0-1.600.6-2.200Z" fill="#fff"/></svg>'
};

const SOCIAL_LINKS = {
  youtube:"https://youtube.com/@alcarteldigitalvision?si=viLSiZArY7l2qBgn",
  facebook:"https://www.facebook.com/share/1HUTSthF63/",
  instagram:"https://www.instagram.com/alcarteldigitalvision?igsi=MWVyNDJsaGJ4dHE0aA=="
};

const SECTIONS = [
  {id:"personal", label:"Dados Pessoais", desc:"Nome, contacto e fotografia"},
  {id:"profile", label:"Perfil Profissional", desc:"Resumo do seu percurso"},
  {id:"education", label:"Formação Académica", desc:"Cursos e graus obtidos"},
  {id:"certifications", label:"Certificações", desc:"Cursos e certificados extra"},
  {id:"experience", label:"Experiência Profissional", desc:"Histórico de emprego"},
  {id:"skills", label:"Habilidades", desc:"Habilidades principais"},
  {id:"languages", label:"Idiomas", desc:"Idiomas e nível"},
  {id:"portfolio", label:"Portfólio", desc:"Links dos seus trabalhos e sites", optional:true},
  {id:"references", label:"Referências", desc:"Contactos profissionais", optional:true},
  {id:"coverLetter", label:"Carta de Apresentação", desc:"Carta personalizada para a candidatura", optional:true}
];

SECTIONS.forEach(s=>s.optional=true);
function uid(){return Math.random().toString(36).slice(2,10);}

function defaultState(){
  return {
    personal:{nome:"",profissao:"",telefone:"",telefone2:"",email:"",localizacao:"",dataNascimento:"",nacionalidade:"",linkedin:"",foto:""},
    ui:{version:"A"}, profile:"", education:[], certifications:[], experience:[], skills:[], languages:[], portfolio:[], references:[],
    coverLetter:{cidade:"",data:"",destinatarioEmpresa:"",destinatarioDepartamento:"",assunto:"",corpo:""}
  };
}

let state = loadState();
let currentView = "home";     // home | editor | preview
let activeSection = "personal";
let openForm = null;
let previewMode = "cv";       // cv | letter

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  }catch(e){ return defaultState(); }
}
/* ---------- avisos discretos e confirmação (substituem alert/confirm) ---------- */
let _toastT=null;
function toast(msg,label,fn,ms){
  let t=document.getElementById("toast");
  if(!t){ t=document.createElement("div"); t.id="toast"; t.setAttribute("role","status"); t.setAttribute("aria-live","polite"); document.body.appendChild(t); }
  t.innerHTML=""; const sp=document.createElement("span"); sp.textContent=msg; t.appendChild(sp);
  if(label&&fn){ const b=document.createElement("button"); b.textContent=label; b.onclick=()=>{ t.classList.remove("show"); fn(); }; t.appendChild(b); }
  t.classList.add("show"); clearTimeout(_toastT); _toastT=setTimeout(()=>t.classList.remove("show"), ms||3500);
}
function askConfirm(msg,onYes,yes){
  const o=document.createElement("div"); o.className="cfm-overlay";
  o.innerHTML='<div class="cfm-box" role="dialog" aria-modal="true"><p></p><div class="cfm-btns"><button class="cfm-no">Cancelar</button><button class="cfm-yes"></button></div></div>';
  o.querySelector("p").textContent=msg; o.querySelector(".cfm-yes").textContent=yes||"Eliminar";
  const close=()=>o.remove();
  o.querySelector(".cfm-no").onclick=close; o.onclick=e=>{ if(e.target===o) close(); };
  o.querySelector(".cfm-yes").onclick=()=>{ close(); onYes(); };
  document.body.appendChild(o); o.querySelector(".cfm-no").focus();
}
function exportBackup(){
  const blob=new Blob([JSON.stringify(state)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="CV_Builder_copia_"+new Date().toISOString().slice(0,10)+".json";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  try{ localStorage.setItem("alcartel_bk_ref",String(Date.now())); }catch(e){}
  toast("Cópia guardada nas Transferências.");
}
function backupReminder(){
  try{
    if(!(state.personal&&state.personal.nome)) return;
    const now=Date.now(), ref=+localStorage.getItem("alcartel_bk_ref")||0;
    if(!ref){ localStorage.setItem("alcartel_bk_ref",String(now)); return; }
    if(now-ref>7*864e5){ localStorage.setItem("alcartel_bk_ref",String(now)); toast("Já passou uma semana. Guardar cópia de segurança do CV?","Guardar cópia",exportBackup,10000); }
  }catch(e){}
}
let storageWarned=false;
function saveState(){
  let json; try{ json=JSON.stringify(state); }catch(e){ return false; }
  let ok=true;
  try{ localStorage.setItem(STORAGE_KEY, json); }catch(e){ ok=false; }
  idbSave(json);
  if(!ok && !storageWarned){ storageWarned=true; toast("Armazenamento cheio ou bloqueado. Guarde uma cópia de segurança.","Guardar cópia",exportBackup,9000); }
  return ok;
}
/* cópia de segurança em IndexedDB (2.º local no telemóvel) */
function idbOpen(){ return new Promise((res,rej)=>{ try{ const r=indexedDB.open("alcartel_cv_db",1); r.onupgradeneeded=()=>r.result.createObjectStore("kv"); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }catch(e){ rej(e); } }); }
function idbSave(json){ idbOpen().then(db=>{ const tx=db.transaction("kv","readwrite"); tx.objectStore("kv").put(json,STORAGE_KEY); }).catch(()=>{}); }
function idbLoad(){ return idbOpen().then(db=>new Promise((res)=>{ const r=db.transaction("kv").objectStore("kv").get(STORAGE_KEY); r.onsuccess=()=>res(r.result||null); r.onerror=()=>res(null); })).catch(()=>null); }
let _installEv=null;
window.addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); _installEv=e; });
window.addEventListener("appinstalled",()=>{ _installEv=null; toast("App instalada."); });
function installApp(){
  if(_installEv){ _installEv.prompt(); _installEv.userChoice.finally(()=>{ _installEv=null; }); }
  else toast("No Chrome: menu ⋮ > Instalar aplicação (ou Adicionar ao ecrã inicial).",null,null,6000);
}
function requestPersist(){ if(navigator.storage&&navigator.storage.persist){ return navigator.storage.persist().catch(()=>false); } return Promise.resolve(false); }

/* ---- Logótipo: por link da imagem e por pesquisa ---- */
function setLogo(section,src){
  const prev=document.getElementById(`logoPreview_${section}`), rm=document.getElementById(`logoRemove_${section}`);
  if(!prev) return;
  prev.style.backgroundImage=`url('${String(src).replace(/'/g,"%27")}')`; prev.textContent=""; prev.classList.remove("empty");
  prev.dataset.logo=src; delete prev.dataset.rm;
  if(rm) rm.style.display="";
}
function urlToLogo(url,done){
  const tries=[url,"https://wsrv.nl/?output=png&w=320&url="+encodeURIComponent(url)];
  const next=i=>{
    if(i>=tries.length){
      const im=new Image();
      im.onload=()=>done(url,true);
      im.onerror=()=>done(null);
      im.src=url; return;
    }
    fetch(tries[i],{mode:"cors"}).then(r=>{ if(!r.ok) throw 0; return r.blob(); })
      .then(b=>{ if(!/^image\//.test(b.type)) throw 0; fileToLogo(b,d=>done(d,false)); })
      .catch(()=>next(i+1));
  };
  next(0);
}
async function searchLogos(q){
  const enc=encodeURIComponent, J=u=>fetch(u).then(r=>r.json()).catch(()=>null);
  const base="action=query&format=json&origin=*&generator=search&gsrlimit=";
  const [cm,pt,en]=await Promise.all([
    J(`https://commons.wikimedia.org/w/api.php?${base}8&gsrnamespace=6&gsrsearch=${enc(q+" logo")}&prop=imageinfo&iiprop=url&iiurlwidth=300`),
    J(`https://pt.wikipedia.org/w/api.php?${base}5&gsrsearch=${enc(q)}&prop=pageimages&piprop=thumbnail&pithumbsize=300`),
    J(`https://en.wikipedia.org/w/api.php?${base}5&gsrsearch=${enc(q)}&prop=pageimages&piprop=thumbnail&pithumbsize=300`)
  ]);
  const pages=d=>d&&d.query?Object.values(d.query.pages).sort((a,b)=>a.index-b.index):[];
  const out=[], seen={};
  const add=src=>{ if(src&&!seen[src]&&out.length<9){ seen[src]=1; out.push(src); } };
  pages(cm).forEach(p=>{ const i=p.imageinfo&&p.imageinfo[0]; if(i) add(i.thumburl||i.url); });
  pages(pt).forEach(p=>add(p.thumbnail&&p.thumbnail.source));
  pages(en).forEach(p=>add(p.thumbnail&&p.thumbnail.source));
  return out;
}
document.addEventListener("click",ev=>{
  const t=ev.target.closest&&ev.target.closest("[data-logolink],[data-logosearch],[data-logouse],[data-logopick]"); if(!t) return;
  const sec=t.dataset.logolink||t.dataset.logosearch||t.dataset.logouse||t.dataset.logopick;
  const panel=document.getElementById(`logoPanel_${sec}`); if(!panel) return;
  if(t.dataset.logolink){
    panel.innerHTML=`<div class="lp-row"><input type="url" id="logoUrl_${sec}" placeholder="Cole aqui o link da imagem (https://…)" autocomplete="off"><button type="button" class="btn btn-sm btn-primary" data-logouse="${sec}">Usar</button></div>`;
    const i=document.getElementById(`logoUrl_${sec}`); if(i) i.focus(); return;
  }
  if(t.dataset.logouse){
    const i=document.getElementById(`logoUrl_${sec}`); let u=(i&&i.value||"").trim(); if(!u) return;
    if(!/^https?:\/\//i.test(u)) u="https://"+u;
    toast("A carregar imagem…");
    urlToLogo(u,(r,remote)=>{
      if(!r){ toast("Não foi possível carregar a imagem deste link."); return; }
      setLogo(sec,r); panel.innerHTML="";
      toast(remote?"Imagem guardada como ligação: precisa de Internet para aparecer.":"Logótipo carregado.");
    }); return;
  }
  if(t.dataset.logopick){
    toast("A carregar imagem…");
    urlToLogo(t.dataset.src,(r,remote)=>{
      if(!r){ toast("Não foi possível usar esta imagem."); return; }
      setLogo(sec,r); panel.innerHTML=""; toast("Logótipo carregado.");
    }); return;
  }
  /* pesquisar */
  const inp=document.getElementById(`ff_${sec}_instituicao`), q=(inp&&inp.value||"").trim();
  if(!q){ toast("Escreva primeiro o nome da instituição."); if(inp) inp.focus(); return; }
  const g="https://www.google.com/search?tbm=isch&q="+encodeURIComponent(q+" logo");
  panel.innerHTML=`<div class="lp-msg">A pesquisar “${esc(q)}”…</div>`;
  searchLogos(q).then(list=>{
    const more=`<div class="lp-msg">Não é este? <a href="${g}" target="_blank" rel="noopener">Pesquisar no Google Imagens</a>, copie o endereço da imagem e use <b>Colar link</b>.</div>`;
    if(!list.length){ panel.innerHTML=`<div class="lp-msg">Sem resultados para “${esc(q)}”, ou sem ligação à Internet.</div>`+more; return; }
    panel.innerHTML=`<div class="lp-msg">Toque na imagem para usar:</div><div class="lp-grid">${list.map(u=>`<button type="button" class="lp-item" data-logopick="${sec}" data-src="${u}"><img src="${u}" alt="" loading="lazy"></button>`).join("")}</div>`+more;
  });
});

function fileToLogo(file, cb){
  const reader = new FileReader();
  reader.onerror = () => toast("Não foi possível ler o ficheiro.");
  reader.onload = () => {
    const img = new Image();
    img.onerror = () => toast("Imagem não suportada. Use PNG, JPG ou WebP.");
    img.onload = () => {
      const MAX = 320, k = Math.min(1, MAX/Math.max(img.width,img.height));
      const w = Math.max(1,Math.round(img.width*k)), h = Math.max(1,Math.round(img.height*k));
      const c = document.createElement("canvas"); c.width=w; c.height=h;
      const x = c.getContext("2d"); x.drawImage(img,0,0,w,h);
      let out;
      try{ out = c.toDataURL("image/png"); if(out.length>350000) out = null; }catch(_){ out=null; }
      if(!out){ x.globalCompositeOperation="destination-over"; x.fillStyle="#fff"; x.fillRect(0,0,w,h); out = c.toDataURL("image/jpeg",0.88); }
      cb(out);
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}
function fileToBase64(file, cb){
  const reader = new FileReader();
  reader.onerror = () => toast("Não foi possível ler o ficheiro.");
  reader.onload = () => {
    const src = reader.result;
    if(!/^data:image\/(jpeg|png|webp)/.test(src)){ cb(src); return; }
    const img = new Image();
    img.onload = () => {
      const MAX = 700, k = Math.min(1, MAX/Math.max(img.width,img.height));
      const c = document.createElement("canvas"); c.width=Math.round(img.width*k); c.height=Math.round(img.height*k);
      const x = c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height);
      cb(/png/.test(src) && k===1 && src.length<400000 ? src : c.toDataURL("image/jpeg",0.86));
    };
    img.onerror = () => cb(src);
    img.src = src;
  };
  reader.readAsDataURL(file);
}
function esc(str){
  return String(str==null?"":str).replace(/[&<>"']/g, m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
}

/* ---------------- COMPLETENESS ---------------- */
function isFilled(id){
  if(id==="personal") return !!(state.personal.nome && state.personal.profissao);
  if(id==="profile") return !!state.profile.trim();
  if(id==="skills") return state.skills.length>0;
  if(id==="languages") return state.languages.length>0;
  if(id==="references") return state.references.length>0;
  if(id==="coverLetter") return !!(state.coverLetter && state.coverLetter.corpo && state.coverLetter.corpo.trim());
  return state[id] && state[id].length>0;
}

const ICON_HAMBURGER = '<svg viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>';
const ICON_BACK = '<svg viewBox="0 0 24 24" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5.5 8 12l7 6.5"/></svg>';
const BRAND_ICON_URI = "data:image/webp;base64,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";

/* ---------------- MASTER RENDER ---------------- */
function render(){
  const titleMap = {editor:SECTIONS.find(s=>s.id===activeSection).label, preview:"Pré-visualizar CV", about:"Sobre", privacy:"Privacidade", perms:"Permissões e dados", contacts:"Contactos", cookies:"Cookies", terms:"Termos de Uso"};
  const topbar = document.getElementById("topbar");
  if(currentView==="home"){
    topbar.innerHTML = `
      <div class="topbar-left"><button class="tb-btn" id="tbBrand" aria-label="Sobre a Adivision"><img src="${BRAND_ICON_URI}" alt="Adivision"></button></div>
      <div class="tb-center"><span class="tb-brand">ADIVISION TECH</span><span class="tb-sub">Criador de CV &amp; Carta de Apresentação</span></div>
      <button class="tb-btn" id="tbTips" aria-label="Menu">${ICON_HAMBURGER}</button>`;
  } else {
    topbar.innerHTML = `
      <div class="topbar-left">
        <button class="tb-btn" id="tbLeft" aria-label="Voltar">${ICON_BACK}</button>
      </div>
      <div class="tb-center"><span class="tb-brand">ADIVISION TECH</span><span class="tb-sub">Criador de CV &amp; Carta de Apresentação</span></div>
      <button class="tb-btn" id="tbTips" aria-label="Menu">${ICON_HAMBURGER}</button>`;
  }
  if(document.getElementById("tbLeft")){
    document.getElementById("tbLeft").addEventListener("click", ()=>{ currentView="home"; render(); });
  }
  if(document.getElementById("tbBrand")){
    document.getElementById("tbBrand").addEventListener("click", ()=>{ openFounderSplash(); });
  }
  document.getElementById("tbTips").addEventListener("click", ()=>{ openMenu(); });

  document.querySelectorAll(".nav-btn[data-view]").forEach(b=>{
    b.classList.toggle("active", b.dataset.view===currentView);
  });

  const content = document.getElementById("appContent");
  if(currentView==="home") content.innerHTML = `<div class="view view-home">${renderHomeView()}</div>`;
  else if(currentView==="editor") content.innerHTML = `<div class="view view-editor">${renderEditorView()}</div>`;
  else if(currentView==="about") content.innerHTML = `<div class="view view-info">${renderAboutView()}</div>`;
  else if(currentView==="privacy") content.innerHTML = `<div class="view view-info">${renderPrivacyView()}</div>`;
  else if(currentView==="perms") content.innerHTML = `<div class="view view-info">${renderPermsView()}</div>`;
  else if(currentView==="contacts") content.innerHTML = `<div class="view view-info">${renderContactsView()}</div>`;
  else if(currentView==="cookies") content.innerHTML = `<div class="view view-info">${renderCookiesView()}</div>`;
  else if(currentView==="terms") content.innerHTML = `<div class="view view-info">${renderTermsView()}</div>`;
  else content.innerHTML = `<div class="view view-preview">${renderPreviewView()}</div>`;

  if(currentView==="perms") bindPermsEvents();
  if(currentView==="home") bindHomeEvents();
  else if(currentView==="editor") bindEditorEvents();
  else if(currentView==="preview") bindPreviewEvents();
}

/* ---------------- HOME VIEW ---------------- */
function renderHomeView(){
  const required = SECTIONS;
  const done = required.filter(s=>isFilled(s.id)).length;
  let html = `
  <div class="home-left">
  <img class="home-banner" src="/img/banner-cv-builder.webp" width="1800" height="600" alt="Adivision Tech — Crie o seu Curriculum Vitae de forma simples e profissional" decoding="async" fetchpriority="high" alt="Adivision Tech">
  ${projBar()}
  ${homeActions()}
  </div>
  <div class="home-right">
  <div class="progress-line">Secções preenchidas: <strong>${done}</strong>/${required.length}</div>
  <div class="section-grid">
  ${SECTIONS.filter(s=>s.id!=="coverLetter").map(s=>`
    <button class="section-card" data-open-section="${s.id}">
      ${isFilled(s.id)?'<span class="sc-check">✓</span>':''}
      <span class="sc-icon">${ICONS[s.id]}</span>
      <span class="sc-label">${s.label}</span>
      <span class="sc-desc">${s.desc}</span>
      ${s.optional?'<span class="sc-optional">Opcional</span>':''}
    </button>`).join("")}
  </div>
  </div>
  <div class="app-footer">
    <img class="footer-logo" src="data:image/webp;base64,UklGRpIWAABXRUJQVlA4WAoAAAAQAAAAnwAAnwAAQUxQSIsHAAAB8EVbu2nbtm19f/7zsG3btm3btm3btm3bto2OYasbI//5/x5ab6XVVmspeeIpIiYA9ShBNcYYdZQxxqghCMpQNKqgxUFjkEaTEBWjHGu6RTfY9egzL7/h1rvvuuPmy08/btc15p12NHQV1dBMohFdp1rtkOuf7z+MPfchXzx66e5LTAIAEkPTiCoAzLXTte//zVFnS13NLKWULHPUv71x0ZYzAJAoDRIigLGWPeWdRJI5JcvOnrtnS8aug5/eexYAqg2hAdBlL+pDkpays5fdkpEc9txeUwKiUn8qwFxHfkjSU3a2qZuR/P2aZQGo1JsCWPWBESQts73djOTL244BqNSXAtjgGZIpsxPdnPxkr3EArakQgI1fJd2cHZsz+eUeY0BCDYkCK71EZmNnZyM/2hpQqZsgmO1WMhs7Pxv51KKA1otCDx1AN9ZjNv579rhQqY8QsPhLpLE+jfxkFSDUhQKHDac569QT/bQxEetBMdXDpLFus/PN+aA1IIq1vqM5azhxwJYI0mlBcLDTWM9GngOEzlLoZfTMuvbMe8aHdpJi0qdozhpPfGtaaOcoZv6YifWe2GcOxE6JmP9bJtZ94g8LInZGxOK/01j/xj8WhXaCYqE/aGxC4+8LI7afYvYfaWxG489zQtstYKqvaGxKY/9ZENoryETv0Nicxi8mkdBOovFpJjZp4uNBpY0iLmRisyZegNg+EbsyecN44i6I7aJYcHh2Nq3nkUtB20PCeJ8ys3kzv54gSFsobmJiExtvhraDYjsmNnPi9tDeCzLNXzk3VM4DZpDQa4q7aWxq44PQ3lKsQ/PGonFjaO9IGOtzz2zu7H3GDdIrikNpbHLjMdDeCDLFn+6N5nnAdBJ6QXEujc1uvAzaOpVZh2RvOM/D5xJtHa6msemNN6FlQWYe6t547iNmF22R4hImNn/ipWhRwLQD3QvAfcDUCC2JOIGJJZh4FGIrRMbuy1wEmV+OKdICxXrMLMPMjaEtudNTIZg/itCzgKkH0AvBOXxWhB5F7EljKRoPR+xRwNNeEu+rSA8CZhxGLwa6LYDQg4hdaSzHxMMQexDwIFNBGJ+GVBNM+ie9IJz/TAKppFiZmSXpXA1aKeIYpqJIPB2xUsBjtKIwvgSpIhj7e+aicP4xCaRCwHyJXhR0rgytELEVjWWZeAhipbOZCsN4K7RCwCO0wsj8QCDdCPQT5sJw/j1FpSkG0IvDF0LoRrGQszgz14BW2Ii5OIxbI3YTsR+tOBIPr3Q2U4GcUen6IrkS2k3AU7TiMN5VQfB6kTyI0A3wLnOBPNydYPTPi+SxKmP1KZInqozT/78yz0K6G6tPkTxfZfTPi+RphO7k3SJ5qDsIXqIVyL0VAh4skMRroN1EXM1UIOcgVjivSI6sdGiBGDeHVtiaVhzOlSsoFmNxOm0ehG4Ek/9DL44fx4NUCB8zF4bxOQi6D7iPVhiJFyFWiDiWqTCM21RSrMtcFs4RsyNUCJhtBL0oMj8bDVJBMNpXzEWReAMiqipupBWFcaceROxYFk6bE6FSwBz/0gsi84vRIJUg8R1aQSS/HIrqEScwFUTmuj0KWMy9HDJ/mRDSAxH9iLkYkt8IRU8jjmEqhsw1WhAw2zB6IWT2GVukRwh43K0QjMchoucRWzCXgfvQGRFaIDJ2f89FkHg7AloZcSytCDJXhLZEMPUA9wIwvhUErVVcQCuAzC0QWxRkpsHZGy/7p6OLtAiKC2iNZ9wOEa0OMuVfOTec+YejB2kZIo6hNR03QETrJYzTx3OjGZ+TIL0Axaa0JnNLi0LRq0GepTVY4mVQ9BLmGWbeWNl/mDhIL0FxLFNjGTeAordF42u0hjJeg4jeD5hvePZGyuwzQZA2gOIQpiZys2WhaEdR3M3UQInHIKI9Rcb7iNY4iXdBpU0QMMcfnhvG+NG4EtC2ijWyeaNk/2tOBLRxxH5M3iCebS0o2jriJKbm8MwdENHeoriYqSncuDsU7S4BNzA1gxsPQ0T7S4i3MzWBOw9HRCeK4Gomr73MvAcUnSkB59G85owjN0VEp0rAqWSutcQ/V0dE54pit6G0Gkv8cj5EdLRiqX5MXlNufGJyRHR4xFRP0nMtGXm+QtHxinAqmerHE//aARJQg0GwVn/mXDPZ+dzsUEEtSsSU15PJa8QT8ykBEbWpwPr9SKsNIz9aBRJQo6KY7FJjzrVgzgHHjAMV1KsCSz1GWu44y+StswGK2hUFNn6XtNxJbk4+tSKggjoOgtG2+YDM5h3iRvLJNYAQUNcKjLbdOyQtd0A2Mj28CiCKGhcF4hr3DyU9eVvl5OSvFy0IBEXNiwKY/ZgPSOaUvS3ckpN8a+/JgKBoQNEAhJUu/4EkLWXvFbdkJPn1+csD0ICmDApg/LXOf/dfdrVk2b0H7tlScpIc9sbJy48BQAVNKqoAMOfWl771J7vN2cySmWVnt7+/eNp6swBAVEHjikZ0nWzxnS9+5P1fRrD64F+/ePbqfZeeBF2jChpagipGPf5si6212ba7HnTY3rvuuMmqC00/fkRXiRrQ9KIxBrRSNKqgGEWCqmocpWoIIvh/SQBWUDgg4A4AADBHAJ0BKqAAoAA+YSyRRqQiob+ntgq78AwJQbd7EAX4A/QD9AP4AiwSg41fVeb5bv8b+LOb7OX3NZ1f9d6j/uy9wX9Nv9f1R/Mp+yP7X+8l+AHvJ/0fqAf4v/gdaz6AHltfux8KH9z/5nsFftB//853/s34yfq74Hu4t9K/gvyq9WevZzWfcv9D/cP3G9n/9V4n/IjUC/Hv5v/gfyf4uAAH5Z/Tv8x+bX+A9IvVTyAP5h/V/95xrXoPsAfzr+8f9P2XP6r/1f4j8qvbd+e/4f/zf5z4CP5V/Wv+D/fv8h3JfRb/bllwYt6kETYOLUbHzqB0hWP2Ymm/e70QMwXqF7acdo5iJkewBeGbcMlRE8Zwbf1ku8p2BTi56ktXoaqds3Cm+3tgTkQV8aVlYzlTFoUwhE68N00RjO9FeDgfHzdl/+8vcJcwc0P9fKl/1uaqoohpj2f9CXsc8M1SNl5ESqES9d99g2m8CT+ZoCIiVS0IUZG9rOyUn8G4YAPBkpNs57ntl0jyodj4xcKUAYTsfqRBGcITC6dEyNk3QzRFgRN8NvF4LFLI6SHM555CfcNlfsR/8Rt0h9rLnYnEjLJJyq4ITMutaDYWNrbgmgksL4JJdCY/Krrxjg/rB4yZ/irvo2nb1AADUi2w5tY2p9uOV5D5FSV8NfGR0Sg9B2M05qh2Wk881119Fv/ILE3ae1RVLD2b4DoAlNxoHAz3WeRkgd+IHK68lr9he+Q2ESL7Ct8uLAW2JEnd5uu67Xi/g/+lM1ZAAP7nd0qX+T9zYTH8uf7vVxARzO7ACbxmpAMqfp5eN4NxFl/kfJv2cQodCS65o79PPU8WNhdnlswAcc/WRF9g35vF6ky7kksa/9tSZa/NFRJ/wNtCSDB9RBBtf/gbXKZ+1II0cuNupxx7GLJz18XGGWczv/od8M37w2usOse3qroqi6SDsplT4r8flD3TVk/C/xjUhRyuyX4+cATBXD0iq/jEgtAc/XsYf4dAKCeoi9zAX32zKEDUc5FP3c5F9PIao5LWyGX4FWL2z5PWoWJc+6yfY6SlQIGQxWtbGvkKBww8kIww9VVQLMNiRcSBnqssC52mlJFZ2j1z5TW+i7JC5QOSOhspt4x9YK/C7hN+kLM0OVPuB8f+JidJljFzR7ErHvNC94anbFCdsX3pfeWV3yYbynlPDKe2jnG0uSfpiFl6V4gkfySW/vDzwfKH+gOpH1nJUECkCVz48PY68hB+fKX+DQ2gt45KHUf/ArjWcM41kKzUKUmHFxHInVoq9dVqEfULwJPAWxr3qjqBx8zBn07W8+IAu47fyd1T/ENtSYgXyocTvSJ7ohKgPYZEHsGgHg66yzGEzPMty/o+BGzEfr8ds/Eh/3PPK3Dy25Hh/sICdA1plEaucQk38ZiFSYl3PwYNIKn4UQeV+dbzhbw/hzBcinEIb6AdlQFQT/MI/JwP1tbW9ucn+1G/8/Gyz/18cstSTSk1NSOOs0zxgZnmHIeS9KxgmjYF5VgvSXEGjfZWhSvJBxMMH3+rUyn6YmpEsiNswnvPCQ0Q6vMEpsdRRUaKT4/stydcAQxcW/PH96rNqJxNUKE1zQJdZa36BtGb2tlbMXpr+L/0fWLDaoet/zsEqBrOKSWhl69/AHODetPsaq/znN0zWILwbwJ1MU6Wm2MQfsYGuSY0ieAUUsqs7/23HoAQt0CXBdft9YmjuftIjAkTy4JVaHAOZukyYl6nr+BiOhFW+HUfCvR8Io4xtOo7ngjCXzaQqodjhQrag+hkr19D/uhjzil/jHeibzTiS9XLCy1hy0i4A6ToITHIoJ3A7dZ/9m+2jwFOQXp/AIM9ImuTKxembFm+U0/V6gWD6YSg+Aza80hrx066Ho3hhgcD84sOMWpBNTgj2REUOz8yssu3hIjrSPvedu2pA/KBMWPnxvmb8fnOyOGDYMmAxt68hwnljjEpUIAWvRP5zow5aBKD9f/75agp8Oqlngv/9+P+b5eRMJe8+GUGGy60A82zNSUm4ESFTFXCuWQ3qRjCzJ/AEOpWdsYu2BJsW9zbYLIcHuEotQN+SBd3PJHBj2XNx9CQfyzs8UxcjwrZvbLJCrvq9mZWJGtEvX8ylePCF/GGE6sO7pqRPqBLWqXMh6K0u7omIyErc+wK9NqRtes6jJ06ljn22bEzoB73qddftTH8hmzzL4jiyylVQqVujofzplDa3zDL2b23e+2oFbPRYkwutRLD+0pS1kFq3oaqNy1l/1X0YevQBT0VY9pfsQRjQrLh007RMCTnoRX+D7aAF4BGylixPx1nErkhQ1PghvptV7DXq559wtnNqWv8N3+rIhxdOCWzeWcBlrWlEXXFlRa1s0NwU2opQyP35faDuopPSCIgXxMQ2zGJ3a5ZhU6aX7Lk5q7O8P1gcPqf6tIMtYGSmRSE3qU/L9Jd6QocgCfKrJPIEVySRBYzS/9K5w3dAgoGWG6jxoHUIqQTSLkpB6Th3S6YNcDYKqjCbfBpSEMFdQZBRgpJPIlOOxRWrf/BJU/9riRXR+fkTDfgE4DZW9n2v6v78wH2PAE2FgH4c3Bv95UPekKv2TdTHvC7jcUYgbXvuHUOM+erH4sPuL8DmJo8ftiYeC5w8VopCqd6Zfz3I+bDRHDdJxlOmdPAZJq7vY9b92Txfrz/d6K3+K0TndF3OcYSDvDasIz8qULu9hNAhWj2mkoX9LVNxX9uYyMeW5MW21AapTvQ7XDPllEdIHu1AC7UoGRElYKuyYi9pYs4p+RpNlloFuvzmdLSGG2E2RlSd5LdcO76LKyOjytcttlqzh0r9WLr8uIZ39ODt/vAkxD9ffV3uwL/mee8P+8tZXfpZIpIU7GCvGodlIXv0TGCwzWnhJrbIO4K3eCoCSYt06PFqhXhQmGi2iqsawkO55EzKQsLVbIa7/z3xtfr8J37Zwb+8zf1zTVo8i+/C2kB83BVxwkgzQTWYRLDVYvYCAQ+KeCy0nDh6csb6LZ7B8dO2TPY3r19bZZkG9Bijpqo+oYfLU/4hwgDnlkZpW65Wq+6nDhQNMPI4At3QHrIa/fj7zJqBaAQrrb8Zs90/0yK7yhOWrkFcNNkzEWx7ckZZdKuQfpPSvrEpYmjDOhZjExRlLXZMeU0EulO8mywh6w7YAZ+EC5f1z8QvoBBTX91HMEcwKjWKg6KZ1h7/xEj1ZIyVTiseiRqTS7dn/VjG0Y+zoGSTZQJsOjzU6xS5IbsME3E3vD1F8UCYk1H1NCxB5eOol4wdQIa5VUXcabb2yNKbCD9fy4saeJb0m6lBiC55EtOeiQQauXpgDwrgpnvpotXRb3y20hC8Jv4pXW64SlXRn+FX8CKx6iFnJ7EIV6KsOkAGp3LgUJaXdHOP/mlcE/T5GtOULpHd2zu/wVHW3gXXr0+TUF95q5oNhJnmh7A7vZFuNIThdLusf/6QMJHMh3LimgCimk2cAkLLNswvAArG8+XfTL5O9XZtbrjX1CQU8x8Zy2Y5tsZrZusU/6JIqZpovKv6vH1v7kKz9EqfkmV+f7eGk+TrMO+dZeRuMTlx8tQs3VgFbyluWEHLZKuO9k1Bwz1jF/4K/ZT1LyZ5ekfKigjhS/u4EFg67BrRCtJ1njqjQtW0LUq800CJUF6QnpGyacBIhbAibXBs/+l3gmlGd2RmGEbmh/sdvNdPq5ngqH9Rkg2D9MIdxwixOeN2ypNL9Ggb+pDwFzPwyWzq5TXGcPaf8+fonWJsqoS5TS17LU2IHWuRS8BXUjtdpnSM3zrmLHvAO8Nme+UKZfF1tneLvEPojRlMeWbBMkeflJLz68+itroIpK559OmAEz+dBs92GfGXwg23yG18/eLdXVLZZ3+PTUrJW/8qmkXHsgc1qqLjRgPLhW4QYVtrCH2LPVxLP3vIgEO98EeNm0W4NYJp5iT4QE/eJIdjX2PtccqE89jiw/2hJPBd2zbKfxpnEj55vGDY4n1vj6FNlMCJlFv8ITtCyy6fYYOKX/H//ucYViT9sCZHU7+nE4MvOMSfonawD+0bFjj+moAGnwDgzpZT5YrTqsVe/ieAvYe6Cu5nBxVo0LXft49HNmjulRRXc68bUPVnnHWsINIXiBrg6efvbRDFVtL/vFi+4v/gysarjQM/FbX9apN7VtIfrjvKN0RqWEeNvO10FPa93vgmwC3Z/3KSh3Bbuz8bz7Lmqjk4KxMVeUNzp2ycUQkE0uRWOJPrxqzc7/sJXwYxqMhMwrkGuIzJ3gRzZrpZu0B7cwye0+GjtTe1T/rEC9CwqM/efYMdYe7Pi2ZjGcT0BCf0Xu6wZSJNzMOi16OIfU3G6y1IWiZeZM8wCMz+jqV4LLD+qMhYKQLT1ETiS43NPjH+4d7X7AVJW/FwxD0PJ2PbyG26FajrBVGpmH6krulazKx5uLBe6Wvru+RVDmwGO3tFxQhoE9bCJfRn+eUZViiwL+gijPxMhzsirxkLLGkBYCyU0rz33NZpF0ng0R1MfbGVl6MmaVEkHgruhYduY8227oL5fHVeoRHWRx2Pi6vOuVdxoPTag9NtSrJFGdsbpNmtSyqCDtyk8h1wDYu4O3Ld9Sk3vNGC7FZUReLiK5wNpIu3OG2iVTR6dfcwTd/VQWvvOqP0ssHr5OPQfUcA9u+uumf5nozOCJSi//I/wxYDM9A4AnIZWfoqLG+a51oeAp/xhwrM4XNu7tp+R7M4ThNoCNupEUt7AgHizlU81dOqVzPwr87Q5fCyxljNX74NmoSn7/uB9bu3vemJJZ1Ut90cPuBqdqu12wdBB3u3yBQ6LFeVvUMCzabGu+kXUKeOhfxAfxhJn7CO0ujDGdrXUfzQZafLZZaX2mc3tobztEkCXX3zsV3pvZsDoL4tq/gpodSQqFajDdZSkKF8qDzPYbTE1s7600n5J4kX2MbBqspFdcNx8UuGC/V6fjD9bh6M1bjvcqWuV9oP6MSartMPpc/j9mNsif/2BZ/PgFFkf//VScon0SZta7eGhfgYNFR3GbHtPnvsDShwCe5mqy0xMzB0T1S3usyhD6hdWJyINL77w2KWyvIxce64Yru2UCsx/wuHcjv/9Rn///UMgAAAAA=" alt="Alcartel Digital Vision">
    <div class="footer-brand"><span class="b1">ALCARTEL</span> <span class="b2">DIGITAL VISION</span></div>
    <p class="footer-desc">A Karlyon Enterprise S.A. é uma empresa moçambicana, sediada na Beira, que desenvolve soluções digitais próprias sob a marca Alcartel Digital Vision — ferramentas simples, offline e profissionais para o dia-a-dia dos moçambicanos.</p>
    <div class="social-row">
      <a class="social-btn" href="${SOCIAL_LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${SOCIAL_ICONS.instagram}</a>
      <a class="social-btn" href="${SOCIAL_LINKS.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${SOCIAL_ICONS.facebook}</a>
      <a class="social-btn" href="${SOCIAL_LINKS.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${SOCIAL_ICONS.youtube}</a>
    </div>
    <div style="display:flex;justify-content:center;margin-bottom:8px;">${KLOGO(56)}</div>
    <div class="footer-dev">Desenvolvido por <strong>Karlyon Enterprise S.A.</strong></div>
    <div class="footer-tagline">"Ferramentas que simplificam o processo, currículos que abrem portas."</div>
    <div class="foot-links">
      ${[["about","info","Sobre"],["privacy","shield","Privacidade"],["contacts","mail","Contactos"],["cookies","cookie","Cookies"],["terms","doc","Termos"]].map(x=>`<button data-page="${x[0]}">${x[2]}</button>`).join("")}
    </div>
    <p class="site-links">Páginas do site: <a href="/dicas-de-carreira">Dicas de Carreira</a> · <a href="/apoiar">Apoiar</a> · <a href="/sobre">Sobre</a> · <a href="privacidade">Privacidade</a> · <a href="termos">Termos</a> · <a href="contactos">Contactos</a> · <a href="cookies">Cookies</a></p>
    <div class="footer-copy">© 2024-${new Date().getFullYear()} Adivision Tech · Alcartel Digital Vision · Karlyon Enterprise S.A. · Beira, Moçambique</div>
  </div>
  `;
  return html;
}

let homeDoc="cv";
function homeActions(){
  const L=homeDoc==="letter", p=L?"cl":"cv";
  const btn=(act,icon,label,main)=>`<button class="act-btn${main?' main':''}" data-act="${act}"><span class="ai">${ico(icon)}</span><span>${label}</span></button>`;
  return `<div class="act-group cv">
    <div class="act-head"><span class="ah-ico">${ico("user")}</span><span class="ah-ico">${ico("mail")}</span><span><b>Currículo Vitae e Carta de Apresentação</b><small>Modelos e cores escolhem-se na pré-visualização</small></span></div>
    <div class="home-seg" role="group" aria-label="Documento">
      <button type="button" aria-pressed="${!L}" class="${!L?'on':''}" data-homedoc="cv">Currículo</button>
      <button type="button" aria-pressed="${L}" class="${L?'on':''}" data-homedoc="letter">Carta de Apresentação</button>
    </div>
    <div class="act-grid">${btn(p+"-edit","edit",L?"Escrever":"Editar")}${btn(p+"-view","eye","Pré-visualizar",true)}${btn(p+"-pdf","download","Guardar PDF")}${btn(p+"-share","share","Partilhar")}</div>
  </div>`;
}
function projBar(){
  return `<div class="proj-bar"><button class="proj-main" data-proj="save">Guardar projecto</button><button data-proj="open">Abrir projecto</button><input type="file" id="projFile" accept=".json,application/json" style="display:none"></div>`;
}
function bindHomeEvents(){
  document.querySelectorAll("[data-proj]").forEach(b=>b.addEventListener("click",()=>{
    const a=b.dataset.proj;
    if(a==="save") saveProject(); else if(a==="link") copyContinueLink(); else document.getElementById("projFile").click();
  }));
  const pf=document.getElementById("projFile");
  if(pf) pf.addEventListener("change",e=>{ const f=e.target.files[0]; if(!f) return; const r=new FileReader();
    r.onload=()=>{ try{ const d=JSON.parse(r.result); if(!d||typeof d!=="object"||!d.personal) throw 0; state=Object.assign(defaultState(),d); saveState(); toast("Projecto aberto."); render(); }catch(x){ toast("Ficheiro inválido."); } };
    r.readAsText(f); });
  document.querySelectorAll("[data-homedoc]").forEach(b=>b.addEventListener("click",()=>{ homeDoc=b.dataset.homedoc; render(); }));
  document.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>{
    const a=b.dataset.act;
    if(a==="cv-edit"||a==="cl-edit"){ activeSection=a==="cv-edit"?"personal":"coverLetter"; openForm=null; currentView="editor"; render(); return; }
    if(a.endsWith("share")){ shareApp(); return; }
    previewMode=a.startsWith("cl")?"letter":"cv";
    currentView="preview"; render();
    if(a.endsWith("pdf")) setTimeout(savePdf,150);
  }));
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>{ currentView=b.dataset.page; render(); window.scrollTo(0,0); document.getElementById("appContent").scrollTop=0; }));
  document.querySelectorAll("[data-open-section]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      activeSection = btn.dataset.openSection;
      openForm = null;
      currentView = "editor";
      render();
    });
  });
  document.querySelectorAll("[data-goto]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ currentView = btn.dataset.goto; render(); });
  });
  const printBtn = document.getElementById("homePrintBtn");
  if(printBtn) printBtn.addEventListener("click", ()=>{ currentView="preview"; render(); setTimeout(savePdf,150); });
}

/* ---------------- EDITOR VIEW ---------------- */
function renderEditorView(){
  let html = `<div class="chip-tabs">`;
  html += SECTIONS.map(s=>`<button class="chip-tab ${s.id===activeSection?'active':''}" data-section="${s.id}">${s.label}</button>`).join("");
  html += `</div><div id="editorInner">${renderSectionEditor(activeSection)}</div>`;
  return html;
}

function renderSectionEditor(section){
  const s = SECTIONS.find(x=>x.id===section);
  let html = `<div class="section-title">${s.label}</div>`;
  if(section==="personal") html += renderPersonalEditor();
  else if(section==="profile") html += renderProfileEditor();
  else if(section==="education") html += renderListEditor("education", "Formação Académica", educationFields, "Adicionar formação");
  else if(section==="certifications") html += renderListEditor("certifications", "Certificação", certificationFields, "Adicionar certificação");
  else if(section==="experience") html += renderListEditor("experience", "Experiência", experienceFields, "Adicionar experiência");
  else if(section==="skills") html += renderSkillsEditor();
  else if(section==="languages") html += renderLanguagesEditor();
  else if(section==="portfolio") html += renderPortfolioEditor();
  else if(section==="references") html += renderReferencesEditor();
  else if(section==="coverLetter") html += renderCoverLetterEditor();
  return html;
}

function renderPersonalEditor(){
  const p = state.personal;
  return `
  <div class="section-sub">Estes dados aparecem no cabeçalho do seu Currículum Vitae.</div>
  <div class="photo-row">
    <div class="photo-preview" id="photoPreview" style="${p.foto?`background-image:url('${p.foto}')`:''}">${p.foto?'':'Sem foto'}</div>
    <div>
      <label class="btn btn-sm file-label" for="photoInput">Galeria</label>
      <input type="file" id="photoInput" accept="image/*" style="display:none;">
      <label class="btn btn-sm file-label" for="photoCam">Tirar foto</label>
      <input type="file" id="photoCam" accept="image/*" capture="user" style="display:none;">
      ${p.foto?'<button class="btn btn-sm btn-ghost" id="removePhoto">Remover</button>':''}
    </div>
  </div>
  <div class="field"><label>Nome Completo</label><input type="text" id="f_nome" value="${esc(p.nome)}"></div>
  <div class="field"><label>Profissão</label><input type="text" id="f_profissao" value="${esc(p.profissao)}"></div>
  <div class="field-row">
    <div class="field"><label>Telefone</label><input type="tel" id="f_telefone" placeholder="+258 ..." value="${esc(p.telefone)}"></div>
    <div class="field"><label>Telefone 2 (opcional)</label><input type="tel" id="f_telefone2" placeholder="+258 ..." value="${esc(p.telefone2)}"></div>
  </div>
  <div class="field"><label>E-mail</label><input type="email" id="f_email" value="${esc(p.email)}"></div>
  <div class="field"><label>Residência</label><input type="text" id="f_localizacao" placeholder="Bairro, Quarteirão, Cidade" value="${esc(p.localizacao)}"><button type="button" class="btn btn-sm" id="geoBtn" style="margin-top:6px">Usar a minha localização</button></div>
  <div class="field"><label>Data de Nascimento</label>
    <input type="hidden" id="f_dataNascimento" value="${esc(p.dataNascimento)}">
    <div class="dob-row">
      <select id="dob_d" aria-label="Dia"><option value="">Dia</option>${Array.from({length:31},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join("")}</select>
      <select id="dob_m" aria-label="Mês"><option value="">Mês</option>${["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"].map((m,i)=>`<option value="${i+1}">${m}</option>`).join("")}</select>
      <input type="text" id="dob_y" inputmode="numeric" maxlength="4" placeholder="Ano" list="dob_years" autocomplete="off" aria-label="Ano">
      <datalist id="dob_years">${Array.from({length:(new Date().getFullYear()-12)-1930+1},(_,i)=>`<option value="${new Date().getFullYear()-12-i}">`).join("")}</datalist>
    </div>
  </div>
  <div class="field"><label>Nacionalidade</label><input type="text" id="f_nacionalidade" value="${esc(p.nacionalidade)}"></div>
  <div class="field"><label>LinkedIn / Website</label><input type="text" id="f_linkedin" placeholder="linkedin.com/in/..." value="${esc(p.linkedin)}"></div>
  `;
}

function renderProfileEditor(){
  return `
  <div class="section-sub">Um breve resumo do seu perfil e objectivos profissionais.</div>
  <div class="field"><textarea id="f_profile" rows="7" placeholder="Ex: Enfermeiro dedicado e comprometido com a promoção da saúde e bem-estar dos pacientes...">${esc(state.profile)}</textarea></div>
  `;
}

function renderCoverLetterEditor(){
  const c = state.coverLetter;
  return `
  <div class="section-sub">Estes dados geram uma carta de apresentação com o mesmo estilo visual do seu currículo. A saudação, a despedida e a assinatura são adicionadas automaticamente com base nos seus Dados Pessoais.</div>
  <div class="field-row">
    <div class="field"><label>Cidade</label><input type="text" id="cl_cidade" placeholder="Ex: Beira" value="${esc(c.cidade)}"></div>
    <div class="field"><label>Data</label><input type="date" id="cl_data" value="${esc(c.data)}"></div>
  </div>
  <div class="field"><label>Empresa / Instituição destinatária</label><input type="text" id="cl_empresa" placeholder="Ex: NEUCE Moçambique" value="${esc(c.destinatarioEmpresa)}"></div>
  <div class="field"><label>Departamento (opcional)</label><input type="text" id="cl_departamento" placeholder="Ex: Departamento de Recrutamento" value="${esc(c.destinatarioDepartamento)}"></div>
  <div class="field"><label>Assunto</label><input type="text" id="cl_assunto" placeholder="Ex: Candidatura à vaga de Promotor Comercial" value="${esc(c.assunto)}"></div>
  <div class="field"><label>Corpo da Carta</label><textarea id="cl_corpo" rows="12" placeholder="Escreva o texto da sua carta. Separe cada parágrafo com uma linha em branco.">${esc(c.corpo)}</textarea></div>
  `;
}

const educationFields = [
  {key:"curso", label:"Curso / Grau", type:"text"},
  {key:"instituicao", label:"Instituição", type:"text"},
  {key:"local", label:"Local", type:"text"},
  {key:"ano", label:"Ano de Conclusão", type:"text"},
  {key:"descricao", label:"Descrição", type:"textarea"}
];
const certificationFields = [
  {key:"nome", label:"Certificação", type:"text"},
  {key:"instituicao", label:"Instituição", type:"text"},
  {key:"local", label:"Local", type:"text"},
  {key:"ano", label:"Ano de Conclusão", type:"text"},
  {key:"descricao", label:"Descrição", type:"textarea"}
];
const experienceFields = [
  {key:"cargo", label:"Cargo", type:"text"},
  {key:"instituicao", label:"Instituição / Empresa", type:"text"},
  {key:"local", label:"Local", type:"text"},
  {key:"anoInicio", label:"Ano de Início", type:"text", row:"a"},
  {key:"anoFim", label:"Ano de Conclusão", type:"text", row:"a", placeholder:"Presente (se aplicável)"},
  {key:"tipoContrato", label:"Tipo de Contrato", type:"select", options:["Tempo Inteiro","Meio Período","Estágio","Freelance","Contrato Temporário","Voluntariado"]},
  {key:"descricao", label:"Descrição", type:"textarea"}
];

function renderListEditor(section, singular, fields, addLabel){
  const items = state[section];
  let html = `<div class="section-sub">Adicione, edite ou elimine registos de ${singular.toLowerCase()}.</div>`;
  html += `<div class="entry-list">`;
  if(items.length===0) html += `<div class="empty-note">Nenhum registo adicionado ainda.</div>`;
  items.forEach(item=>{
    const title = item.curso || item.nome || item.cargo || "(sem título)";
    const sub = item.instituicao || "";
    html += `
    <div class="entry-card">
      <div class="thumb" style="${item.logo?`background-image:url('${item.logo}')`:''}"></div>
      <div class="info"><div class="t1">${esc(title)}</div><div class="t2">${esc(sub)}</div></div>
      <div class="actions">
        <button class="btn btn-sm" data-edit="${section}:${item.id}">Editar</button>
        <button class="btn btn-sm btn-danger" data-del="${section}:${item.id}">Eliminar</button>
      </div>
    </div>`;
  });
  html += `</div>`;
  html += `<button class="btn btn-primary btn-block" data-addform="${section}">+ ${addLabel}</button>`;

  const isOpen = openForm && openForm.section===section;
  const editing = isOpen ? items.find(i=>i.id===openForm.id) : null;
  html += `<div class="entry-form ${isOpen?'open':''}">`;
  if(isOpen){
    const hasLogo = !!(editing&&editing.logo);
    html += `<div class="field"><label>Logótipo da instituição / empresa (opcional)</label>
    <div class="photo-row" style="margin-bottom:0">
      <div class="logo-preview${hasLogo?'':' empty'}" id="logoPreview_${section}" style="${hasLogo?`background-image:url('${editing.logo}')`:''}">${hasLogo?'':'Logo'}</div>
      <div class="upl-btns">
        <label class="btn btn-sm file-label" for="logoInput_${section}">${hasLogo?'Trocar logótipo':'Carregar logótipo'}</label>
        <input type="file" id="logoInput_${section}" accept="image/*" style="display:none;">
        <button type="button" class="btn btn-sm btn-ghost" data-logolink="${section}">Colar link</button>
        <button type="button" class="btn btn-sm btn-ghost" data-logosearch="${section}">Pesquisar</button>
        <button type="button" class="btn btn-sm btn-ghost" id="logoRemove_${section}" style="${hasLogo?'':'display:none'}">Remover</button>
      </div>
    </div>
    <div class="logo-panel" id="logoPanel_${section}"></div>
    </div>`;
    let rowBuffer = [];
    fields.forEach((f,idx)=>{
      const val = editing ? (editing[f.key]||"") : "";
      let inputHtml;
      if(f.type==="textarea") inputHtml = `<div class="field"><label>${f.label}</label><textarea id="ff_${section}_${f.key}" rows="4">${esc(val)}</textarea></div>`;
      else if(f.type==="select") inputHtml = `<div class="field"><label>${f.label}</label><select id="ff_${section}_${f.key}">${f.options.map(o=>`<option ${o===val?'selected':''}>${o}</option>`).join("")}</select></div>`;
      else inputHtml = `<div class="field"><label>${f.label}</label><input type="text" id="ff_${section}_${f.key}" placeholder="${f.placeholder||''}" value="${esc(val)}"></div>`;
      if(f.row){
        rowBuffer.push(inputHtml);
        if(rowBuffer.length===2 || idx===fields.length-1){ html += `<div class="field-row">${rowBuffer.join("")}</div>`; rowBuffer=[]; }
      } else {
        if(rowBuffer.length){ html += `<div class="field-row">${rowBuffer.join("")}</div>`; rowBuffer=[]; }
        html += inputHtml;
      }
    });
    html += `<div class="form-actions">
      <button class="btn btn-ghost" data-cancelform="${section}">Cancelar</button>
      <button class="btn btn-primary" data-saveform="${section}" data-id="${editing?editing.id:''}">Guardar</button>
    </div>`;
  }
  html += `</div>`;
  return html;
}

function renderSkillsEditor(){
  let html = `<div class="section-sub">Adicione as suas principais habilidades e competências.</div><div class="chip-list">`;
  if(state.skills.length===0) html += `<div class="empty-note">Nenhuma habilidade adicionada ainda.</div>`;
  state.skills.forEach(sk=>{ html += `<div class="chip">${esc(sk.nome)}<button data-delchip="skills:${sk.id}">×</button></div>`; });
  html += `</div>
  <div class="field-row">
    <div class="field" style="flex:1;"><input type="text" id="newSkillInput" placeholder="Ex: Cuidados de Enfermagem"></div>
    <button class="btn btn-primary" id="addSkillBtn" style="height:41px;">+ Adicionar</button>
  </div>`;
  return html;
}

function renderLanguagesEditor(){
  let html = `<div class="section-sub">Adicione os idiomas que domina e o respectivo nível.</div><div class="chip-list">`;
  if(state.languages.length===0) html += `<div class="empty-note">Nenhum idioma adicionado ainda.</div>`;
  state.languages.forEach(l=>{ html += `<div class="chip">${esc(l.idioma)} <span class="lvl">· ${esc(l.nivel)}</span><button data-delchip="languages:${l.id}">×</button></div>`; });
  html += `</div>
  <div class="field-row">
    <div class="field" style="flex:1;"><input type="text" id="newLangInput" placeholder="Ex: Português"></div>
    <div class="field" style="flex:1;">
      <select id="newLangLevel"><option>Básico</option><option>Intermédio</option><option selected>Avançado</option><option>Fluente</option><option>Nativo</option></select>
    </div>
  </div>
  <button class="btn btn-primary btn-block" id="addLangBtn">+ Adicionar Idioma</button>`;
  return html;
}

function renderReferencesEditor(){
  const items = state.references;
  let html = `<div class="section-sub">Secção opcional — só aparece no CV se adicionar referências.</div><div class="entry-list">`;
  if(items.length===0) html += `<div class="empty-note">Nenhuma referência adicionada.</div>`;
  items.forEach(r=>{
    html += `
    <div class="entry-card">
      <div class="info"><div class="t1">${esc(r.nome)}</div><div class="t2">${esc(r.cargo)} ${r.contacto?('· '+esc(r.contacto)):''}</div></div>
      <div class="actions">
        <button class="btn btn-sm" data-edit="references:${r.id}">Editar</button>
        <button class="btn btn-sm btn-danger" data-del="references:${r.id}">Eliminar</button>
      </div>
    </div>`;
  });
  html += `</div><button class="btn btn-primary btn-block" data-addform="references">+ Adicionar Referência</button>`;

  const isOpen = openForm && openForm.section==="references";
  const editing = isOpen ? items.find(i=>i.id===openForm.id) : null;
  html += `<div class="entry-form ${isOpen?'open':''}">`;
  if(isOpen){
    html += `
    <div class="field"><label>Nome</label><input type="text" id="ff_references_nome" value="${esc(editing?editing.nome:'')}"></div>
    <div class="field"><label>Cargo</label><input type="text" id="ff_references_cargo" value="${esc(editing?editing.cargo:'')}"></div>
    <div class="field"><label>Contacto</label><input type="text" id="ff_references_contacto" value="${esc(editing?editing.contacto:'')}"></div>
    <div class="form-actions">
      <button class="btn btn-ghost" data-cancelform="references">Cancelar</button>
      <button class="btn btn-primary" data-saveform="references" data-id="${editing?editing.id:''}">Guardar</button>
    </div>`;
  }
  html += `</div>`;
  return html;
}

function fieldsForSection(section){
  if(section==="education") return educationFields;
  if(section==="certifications") return certificationFields;
  if(section==="experience") return experienceFields;
  return [];
}

/* ---------------- EDITOR EVENTS ---------------- */
function bindEditorEvents(){
  document.querySelectorAll(".chip-tab").forEach(tab=>{
    tab.addEventListener("click", ()=>{
      activeSection = tab.dataset.section;
      openForm = null;
      render();
    });
  });
  if(activeSection==="personal") bindPersonal();
  else if(activeSection==="profile"){
    document.getElementById("f_profile").addEventListener("input", e=>{ state.profile=e.target.value; saveState(); });
  } else if(["education","certifications","experience"].includes(activeSection)) bindListSection(activeSection);
  else if(activeSection==="skills") bindSkills();
  else if(activeSection==="languages") bindLanguages();
  else if(activeSection==="portfolio") bindPortfolio();
  else if(activeSection==="references") bindReferences();
  else if(activeSection==="coverLetter") bindCoverLetter();
}

function refreshEditorInner(){
  document.getElementById("editorInner").innerHTML = renderSectionEditor(activeSection);
  if(activeSection==="personal") bindPersonal();
  else if(activeSection==="profile"){
    document.getElementById("f_profile").addEventListener("input", e=>{ state.profile=e.target.value; saveState(); });
  } else if(["education","certifications","experience"].includes(activeSection)) bindListSection(activeSection);
  else if(activeSection==="skills") bindSkills();
  else if(activeSection==="languages") bindLanguages();
  else if(activeSection==="references") bindReferences();
  else if(activeSection==="coverLetter") bindCoverLetter();
  document.querySelectorAll(".chip-tab").forEach(tab=>tab.classList.toggle("active", tab.dataset.section===activeSection));
}

function bindPersonal(){
  const map = {f_nome:"nome",f_profissao:"profissao",f_telefone:"telefone",f_telefone2:"telefone2",f_email:"email",
    f_localizacao:"localizacao",f_dataNascimento:"dataNascimento",f_nacionalidade:"nacionalidade",f_linkedin:"linkedin"};
  Object.keys(map).forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", ()=>{ state.personal[map[id]] = el.value; saveState(); });
  });
  setupDob(); setupGeo();
  const photoInput = document.getElementById("photoInput");
  if(photoInput) photoInput.addEventListener("change", e=>{
    const file = e.target.files[0]; if(!file) return;
    fileToBase64(file, b64=>{ state.personal.foto=b64; saveState(); refreshEditorInner(); });
  });
  const photoCam = document.getElementById("photoCam");
  if(photoCam) photoCam.addEventListener("change", e=>{
    const file = e.target.files[0]; if(!file) return;
    fileToBase64(file, b64=>{ state.personal.foto=b64; saveState(); refreshEditorInner(); });
  });
  const removeBtn = document.getElementById("removePhoto");
  if(removeBtn) removeBtn.addEventListener("click", ()=>{ state.personal.foto=""; saveState(); refreshEditorInner(); });
}

function bindCoverLetter(){
  const map = {cl_cidade:"cidade", cl_data:"data", cl_empresa:"destinatarioEmpresa",
    cl_departamento:"destinatarioDepartamento", cl_assunto:"assunto", cl_corpo:"corpo"};
  Object.keys(map).forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", ()=>{ state.coverLetter[map[id]] = el.value; saveState(); });
  });
}

function bindListSection(section){
  document.querySelectorAll(`[data-addform="${section}"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{ openForm={section,id:null}; refreshEditorInner(); });
  });
  document.querySelectorAll(`[data-edit^="${section}:"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{ openForm={section,id:btn.dataset.edit.split(":")[1]}; refreshEditorInner(); });
  });
  document.querySelectorAll(`[data-del^="${section}:"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.del.split(":")[1];
      askConfirm("Eliminar este registo?",()=>{
        state[section] = state[section].filter(i=>i.id!==id);
        if(openForm && openForm.section===section && openForm.id===id) openForm=null;
        saveState(); refreshEditorInner();
      });
    });
  });
  document.querySelectorAll(`[data-cancelform="${section}"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{ openForm=null; refreshEditorInner(); });
  });
  const logoInput = document.getElementById(`logoInput_${section}`);
  const logoRm = document.getElementById(`logoRemove_${section}`);
  if(logoInput) logoInput.addEventListener("change", e=>{
    const file = e.target.files[0]; if(!file) return;
    fileToLogo(file, b64=>{
      const prev = document.getElementById(`logoPreview_${section}`);
      prev.style.backgroundImage = `url('${b64}')`; prev.textContent=""; prev.classList.remove("empty");
      prev.dataset.logo=b64; delete prev.dataset.rm;
      if(logoRm) logoRm.style.display="";
    });
  });
  if(logoRm) logoRm.addEventListener("click", ()=>{
    const prev = document.getElementById(`logoPreview_${section}`);
    prev.style.backgroundImage=""; prev.textContent="Logo"; prev.classList.add("empty");
    prev.dataset.logo=""; prev.dataset.rm="1"; logoRm.style.display="none";
  });
  document.querySelectorAll(`[data-saveform="${section}"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.id;
      const fields = fieldsForSection(section);
      const entry = id ? state[section].find(i=>i.id===id) : {id:uid()};
      fields.forEach(f=>{ const el=document.getElementById(`ff_${section}_${f.key}`); entry[f.key]=el?el.value:""; });
      const logoPrev = document.getElementById(`logoPreview_${section}`);
      if(logoPrev && logoPrev.dataset.rm) entry.logo = "";
      else if(logoPrev && logoPrev.dataset.logo) entry.logo = logoPrev.dataset.logo;
      else if(!entry.logo) entry.logo="";
      if(!id) state[section].push(entry);
      openForm=null; saveState(); refreshEditorInner();
    });
  });
}

function bindSkills(){
  const addBtn = document.getElementById("addSkillBtn");
  const input = document.getElementById("newSkillInput");
  function add(){ const v=input.value.trim(); if(!v) return; state.skills.push({id:uid(),nome:v}); saveState(); refreshEditorInner(); }
  addBtn.addEventListener("click", add);
  input.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); add(); }});
  document.querySelectorAll('[data-delchip^="skills:"]').forEach(btn=>{
    btn.addEventListener("click", ()=>{ state.skills = state.skills.filter(s=>s.id!==btn.dataset.delchip.split(":")[1]); saveState(); refreshEditorInner(); });
  });
}

function bindLanguages(){
  const addBtn = document.getElementById("addLangBtn");
  const input = document.getElementById("newLangInput");
  const level = document.getElementById("newLangLevel");
  function add(){ const v=input.value.trim(); if(!v) return; state.languages.push({id:uid(),idioma:v,nivel:level.value}); saveState(); refreshEditorInner(); }
  addBtn.addEventListener("click", add);
  input.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); add(); }});
  document.querySelectorAll('[data-delchip^="languages:"]').forEach(btn=>{
    btn.addEventListener("click", ()=>{ state.languages = state.languages.filter(s=>s.id!==btn.dataset.delchip.split(":")[1]); saveState(); refreshEditorInner(); });
  });
}

function bindReferences(){
  document.querySelectorAll('[data-addform="references"]').forEach(btn=>btn.addEventListener("click", ()=>{ openForm={section:"references",id:null}; refreshEditorInner(); }));
  document.querySelectorAll('[data-edit^="references:"]').forEach(btn=>btn.addEventListener("click", ()=>{ openForm={section:"references",id:btn.dataset.edit.split(":")[1]}; refreshEditorInner(); }));
  document.querySelectorAll('[data-del^="references:"]').forEach(btn=>btn.addEventListener("click", ()=>{
    askConfirm("Eliminar esta referência?",()=>{
      state.references = state.references.filter(i=>i.id!==btn.dataset.del.split(":")[1]);
      saveState(); refreshEditorInner();
    });
  }));
  document.querySelectorAll('[data-cancelform="references"]').forEach(btn=>btn.addEventListener("click", ()=>{ openForm=null; refreshEditorInner(); }));
  document.querySelectorAll('[data-saveform="references"]').forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.id;
      const entry = id ? state.references.find(i=>i.id===id) : {id:uid()};
      entry.nome = document.getElementById("ff_references_nome").value;
      entry.cargo = document.getElementById("ff_references_cargo").value;
      entry.contacto = document.getElementById("ff_references_contacto").value;
      if(!id) state.references.push(entry);
      openForm=null; saveState(); refreshEditorInner();
    });
  });
}

function renderPortfolioEditor(){
  const items = state.portfolio;
  let html = `<div class="section-sub">Secção opcional — adicione links dos seus trabalhos e sites, com imagem e descrição curta. No CV, o link fica escondido atrás de um botão clicável (funciona também no PDF). Se quiser, preencha também o link escrito, que aparece no CV para quem imprime.</div><div class="entry-list">`;
  if(items.length===0) html += `<div class="empty-note">Nenhum link adicionado.</div>`;
  items.forEach(r=>{
    html += `
    <div class="entry-card">
      <div class="info"><div class="t1">${esc(r.nome)}</div><div class="t2">${esc(r.cargo)} ${r.contacto?('· '+esc(r.contacto)):''}</div></div>
      <div class="actions">
        <button class="btn btn-sm" data-edit="portfolio:${r.id}">Editar</button>
        <button class="btn btn-sm btn-danger" data-del="portfolio:${r.id}">Eliminar</button>
      </div>
    </div>`;
  });
  html += `</div><button class="btn btn-primary btn-block" data-addform="portfolio">+ Adicionar Link</button>`;

  const isOpen = openForm && openForm.section==="portfolio";
  const editing = isOpen ? items.find(i=>i.id===openForm.id) : null;
  html += `<div class="entry-form ${isOpen?'open':''}">`;
  if(isOpen){
    html += `
    <div class="field"><label>Título do trabalho</label><input type="text" id="ff_portfolio_nome" placeholder="Ex: Meu site profissional" value="${esc(editing?editing.nome:'')}"></div>
    <div class="field"><label>Link (https://...) — fica escondido atrás do botão</label><input type="text" id="ff_portfolio_contacto" placeholder="https://..." value="${esc(editing?editing.contacto:'')}"></div>
    <div class="field"><label>Texto do botão clicável</label><input type="text" id="ff_portfolio_btn" maxlength="30" placeholder="Ver portfólio" value="${esc(editing&&editing.btn?editing.btn:'')}"></div>
    <div class="field"><label>Link escrito para impressão (opcional) — só aparece no CV se preencher</label><input type="text" id="ff_portfolio_printurl" placeholder="Ex: www.meusite.com" value="${esc(editing?(editing.printUrl!==undefined?editing.printUrl:(editing.showUrl?editing.contacto:'')):'')}"></div>
    <div class="field"><label>Descrição (opcional, até 200 palavras) — aparece no cartão ao lado do título</label><textarea id="ff_portfolio_desc" rows="4" placeholder="Ex: Site de enfermagem com artigos e cursos">${esc(editing&&editing.desc?editing.desc:'')}</textarea><div id="pf_wc" style="font-size:12px;color:var(--muted);margin-top:4px">0 / 200 palavras</div></div>
    <div class="field"><label>Categoria (ex: Website, Artigo, Projecto)</label><input type="text" id="ff_portfolio_cargo" value="${esc(editing?editing.cargo:'')}"></div>
    <div class="field"><label>Imagem ou ícone (opcional)</label>
      <div style="display:flex;align-items:center;gap:10px">
        <div class="logo-preview${editing&&editing.img?'':' empty'}" id="pfImgPrev" style="${editing&&editing.img?`background-image:url('${editing.img}')`:''}">${editing&&editing.img?'':'Img'}</div>
        <label class="btn btn-sm file-label" for="ff_portfolio_img">Escolher imagem</label>
        <input type="file" id="ff_portfolio_img" accept="image/*" style="display:none">
        <button type="button" class="btn btn-sm btn-ghost" id="pfImgRem" style="${editing&&editing.img?'':'display:none'}">Remover</button>
      </div>
    </div>
    <div class="form-actions">
      <button class="btn btn-ghost" data-cancelform="portfolio">Cancelar</button>
      <button class="btn btn-primary" data-saveform="portfolio" data-id="${editing?editing.id:''}">Guardar</button>
    </div>`;
  }
  html += `</div>`;
  return html;
}

function fieldsForSection(section){
  if(section==="education") return educationFields;
  if(section==="certifications") return certificationFields;
  if(section==="experience") return experienceFields;
  return [];
}

/* ---------------- EDITOR EVENTS ---------------- */
function bindEditorEvents(){
  document.querySelectorAll(".chip-tab").forEach(tab=>{
    tab.addEventListener("click", ()=>{
      activeSection = tab.dataset.section;
      openForm = null;
      render();
    });
  });
  if(activeSection==="personal") bindPersonal();
  else if(activeSection==="profile"){
    document.getElementById("f_profile").addEventListener("input", e=>{ state.profile=e.target.value; saveState(); });
  } else if(["education","certifications","experience"].includes(activeSection)) bindListSection(activeSection);
  else if(activeSection==="skills") bindSkills();
  else if(activeSection==="languages") bindLanguages();
  else if(activeSection==="portfolio") bindPortfolio();
  else if(activeSection==="portfolio") bindPortfolio();
  else if(activeSection==="coverLetter") bindCoverLetter();
}

function refreshEditorInner(){
  document.getElementById("editorInner").innerHTML = renderSectionEditor(activeSection);
  if(activeSection==="personal") bindPersonal();
  else if(activeSection==="profile"){
    document.getElementById("f_profile").addEventListener("input", e=>{ state.profile=e.target.value; saveState(); });
  } else if(["education","certifications","experience"].includes(activeSection)) bindListSection(activeSection);
  else if(activeSection==="skills") bindSkills();
  else if(activeSection==="languages") bindLanguages();
  else if(activeSection==="portfolio") bindPortfolio();
  else if(activeSection==="coverLetter") bindCoverLetter();
  document.querySelectorAll(".chip-tab").forEach(tab=>tab.classList.toggle("active", tab.dataset.section===activeSection));
}

function bindPersonal(){
  const map = {f_nome:"nome",f_profissao:"profissao",f_telefone:"telefone",f_telefone2:"telefone2",f_email:"email",
    f_localizacao:"localizacao",f_dataNascimento:"dataNascimento",f_nacionalidade:"nacionalidade",f_linkedin:"linkedin"};
  Object.keys(map).forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", ()=>{ state.personal[map[id]] = el.value; saveState(); });
  });
  setupDob(); setupGeo();
  const photoInput = document.getElementById("photoInput");
  if(photoInput) photoInput.addEventListener("change", e=>{
    const file = e.target.files[0]; if(!file) return;
    fileToBase64(file, b64=>{ state.personal.foto=b64; saveState(); refreshEditorInner(); });
  });
  const photoCam = document.getElementById("photoCam");
  if(photoCam) photoCam.addEventListener("change", e=>{
    const file = e.target.files[0]; if(!file) return;
    fileToBase64(file, b64=>{ state.personal.foto=b64; saveState(); refreshEditorInner(); });
  });
  const removeBtn = document.getElementById("removePhoto");
  if(removeBtn) removeBtn.addEventListener("click", ()=>{ state.personal.foto=""; saveState(); refreshEditorInner(); });
}

function bindCoverLetter(){
  const map = {cl_cidade:"cidade", cl_data:"data", cl_empresa:"destinatarioEmpresa",
    cl_departamento:"destinatarioDepartamento", cl_assunto:"assunto", cl_corpo:"corpo"};
  Object.keys(map).forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", ()=>{ state.coverLetter[map[id]] = el.value; saveState(); });
  });
}

function bindListSection(section){
  document.querySelectorAll(`[data-addform="${section}"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{ openForm={section,id:null}; refreshEditorInner(); });
  });
  document.querySelectorAll(`[data-edit^="${section}:"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{ openForm={section,id:btn.dataset.edit.split(":")[1]}; refreshEditorInner(); });
  });
  document.querySelectorAll(`[data-del^="${section}:"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.del.split(":")[1];
      askConfirm("Eliminar este registo?",()=>{
        state[section] = state[section].filter(i=>i.id!==id);
        if(openForm && openForm.section===section && openForm.id===id) openForm=null;
        saveState(); refreshEditorInner();
      });
    });
  });
  document.querySelectorAll(`[data-cancelform="${section}"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{ openForm=null; refreshEditorInner(); });
  });
  const logoInput = document.getElementById(`logoInput_${section}`);
  const logoRm = document.getElementById(`logoRemove_${section}`);
  if(logoInput) logoInput.addEventListener("change", e=>{
    const file = e.target.files[0]; if(!file) return;
    fileToLogo(file, b64=>{
      const prev = document.getElementById(`logoPreview_${section}`);
      prev.style.backgroundImage = `url('${b64}')`; prev.textContent=""; prev.classList.remove("empty");
      prev.dataset.logo=b64; delete prev.dataset.rm;
      if(logoRm) logoRm.style.display="";
    });
  });
  if(logoRm) logoRm.addEventListener("click", ()=>{
    const prev = document.getElementById(`logoPreview_${section}`);
    prev.style.backgroundImage=""; prev.textContent="Logo"; prev.classList.add("empty");
    prev.dataset.logo=""; prev.dataset.rm="1"; logoRm.style.display="none";
  });
  document.querySelectorAll(`[data-saveform="${section}"]`).forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.id;
      const fields = fieldsForSection(section);
      const entry = id ? state[section].find(i=>i.id===id) : {id:uid()};
      fields.forEach(f=>{ const el=document.getElementById(`ff_${section}_${f.key}`); entry[f.key]=el?el.value:""; });
      const logoPrev = document.getElementById(`logoPreview_${section}`);
      if(logoPrev && logoPrev.dataset.rm) entry.logo = "";
      else if(logoPrev && logoPrev.dataset.logo) entry.logo = logoPrev.dataset.logo;
      else if(!entry.logo) entry.logo="";
      if(!id) state[section].push(entry);
      openForm=null; saveState(); refreshEditorInner();
    });
  });
}

function bindSkills(){
  const addBtn = document.getElementById("addSkillBtn");
  const input = document.getElementById("newSkillInput");
  function add(){ const v=input.value.trim(); if(!v) return; state.skills.push({id:uid(),nome:v}); saveState(); refreshEditorInner(); }
  addBtn.addEventListener("click", add);
  input.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); add(); }});
  document.querySelectorAll('[data-delchip^="skills:"]').forEach(btn=>{
    btn.addEventListener("click", ()=>{ state.skills = state.skills.filter(s=>s.id!==btn.dataset.delchip.split(":")[1]); saveState(); refreshEditorInner(); });
  });
}

function bindLanguages(){
  const addBtn = document.getElementById("addLangBtn");
  const input = document.getElementById("newLangInput");
  const level = document.getElementById("newLangLevel");
  function add(){ const v=input.value.trim(); if(!v) return; state.languages.push({id:uid(),idioma:v,nivel:level.value}); saveState(); refreshEditorInner(); }
  addBtn.addEventListener("click", add);
  input.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); add(); }});
  document.querySelectorAll('[data-delchip^="languages:"]').forEach(btn=>{
    btn.addEventListener("click", ()=>{ state.languages = state.languages.filter(s=>s.id!==btn.dataset.delchip.split(":")[1]); saveState(); refreshEditorInner(); });
  });
}

function pfResize(file, cb){
  const rd=new FileReader(); rd.onerror=()=>toast("Não foi possível ler o ficheiro.");
  rd.onload=()=>{ const im=new Image(); im.onload=()=>{ const M=240,k=Math.min(1,M/Math.max(im.width,im.height)); const c=document.createElement("canvas"); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); cb(c.toDataURL("image/jpeg",0.85)); }; im.onerror=()=>toast("Imagem inválida."); im.src=rd.result; };
  rd.readAsDataURL(file);
}
function pfUrl(u){ u=(u||"").trim(); if(!u) return ""; if(/^(mailto:|tel:)/i.test(u)) return u; if(!/^https?:\/\//i.test(u)) u="https://"+u; return /^https?:\/\/[^\s]+\.[^\s]+/i.test(u)?u:""; }
let _pfImg=null;
function bindPortfolio(){
  { const _ed=openForm&&openForm.section==="portfolio"?state.portfolio.find(i=>i.id===openForm.id):null; _pfImg=_ed?(_ed.img||""):""; }
  { const _d=document.getElementById("ff_portfolio_desc"), _wc=document.getElementById("pf_wc");
    if(_d&&_wc){ const upd=()=>{ let w=_d.value.trim().split(/\s+/).filter(Boolean); if(w.length>200){ _d.value=w.slice(0,200).join(" "); w=w.slice(0,200); } _wc.textContent=w.length+" / 200 palavras"; }; _d.addEventListener("input",upd); upd(); } }
  const _fi=document.getElementById("ff_portfolio_img"), _pv=document.getElementById("pfImgPrev"), _rm=document.getElementById("pfImgRem");
  if(_fi) _fi.addEventListener("change",()=>{ const f=_fi.files&&_fi.files[0]; if(!f) return; pfResize(f,b=>{ _pfImg=b; _pv.style.backgroundImage=`url('${b}')`; _pv.textContent=""; _pv.classList.remove("empty"); _rm.style.display=""; }); });
  if(_rm) _rm.addEventListener("click",()=>{ _pfImg=""; _pv.style.backgroundImage=""; _pv.textContent="Img"; _pv.classList.add("empty"); _rm.style.display="none"; });
  document.querySelectorAll('[data-addform="portfolio"]').forEach(btn=>btn.addEventListener("click", ()=>{ openForm={section:"portfolio",id:null}; refreshEditorInner(); }));
  document.querySelectorAll('[data-edit^="portfolio:"]').forEach(btn=>btn.addEventListener("click", ()=>{ openForm={section:"portfolio",id:btn.dataset.edit.split(":")[1]}; refreshEditorInner(); }));
  document.querySelectorAll('[data-del^="portfolio:"]').forEach(btn=>btn.addEventListener("click", ()=>{
    askConfirm("Eliminar este link?",()=>{
      state.portfolio = state.portfolio.filter(i=>i.id!==btn.dataset.del.split(":")[1]);
      saveState(); refreshEditorInner();
    });
  }));
  document.querySelectorAll('[data-cancelform="portfolio"]').forEach(btn=>btn.addEventListener("click", ()=>{ openForm=null; refreshEditorInner(); }));
  document.querySelectorAll('[data-saveform="portfolio"]').forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.id;
      const entry = id ? state.portfolio.find(i=>i.id===id) : {id:uid()};
      entry.nome = document.getElementById("ff_portfolio_nome").value;
      entry.cargo = document.getElementById("ff_portfolio_cargo").value;
      entry.contacto = document.getElementById("ff_portfolio_contacto").value;
      entry.desc = document.getElementById("ff_portfolio_desc").value;
      entry.btn = document.getElementById("ff_portfolio_btn").value;
      entry.printUrl = document.getElementById("ff_portfolio_printurl").value.trim(); delete entry.showUrl;
      entry.img = _pfImg||"";
      if(!id) state.portfolio.push(entry);
      openForm=null; saveState(); refreshEditorInner();
    });
  });
}


/* ---------------- PREVIEW VIEW ---------------- */
function pvCard(){
  const L=previewMode==="letter", cur=curVer(), pre=L?"Carta":"CV";
  return `<div class="act-group cv pv-card" id="pvCard">
    <div class="act-head"><span class="ah-ico">${ico("user")}</span><span class="ah-ico">${ico("mail")}</span><span><b>Currículo Vitae e Carta de Apresentação</b><small>Escolha o documento, o modelo e a cor</small></span></div>
    <div class="home-seg" role="group" aria-label="Documento">
      <button type="button" aria-pressed="${!L}" class="${!L?'on':''}" data-pvdoc="cv">Currículo</button>
      <button type="button" aria-pressed="${L}" class="${L?'on':''}" data-pvdoc="letter">Carta de Apresentação</button>
    </div>
    <div class="pv-models" role="group" aria-label="Modelo">${VERSIONS.map(v=>`<button type="button" class="pv-m${v.id===cur?' active':''}" data-ver="${v.id}" aria-pressed="${v.id===cur}"><span>${pre}·${v.id}</span><small>${v.nome}</small><i class="pv-chk">✓</i></button>`).join("")}</div>
  </div>`;
}
function renderPreviewView(){
  return `
  ${pvCard()}${versionPicker(true)}<div class="preview-toolbar">
    <span class="page-badge" id="pageBadge">1 página</span>
    <button class="btn btn-sm" id="btnRefresh">Actualizar</button>
  </div>
  <div class="cv-scale-wrap" id="cvScaleWrap"><div class="cv-page" id="cvPage"></div></div>
  `;
}

function bindPreviewEvents(){
  document.getElementById("btnRefresh").addEventListener("click", buildActiveDoc);
  buildActiveDoc();
}

function buildActiveDoc(){
  buildDoc(previewMode==="letter");
  const pg=document.getElementById("cvPage");
  if(pg) pg.dataset.tema=curTema();
}

function formatPeriod(inicio, fim){
  if(inicio && fim) return `${esc(inicio)} - ${esc(fim)}`;
  if(inicio) return `${esc(inicio)} - ${EN()?"Present":"Presente"}`;
  if(fim) return esc(fim);
  return "";
}

function renderNameHtml(nome, placeholder){
  const val = (nome && nome.trim()) ? nome.trim() : (placeholder||"");
  if(!nome || !nome.trim()) return esc(val);
  const parts = val.split(/\s+/);
  if(parts.length<2) return esc(val);
  const last = parts.pop();
  return `${esc(parts.join(" "))} <span class="surname">${esc(last)}</span>`;
}

/* ---------------- ÍCONES (SVG embutido, estilo linha) ---------------- */
const ICON_PATHS = {
  pin:'<path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.3"/>',
  phone:'<path d="M22 16.9v2.9a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.4 19.4 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 4.3 2h2.9a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2.3z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.4 1.4"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.4-1.4"/>',
  cake:'<path d="M4 21v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6"/><path d="M4 21h16"/><path d="M12 3v4"/><path d="M8 13v-2a4 4 0 0 1 8 0v2"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11.2v4.8c0 1.5 3 3 6 3s6-1.5 6-3v-4.8"/>',
  book:'<path d="M4 4.5h8.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H4z"/><path d="M20 4.5h-8.5A2.5 2.5 0 0 0 9 7v13a2 2 0 0 1 2-2h9z"/>',
  brief:'<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4z"/><path d="M5 4H3v2a4 4 0 0 0 4 4M19 4h2v2a4 4 0 0 1-4 4"/>',
  star:'<path d="M12 2.3l2.9 6.3 6.8.6-5.2 4.5 1.6 6.7L12 16.9l-6.1 3.5 1.6-6.7-5.2-4.5 6.8-.6z"/>',
  shield:'<path d="M12 2.3l7.5 3.4v5.6c0 4.7-3.2 8-7.5 9.4-4.3-1.4-7.5-4.7-7.5-9.4V5.7z"/>',
  users:'<circle cx="9" cy="8" r="3.3"/><path d="M2.3 20c0-3.2 3-5.8 6.7-5.8s6.7 2.6 6.7 5.8"/><circle cx="17" cy="9" r="2.8"/><path d="M14.8 14.4c2.7.5 5 2.5 5 5.4"/>',
  check:'<circle cx="12" cy="12" r="9.5"/><path d="M8 12.2l2.8 2.8 5-6"/>'
};
function ico(name){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]||''}</svg>`;
}
function lvlT(n){return (window.CVX&&CVX.lvl)?CVX.lvl(n):n;}
function langLevelToDots(nivel){
  const t = (nivel||"").toLowerCase();
  if(/nativ|c2|fluente/.test(t)) return 5;
  if(/c1|avanç/.test(t)) return 4;
  if(/b2|intermédi/.test(t)) return 3;
  if(/b1/.test(t)) return 2;
  if(/a1|a2|básic/.test(t)) return 1;
  return 3;
}
function dotsHtml(n){
  let h = `<div class="cv-dots">`;
  for(let i=1;i<=5;i++) h += `<span class="cv-dot${i<=n?' filled':''}"></span>`;
  return h+`</div>`;
}

/* Cabeçalho (banda azul) — partilhado entre CV e Carta de Apresentação,
   garantindo o mesmo layout, tipografia e cores em ambos os documentos. */
function renderHeaderBlock(){
  const p = state.personal;
  let html = `<div class="cv-header">`;
  html += `<div class="cv-name">${p.nome&&p.nome.trim()?renderNameHtml(p.nome,''):'<span class="ph">Seu Nome Completo</span>'}</div>`;
  html += `<div class="cv-role">${p.profissao?esc(p.profissao):'<span class="ph">Profissão</span>'}</div>`;
  html += `</div>`;
  return html;
}

/* Barra lateral azul-marinho — apenas no Currículo */
function renderSidebar(){
  const p = state.personal;
  let html = `<div class="cv-sidebar">`;
  html += p.foto ? `<img class="cv-photo" src="${p.foto}" alt="Fotografia">` : `<div class="cv-photo"></div>`;

  const _temC = p.localizacao||p.telefone||p.email||p.linkedin||p.dataNascimento||p.nacionalidade;
  html += `<div class="${_temC?'':'ph-sec'}"><div class="cv-side-title">Contactos</div><div class="cv-contacts-side">`;
  if(p.localizacao) html += `<div class="row">${ico('pin')}<span>${esc(p.localizacao)}</span></div>`;
  if(phoneText(p)) html += `<div class="row">${ico('phone')}<span>${esc(phoneText(p))}</span></div>`;
  if(p.email) html += `<div class="row">${ico('mail')}<span>${esc(p.email)}</span></div>`;
  if(p.linkedin) html += `<div class="row">${ico('link')}<span>${esc(p.linkedin)}</span></div>`;
  if(p.dataNascimento) html += `<div class="row">${ico('cake')}<span>${esc(p.dataNascimento)}</span></div>`;
  if(p.nacionalidade) html += `<div class="row">${ico('globe')}<span>${esc(p.nacionalidade)}</span></div>`;
  if(!_temC) html += PH_CONTACTS.map(x=>`<div class="row ph">${ico(x[0])}<span>${x[1]}</span></div>`).join("");
  html += `</div></div>`;

  {
    html += `<div class="${state.skills.length?'':'ph-sec'}"><div class="cv-side-title">Habilidades</div><div class="cv-skills-side">${state.skills.length?'':'<span class="ph">'+PH_TXT['Habilidades']+'</span>'}`;
    html += state.skills.map(s=>`<span>${esc(s.nome)}</span>`).join("");
    html += `</div></div>`;
  }

  {
    html += `<div class="${state.languages.length?'':'ph-sec'}"><div class="cv-side-title">Idiomas</div>${state.languages.length?'':'<div class="cv-lang-name ph">'+PH_TXT['Idiomas']+'</div>'}`;
    state.languages.forEach(l=>{
      html += `<div class="cv-lang-side"><div class="cv-lang-name">${esc(l.idioma)}</div>${dotsHtml(langLevelToDots(l.nivel))}</div>`;
    });
    html += `</div>`;
  }

  html += `<div class="cv-side-icons">
    <div class="ic">${ico('shield')}</div>
    <div class="ic">${ico('users')}</div>
    <div class="ic">${ico('check')}</div>
    <div class="ic">${ico('star')}</div>
  </div>`;

  html += `</div>`;
  return html;
}

function buildCvHtml(){
  const page = document.getElementById("cvPage");
  if(!page) return;
  page.className = "cv-page mode-cv";

  let html = renderSidebar();
  html += renderHeaderBlock();
  html += `<div class="cv-main">`;

  html += `<div class="cv-section${state.profile?'':' ph-sec'}"><div class="cv-h"><span class="ico">${ico('user')}</span>Perfil</div>${state.profile?`<div>${esc(state.profile)}</div>`:`<div class="cv-placeholder">${PH_TXT['Perfil']}</div>`}</div>`;

  html += renderCvListSection("Formação Académica", "cap", state.education, e=>({title:e.curso, period:e.ano, sub:e.instituicao+(e.local?(", "+e.local):""), desc:e.descricao}));
  html += renderCvListSection("Certificações", "book", state.certifications, e=>({title:e.nome, period:e.ano, sub:e.instituicao+(e.local?(", "+e.local):""), desc:e.descricao}));
  html += renderCvListSection("Experiência Profissional", "brief", state.experience, e=>({title:e.cargo, period:formatPeriod(e.anoInicio,e.anoFim), sub:e.instituicao+(e.local?(", "+e.local):"")+(e.tipoContrato?(" · "+e.tipoContrato):""), desc:e.descricao}));

  {
    const _re=!state.references.length;
    html += `<div class="cv-section${_re?' ph-sec':''}"><div class="cv-h"><span class="ico">${ico('trophy')}</span>Referências</div>`;
    html += `<div class="cv-refs">${_re?`<div class="cv-placeholder">${PH_TXT["Referências"]}</div>`:""}${state.references.map(r=>`<div class="cv-ref"><b>${esc(r.nome)}</b><br>${esc(r.cargo)}${r.contacto?('<br>'+esc(r.contacto)):''}</div>`).join("")}</div></div>`;
  }

  html += `</div>`;
  page.innerHTML = html;
  requestAnimationFrame(fitToPages);
}

const PT_MONTHS = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function formatPtDate(iso){
  if(!iso) return "";
  const parts = iso.split("-").map(Number);
  const y=parts[0], m=parts[1], d=parts[2];
  if(!y||!m||!d) return "";
  if(EN()) return `${d} ${["January","February","March","April","May","June","July","August","September","October","November","December"][m-1]} ${y}`;
  return `${String(d).padStart(2,"0")} de ${PT_MONTHS[m-1]} de ${y}`;
}

function renderLetterFooter(){
  const p = state.personal;
  let html = `<div class="cl-footer">`;
  if(p.localizacao) html += `<div class="item">${ico('pin')}<span>${esc(p.localizacao)}</span></div>`;
  if(phoneText(p)) html += `<div class="item">${ico('phone')}<span>${esc(phoneText(p))}</span></div>`;
  if(p.email) html += `<div class="item">${ico('mail')}<span>${esc(p.email)}</span></div>`;
  if(p.linkedin) html += `<div class="item">${ico('link')}<span>${esc(p.linkedin)}</span></div>`;
  if(!(p.localizacao||p.telefone||p.email||p.linkedin)) html += PH_CONTACTS.map(x=>`<div class="item ph">${ico(x[0])}<span>${x[1]}</span></div>`).join("");
  html += `</div>`;
  return html;
}

function buildLetterHtml(){
  const p = state.personal;
  const c = state.coverLetter;
  const page = document.getElementById("cvPage");
  if(!page) return;
  page.className = "cv-page mode-letter";

  /* Mesmo cabeçalho, tipografia e cores do Currículo Vitae */
  let html = renderHeaderBlock();
  html += `<div class="cl-body">`;

  html += `<div class="cl-meta">`;
  const cidadeData = [c.cidade, formatPtDate(c.data)].filter(Boolean).join(", ");
  html += `<div>${cidadeData?esc(cidadeData):'<span class="ph">Cidade, data</span>'}</div>`;
  html += `<div>Ao</div>`;
  html += `<div class="strong">${c.destinatarioDepartamento?esc(c.destinatarioDepartamento):'<span class="ph">Departamento destinatário</span>'}</div>`;
  html += `<div>${c.destinatarioEmpresa?esc(c.destinatarioEmpresa):'<span class="ph">Empresa / Instituição destinatária</span>'}</div>`;
  html += `</div>`;

  html += `<div class="cl-subject">Assunto: ${c.assunto?esc(c.assunto):'<span class="ph">Indique o assunto da carta</span>'}</div>`;

  html += `<div class="cl-greeting">Prezados Senhores,</div>`;

  if(c.corpo && c.corpo.trim()){
    const paragrafos = c.corpo.split(/\n\s*\n/).map(t=>t.trim()).filter(Boolean);
    paragrafos.forEach(par=>{ html += `<p>${esc(par).replace(/\n/g,"<br>")}</p>`; });
  } else {
    html += `<p class="ph">Escreva aqui o corpo da carta: motivação, experiência e o que pode contribuir.</p>`;
  }

  html += `<div class="cl-closing">Com os melhores cumprimentos,</div>`;
  html += `<div class="cl-signer-name">${p.nome&&p.nome.trim()?renderNameHtml(p.nome,''):'<span class="ph">Seu Nome Completo</span>'}</div>`;

  html += `</div>`;
  html += renderLetterFooter();

  page.innerHTML = html;
  requestAnimationFrame(fitToPages);
}

function renderCvListSection(title, iconName, items, mapFn){
  let html = `<div class="cv-section"><div class="cv-h"><span class="ico">${ico(iconName)}</span>${title}</div>`;
  if(items.length===0) return `<div class="cv-section ph-sec"><div class="cv-h"><span class="ico">${ico(iconName)}</span>${title}</div><div class="cv-placeholder">${PH_TXT[title]||""}</div></div>`;
  items.forEach(raw=>{
    const e = mapFn(raw);
    html += `<div class="cv-entry"><div class="cv-entry-year">${e.period||''}</div><div class="cv-entry-body">`;
    html += `<div class="cv-entry-title-row"><span class="cv-entry-title">${esc(e.title)||'—'}</span></div>`;
    if(e.sub && e.sub.trim().replace(/,\s*$/,"")) html += `<div class="cv-entry-sub">${esc(e.sub)}</div>`;
    if(e.desc){
      const linhas = e.desc.split(/\n/).map(t=>t.trim()).filter(Boolean);
      if(linhas.length>1) html += `<ul class="cv-entry-desc">${linhas.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>`;
      else html += `<div class="cv-entry-desc" style="padding-left:0;">${esc(e.desc)}</div>`;
    }
    html += `</div></div>`;
  });
  html += `</div>`;
  return html;
}


/* ---------------- VERSÕES (A · Executivo, B · Clássico, C · Corporativo) ---------------- */
const PH_TXT={"Perfil Profissional":"Escreva aqui um resumo do seu perfil profissional.","Dados Pessoais":"Residência, telefone, e-mail, LinkedIn / Website, data de nascimento e nacionalidade.","Perfil":"Escreva aqui um resumo do seu perfil profissional.","Formação Académica":"Curso, instituição, período e descrição.","Certificações":"Cursos e certificados: instituição, ano e descrição.","Experiência Profissional":"Cargo, instituição, período e descrição das funções.","Habilidades":"Adicione as suas habilidades.","Idiomas":"Idioma e nível.","Referências":"Nome, cargo e contacto."};
const PH_CONTACTS=[["pin","Residência"],["phone","Telefone"],["mail","E-mail"],["link","LinkedIn / Website"]];
const VERSIONS=[{id:"A",nome:"Executivo"},{id:"B",nome:"Tradicional"}];
const TEMAS=[
  ["tricolor","Vermelho · Branco · Preto",["#ffffff","#ff1a1a","#0a0a0a"],"#0a0a0a","#ff1a1a"],
  ["brancovermelho","Vermelho · Branco",["#e10b17","#ffffff"],"#e10b17","#9e0710"],
  ["pretobranco","Branco · Preto",["#ffffff","#0a0a0a"],"#0a0a0a","#8a8a8a"],
  ["vermelhopreto","Vermelho · Preto",["#e10b17","#0a0a0a"],"#e10b17","#0a0a0a"],
  ["azulbranco","Azul escuro · Branco",["#0b1d66","#ffffff"],"#0b1d66","#2a4396"]
];
function curTema(){const c=state.ui&&state.ui.cor;const m={relevo:"tricolor",preto:"pretobranco",azulvermelho:"azulbranco",todas:"brancovermelho"};const k=m[c]||c;return TEMAS.some(t=>t[0]===k)?k:"tricolor";}
function curVer(){const v=state.ui&&state.ui.version;return (v==="B"||v==="C"||v==="S")?"B":"A";}
function temaNome(c){return (TEMAS.find(t=>t[0]===c)||TEMAS[0])[1];}
function versionPicker(compact){
  const cur=curVer(), cor=curTema(); const T=TEMAS.find(t=>t[0]===cor)||TEMAS[0];
  const mini=id=> id==="A"
    ? `<span class="pk-mini pk-a" style="--tp:${T[3]};--ta:${T[4]}"><i class="s"><b></b><u></u><u></u></i><i class="m"><em></em><em class="a"></em><u></u><u></u><u></u></i></span>`
    : `<span class="pk-mini pk-b" style="--tp:${T[3]};--ta:${T[4]}"><i class="t"></i><i class="m"><em></em><em class="a"></em><u></u><u></u></i></span>`;
  const row=(lbl,pre)=>`<div class="pk-h">${lbl}</div><div class="pk-vers">${VERSIONS.map(v=>`<button class="pk-ver${v.id===cur?' active':''}" data-ver="${v.id}"><b>${pre}·${v.id}</b><span>${v.nome}</span><span class="pk-chk">✓</span></button>`).join("")}</div>`;
  return `<div class="pk-wrap${compact?' compact':''}" data-compact="${compact?1:0}">
    ${compact?"":row("Currículo","CV")+row("Carta de apresentação","Carta")}
    <div class="pk-h">Cores</div>
    <div class="pk-themes five">${TEMAS.map(t=>`<button class="pk-th${t[0]===cor?' active':''}" data-cor="${t[0]}" title="${t[1]}" aria-label="${t[1]}"><span class="pk-dots">${t[2].map(c=>`<i style="background:${c}"></i>`).join("")}</span><span class="pk-tn">${t[1]}</span><span class="pk-chk">✓</span></button>`).join("")}</div>
  </div>`;
}
document.addEventListener("click",ev=>{
  const d=ev.target.closest&&ev.target.closest("[data-pvdoc]");
  if(d&&currentView==="preview"){ previewMode=d.dataset.pvdoc; const pc=document.getElementById("pvCard"); if(pc) pc.outerHTML=pvCard(); buildActiveDoc(); return; }
  const b=ev.target.closest&&ev.target.closest("[data-ver],[data-cor]"); if(!b) return;
  state.ui=Object.assign({},state.ui||{});
  if(b.dataset.ver) state.ui.version=b.dataset.ver;
  if(b.dataset.cor) state.ui.cor=b.dataset.cor;
  saveState();
  if(currentView==="preview"){
    document.querySelectorAll(".pk-wrap").forEach(w=>{ w.outerHTML=versionPicker(w.dataset.compact==="1"); });
    const pc=document.getElementById("pvCard"); if(pc) pc.outerHTML=pvCard();
    buildActiveDoc();
  } else render();
});
const tx=s=>(window.CVX&&CVX.tr)?CVX.tr(s):s;
const EN=()=>!!(window.CVX&&CVX.lang&&CVX.lang()==="en");
document.addEventListener("cvx:tr",()=>{ if(typeof currentView!=="undefined"&&currentView==="preview") buildActiveDoc(); });
function cvBlocks(){
  const sub=e=>(e.instituicao||"")+(e.local?(", "+e.local):"");
  return [
    ["Formação Académica",state.education,e=>({title:tx(e.curso),period:esc(e.ano),sub:sub(e),desc:e.descricao,logo:e.logo})],
    ["Certificações",state.certifications,e=>({title:tx(e.nome),period:esc(e.ano),sub:sub(e),desc:e.descricao,logo:e.logo})],
    ["Experiência Profissional",state.experience,e=>({title:tx(e.cargo),period:formatPeriod(e.anoInicio,e.anoFim),sub:sub(e)+(e.tipoContrato?" · "+tx(e.tipoContrato):""),desc:e.descricao,logo:e.logo})]
  ];
}
function ulHtml(d,cls){
  if(!d) return "";
  const l=d.split(/\n/).map(t=>t.trim()).filter(Boolean);
  return l.length?`<div class="${cls}">${l.map(x=>`<p>${esc(tx(x))}</p>`).join("")}</div>`:"";
}
const PERSONAL_FIELDS=[["pin","Residência","localizacao"],["phone","Telefone","telefone"],["mail","E-mail","email"],["link","LinkedIn / Website","linkedin"],["cake","Data de Nascimento","dataNascimento"],["globe","Nacionalidade","nacionalidade"]];
function phoneText(p){ return [p.telefone,p.telefone2].map(x=>(x||"").trim()).filter(Boolean).join("  |  "); }
function personalItems(){
  const p=state.personal;
  return PERSONAL_FIELDS.map(([i,lab,k])=>{
    const v=(k==="telefone"?phoneText(p):(k==="nacionalidade"?tx(p[k]||""):(p[k]||""))).trim();
    if(!v) return [i,lab,false];
    return [i,k==="dataNascimento"?(formatPtDate(v)||v):v,true];
  });
}
function contactItems(){
  const p=state.personal, r=[];
  if(p.localizacao) r.push(["pin",p.localizacao]);
  if(phoneText(p)) r.push(["phone",phoneText(p)]);
  if(p.email) r.push(["mail",p.email]);
  if(p.linkedin) r.push(["link",p.linkedin]);
  return r;
}
function letterCore(toWord){
  const c=state.coverLetter, p=state.personal;
  const cd=[c.cidade,formatPtDate(c.data)].filter(Boolean).join(", ");
  const to=[c.destinatarioEmpresa,c.destinatarioDepartamento].filter(Boolean);
  let h=`<div class="l-meta"><div>${cd?esc(cd):'<span class="ph">Cidade, data</span>'}</div><div>${toWord}</div><div class="strong">${c.destinatarioDepartamento?esc(tx(c.destinatarioDepartamento)):'<span class="ph">Departamento destinatário</span>'}</div><div>${c.destinatarioEmpresa?esc(c.destinatarioEmpresa):'<span class="ph">Empresa / Instituição destinatária</span>'}</div></div>`;
  h+=`<div class="l-subj">${EN()?"Subject":"Assunto"}: ${c.assunto?esc(tx(c.assunto)):'<span class="ph">Indique o assunto da carta</span>'}</div>`;
  h+=`<div class="l-greet">Prezados Senhores,</div>`;
  if(c.corpo&&c.corpo.trim()) c.corpo.split(/\n\s*\n/).map(t=>t.trim()).filter(Boolean).forEach(t=>{h+=`<p>${esc(tx(t)).replace(/\n/g,"<br>")}</p>`;});
  if(!(c.corpo&&c.corpo.trim())) h+=`<p class="ph">Escreva aqui o corpo da carta: motivação, experiência e o que pode contribuir.</p>`;
  h+=`<div class="l-close">Com os melhores cumprimentos,</div>`;
  h+=`<div class="l-name">${p.nome?esc(p.nome):'<span class="ph">Seu Nome Completo</span>'}</div>`;
  return h;
}
function setPage(cls,html){
  const page=document.getElementById("cvPage"); if(!page) return;
  page.className="cv-page "+cls; page._src=html; page.innerHTML=html;
  requestAnimationFrame(fitToPages);
}
/* ===== DOCUMENTOS: CV·F (com foto) e CV·S (sem foto), cada um com a sua carta ===== */
function buildDoc(letter){
  const v=curVer(), p=state.personal;
  const nameH=p.nome&&p.nome.trim()?esc(p.nome.trim()):'<span class="ph">Seu Nome Completo</span>';
  const roleH=p.profissao?esc(tx(p.profissao)):'<span class="ph">Profissão</span>';
  const ci=contactItems(), none=!ci.length, cl=none?PH_CONTACTS:ci;
  const pi=personalItems(), noneP=!pi.some(x=>x[2]);
  const photo=cls=>p.foto?`<img class="${cls}" src="${p.foto}" alt="Fotografia">`:`<div class="${cls} ph-sec">Foto</div>`;
  const nameC=p.nome&&p.nome.trim()?renderNameHtml(p.nome,""):'<span class="ph">Seu Nome Completo</span>';
  const headA=`<div class="s-top-w"><div class="s-top"></div></div><div class="s-head has-ph">${photo("hp-photo")}<div class="d-name">${nameC}</div><div class="d-role">${roleH}</div><div class="d-rule"></div></div>`;
  const headC=`<div class="s-top-w"><div class="s-top"></div></div><div class="s-head"><div class="d-name">${nameC}</div><div class="d-role">${roleH}</div><div class="d-rule"></div></div>`;
  const foot=()=>`<div class="s-foot${none?' ph-sec':''}">${cl.map(x=>`<span class="ct${none?' ph':''}"><span class="ic">${ico(x[0])}</span><span>${esc(x[1])}</span></span>`).join("")}</div><div class="s-bar"></div>`;
  const strip=cls=>`<div class="${cls}${none?' ph-sec':''}">${cl.map(x=>`<span class="ct${none?' ph':''}">${ico(x[0])}${esc(x[1])}</span>`).join("")}</div>`;
  const sec=(t,b)=>`<div class="sec${b?'':' ph-sec'}"><div class="sec-h">${t}</div>${b||`<p class="ph">${PH_TXT[t]||''}</p>`}</div>`;
  const entries=(items,fn)=>items.map(raw=>{const e=fn(raw);const sb=(e.sub||"").trim().replace(/,\s*$/,"");
    const lg=e.logo?`<img class="en-logo" src="${e.logo}" alt="Logótipo">`:"";
    const inner=`<div class="en-row"><span class="en-t">${esc(e.title||"")}</span>${e.period?`<span class="en-y">${e.period}</span>`:""}</div>${sb?`<div class="en-s">${esc(sb)}</div>`:""}${ulHtml(e.desc,"en-d")}`;
    return lg?`<div class="en has-logo">${lg}<div class="en-main">${inner}</div></div>`:`<div class="en">${inner}</div>`;}).join("");
  const head=`<div class="d-name">${nameH}</div><div class="d-role">${roleH}</div><div class="d-rule"></div>`;
  const refs=state.references.length?state.references.map(r=>`<div class="en"><div class="en-t">${esc(r.nome)}</div><div class="en-s">${esc([tx(r.cargo),r.contacto].filter(Boolean).join(" | "))}</div></div>`).join(""):"";
  const pfg={}; (state.portfolio||[]).forEach(p=>{ if(!(p.nome||"").trim()&&!(p.contacto||"").trim()) return; const k=(p.cargo||"").trim()||"Outros"; (pfg[k]=pfg[k]||[]).push(p); });
  const pfRow=p=>{ const u=pfUrl(p.contacto), t=(p.nome||"").trim(), im=p.img?`<img class="pf-img" src="${p.img}" alt="">`:"";
    const lbl=(p.btn||"").trim()||"Ver portfólio";
    const btn=u?`<a class="pf-btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(tx(lbl))} ↗</a>`:"";
    const pu=(p.printUrl!==undefined?p.printUrl:(p.showUrl?p.contacto:"")||"").trim(); const shown=pu?`<div class="pf-url">${esc(pu)}</div>`:"";
    const dsc=(p.desc||"").trim();
    return `<div class="pf-row${dsc?'':' no-desc'}">${dsc?`<div class="pf-card">${esc(dsc)}</div>`:""}<div class="pf-right">${im}<div class="pf-main">${t?`<div class="pf-t">${esc(t)}</div>`:""}${btn?`<div class="pf-act">${btn}</div>`:""}${shown}</div></div></div>`; };
  const pf=Object.keys(pfg).map(k=>`<div class="en"><div class="en-t">${esc(tx(k))}</div><div class="en-d">${pfg[k].map(pfRow).join("")}</div></div>`).join("");
  const main=()=>{
    let h=sec("Perfil Profissional",state.profile?`<p>${esc(tx(state.profile))}</p>`:"");
    cvBlocks().forEach(([t,items,fn])=>{h+=sec(t,entries(items,fn));});
    return h;
  };
  let html;
  {
    if(letter){
      html=`${v==="A"?headA:headC}<div class="l-wrap">${letterCore(EN()?"To":"Ao")}</div>${foot()}`;
    } else {
      const chips=a=>a.length?`<div class="chips">${a.join("")}</div>`:"";
      const mk=a=>a.length?`<div class="mk-list">${a.map(x=>`<div class="f-row ${x[0]}"><span>${x[1]}</span></div>`).join("")}</div>`:"";
      const dp=`<div class="sec sec-dp${noneP?' ph-sec':''}"><div class="sec-h">Dados Pessoais</div><div class="dp">${pi.map(x=>`<span class="ct${x[2]?'':' ph'}">${ico(x[0])}${esc(x[1])}</span>`).join("")}</div></div>`;
      html=`${v==="A"?headA:headC}<div class="s-body">${dp}${main()}${sec("Habilidades",mk(state.skills.map(k=>["f-sk",esc(tx(k.nome))])))}${sec("Idiomas",mk(state.languages.map(l=>["f-lg",esc(tx(l.idioma))+" — <b>"+esc(lvlT(l.nivel))+"</b>"])))}${pf?sec("Portfólio",pf):""}${sec("Referências",refs)}</div><div class="s-bar"></div>`;
    }
  }
  setPage("t-sem"+(v==="A"?" has-foto":"")+(letter?" is-letter":""),html);
}

/* ---------------- PAGE FIT (auto-scale to <=3 A4 pages, then fit to mobile width) ---------------- */
const MM_PER_PX = 25.4/96;
const PAGE_CONTENT_MM = 297 - 30;
const A4_WIDTH_PX = 210 * 96/25.4;

/* ---------- PAGINAÇÃO REAL (CV·A e CV·B) ---------- */
function cvAtoms(container){
  const atoms=[]; let hd=null;
  Array.from(container.children).forEach(el=>{
    if(!el.classList.contains("sec")){ if(!hd){ hd=document.createElement("div"); hd.className="hd"; atoms.push(hd); } hd.appendChild(el); return; }
    const kids=Array.from(el.children), h=kids[0], body=kids.slice(1);
    if(body.length<=1){ atoms.push(el); return; }
    const first=document.createElement("div"); first.className=el.className; first.appendChild(h); first.appendChild(body[0]); atoms.push(first);
    body.slice(1).forEach(b=>{ const w=document.createElement("div"); w.className=el.className; w.style.marginTop="0"; w.appendChild(b); atoms.push(w); });
  });
  return atoms;
}
function cvPaginate(page){
  const tmp=document.createElement("div"); tmp.innerHTML=page._src;
  const isA=!!tmp.querySelector(".f-body");
  let atoms, firstHTML, nextHTML;
  if(isA){
    atoms=cvAtoms(tmp.querySelector(".f-main")); const side=tmp.querySelector(".f-side").outerHTML;
    firstHTML=`<div class="pg a a1"><div class="f-body">${side}<div class="f-main"><div class="slot"></div></div></div><div class="s-bar"></div></div>`;
    nextHTML=`<div class="pg a n"><div class="slot"></div><div class="s-bar"></div></div>`;
  } else {
    atoms=cvAtoms(tmp.querySelector(".s-body"));
    const top=tmp.querySelector(".s-top-w").outerHTML, hd=tmp.querySelector(".s-head").outerHTML, bar=tmp.querySelector(".s-bar").outerHTML;
    firstHTML=`<div class="pg b b1">${top}${hd}<div class="slot s-body"></div>${bar}</div>`;
    nextHTML=`<div class="pg b n">${top}<div class="slot s-body"></div>${bar}</div>`;
  }
  page.classList.add("paged"); page.innerHTML="";
  const mk=h=>{ const t=document.createElement("div"); t.innerHTML=h; const pg=t.firstElementChild; page.appendChild(pg); return pg.querySelector(".slot"); };
  const fits=(slot,a)=>{ const sr=slot.getBoundingClientRect(), pb=parseFloat(getComputedStyle(slot).paddingBottom)||0, ar=a.getBoundingClientRect(), mb=parseFloat(getComputedStyle(a).marginBottom)||0; return ar.bottom+mb<=sr.bottom-pb+0.5; };
  let slot=mk(firstHTML), pages=1;
  atoms.forEach(a=>{
    slot.appendChild(a);
    if(fits(slot,a)||slot.children.length===1&&pages>1) return;
    if(slot.children.length===1) return;
    slot.removeChild(a); slot=mk(nextHTML); pages++; slot.appendChild(a);
  });
  return pages;
}
function cvLayout(page,mp){
  if(mp) page.classList.add("mp");
  const n=cvPaginate(page);
  if(mp) page.classList.remove("mp");
  return n;
}
function fitToPages(){
  const page = document.getElementById("cvPage");
  const wrap = document.getElementById("cvScaleWrap");
  if(!page || !wrap) return;

  page.style.transform = "none";
  page.classList.remove("fit");
  page.style.removeProperty("--f");
  const _x = /t-(foto|sem)/.test(page.className) ? 30 : 0;
  const paged = page._src && !/is-letter/.test(page.className) && /t-(foto|sem)/.test(page.className);
  const count = paged ? (()=>cvLayout(page,true)) : ()=>{ page.classList.add("mp"); const h = page.scrollHeight; page.classList.remove("mp"); return Math.max(1, Math.ceil((h * MM_PER_PX - _x) / PAGE_CONTENT_MM)); };
  let pages = count();
  /* Sem limite de páginas: o CV cresce para 2, 3, 4… páginas A4 conforme o conteúdo */
  if(paged && !window._cvPrinting) cvLayout(page,false);
  if(paged){ const _n=page.querySelectorAll(".pg").length; if(_n) pages=_n; }
  const badge = document.getElementById("pageBadge");
  if(badge){
    badge.textContent = pages===1 ? "1 página" : `${pages} páginas`;
    badge.className = "page-badge";
  }

  const fullHeightPx = page.scrollHeight;
  const displayScale = Math.min(1, wrap.clientWidth / A4_WIDTH_PX);
  page.style.transform = `scale(${displayScale})`;
  wrap.style.height = (fullHeightPx * displayScale) + "px";
}

/* ---------------- GUARDAR PDF (offline, memória interna do telemóvel) ----------------
   Usa a funcionalidade nativa "Imprimir / Guardar como PDF" do navegador — não
   necessita de ligação à Internet nem de bibliotecas externas. O título do
   documento é ajustado para sugerir um nome de ficheiro claro (CV ou Carta). */
function shareApp(){
  const data={title:document.title,text:"Crie o seu CV e carta de apresentação — Adivision Tech",url:location.href};
  if(navigator.share){ navigator.share(data).catch(()=>{}); return; }
  const t=data.url; if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(()=>toast("Ligação copiada.")).catch(()=>toast(t)); } else toast(t);
}
/* código do currículo: ADV001, ADV002… (sequência por pessoa/dispositivo; cada CV novo recebe o seguinte) */
function cvCode(){
  if(!state.cvCode){
    let n=1; try{ n=(parseInt(localStorage.getItem("adv_cv_seq"),10)||0)+1; localStorage.setItem("adv_cv_seq",String(n)); }catch(e){}
    state.cvCode="ADV"+String(n).padStart(3,"0"); saveState();
  }
  return state.cvCode;
}
window.cvCode=cvCode;
function savePdf(){
  if(window.CVX&&CVX.busy&&CVX.busy()){ toast("A traduzir o documento…"); CVX.wait(()=>setTimeout(savePdf,250)); return; }
  const docLabel = previewMode==="letter" ? "Carta_de_Apresentacao" : "Curriculo_Vitae";
  const nome = (state.personal.nome||"Documento").trim().replace(/\s+/g,"_") || "Documento";
  const prevTitle = document.title;
  document.title = `${nome}_${docLabel}`;
  const restore = ()=>{ document.title = prevTitle; window.removeEventListener("afterprint", restore); };
  window.addEventListener("afterprint", restore);
  cvPrintPrep();
  window.print();
}

/* ---------------- GLOBAL NAV / ACTIONS ---------------- */
document.querySelectorAll(".nav-btn[data-view]").forEach(btn=>{
  btn.addEventListener("click", ()=>{ currentView = btn.dataset.view; render(); });
});
document.getElementById("navPrint").addEventListener("click", ()=>{
  if(currentView!=="preview"){ currentView="preview"; render(); }
  setTimeout(savePdf, 150);
});
window.addEventListener("resize", ()=>{ if(currentView==="preview") fitToPages(); });
window.addEventListener("beforeprint", ()=>{ if(currentView!=="preview"){ currentView="preview"; render(); } cvPrintPrep(); });
window.addEventListener("afterprint", ()=>{ window._cvPrinting=false; if(currentView==="preview") fitToPages(); });
function cvPrintPrep(){ const pg=document.getElementById("cvPage"); if(!pg||!pg._src||/is-letter/.test(pg.className)) return; window._cvPrinting=true; pg.style.transform="none"; cvLayout(pg,true); }

/* ---------- CARD DO FUNDADOR (abre ao iniciar, fecha sozinho em 15 s) ---------- */
const founderSplash = document.getElementById("founderSplash");
let founderTimer = null;
function openFounderSplash(auto){
  founderSplash.classList.add("open");
  if(founderTimer) clearTimeout(founderTimer);
  if(auto) founderTimer = setTimeout(closeFounderSplash, 15000);
}
function closeFounderSplash(){
  setTimeout(backupReminder,800);
  founderSplash.classList.remove("open");
  if(founderTimer){ clearTimeout(founderTimer); founderTimer=null; }
}
function founderMore(){
  closeFounderSplash();
  currentView="about"; render(); window.scrollTo(0,0);
  document.getElementById("appContent").scrollTop=0;
}
founderSplash.addEventListener("click", e=>{ if(e.target===founderSplash) closeFounderSplash(); });


/* ---------------- PÁGINAS: SOBRE · PRIVACIDADE · CONTACTOS ---------------- */
SOCIAL_ICONS.tiktok = `<svg viewBox="0 0 24 24" role="img" aria-hidden="true"><g transform="translate(1.6 1.6) scale(.867)"><path fill="#25F4EE" transform="translate(-.9 -.7)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07"/><path fill="#FE2C55" transform="translate(.9 .7)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07"/><path fill="#000" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07"/></g></svg>`;
SOCIAL_LINKS.tiktok = "https://tiktok.com/@alcarteloficialmoz";
const KARLYON_LOGO = "data:image/webp;base64,UklGRoYwAABXRUJQVlA4WAoAAAAQAAAAbwAAhwAAQUxQSHwUAAABDAVt2zAJf9r7IxARE8BBLZgWQDXANLBmtcEAGXFEUXnuDdu2ZU6z/dtPuZJBE+wuBHdJ7Sn+4C5Fgrtr3b1FExzqrrdRN0rdvXjdBWpAghOZ6zpl/zBJZgJ5ns8RMQF+ZNuWbduRpLKABomSQUChAoCqkuC0EsrnuZK5Kpkrlef63r1nzd77JPY+57z/SxARE4D/J0v0PR/y/xKNVW9AVX5SlKK0Tg+2HGoQpClZmqysyl3/L05BZS/kuIYQgBgxZcbNj1n/9U03jO8VlJKTXvkIIRTenyDThBJTj5P0niRv10oomfVNL6mEqFwSzzH3AIBC933xIk9TyPvSpADQyW1CJSuQ0TS7US4Lcpq3rwONs393xjh7t1BCtTqzyVJ+37llVn1RiSgMPHak4IQjC/wVSFNZv7iI8XA4AsReK863nifz868TsvKATL/I0XgX8q5aMsBIz6KD5ANSCbTczdBbywdrKFGJQGDsoTCM8x5AKOTys17N/2UKMgGFpj+beORWAgKVaoD3HWlXI4DUr99RCyLos/U8SCFrfE7SLkKASlWiRT6/287vMqRQaVkAqgKoroTGMPpHf+RrabJy0bjyyNomtZcdH640gFaTN+++bVAGIGJq7R+T0HTDD9mQlYoQQzsACq2bIO28+a8cJEn39cbBtYCeDZAGtKkHUalAAFUkgB/+9Pf+e3fnPD5mtz+/faAEkBagkhVKCaDW4Jvffezu4zEV8/nB0n+3cXQDQGglKw2hFIDao9bvjsgej7E0U07ckvz2gRGZAJQSlYDUCsAZw+7+0ZM2tFSGFV5NFEak/+XuIS0ASCVPK6kVgDOm/PMbkjY0zvvU7Kk6750N45bkn0/PawpAaXF6CKklINtPenYfyShunfcusXeddd47G8Ujkgeent4CgNBSnGJCaQBoe/HWApImNM7TOevLKWK7ee+8s857Z6OSiORfT85pBgBanTpCKgCZ2Qu3HiEZRc4nOud8maYmM+hJX7azJoyTPPT+1d2qAUJJcSoIBaDawF/5k//f3fM5pmZPBe2emRl9Ylacz8/dfXy0rGcaAC0rDsjovf7z+K7ncVS83JuZver5PMd2e/Vxzodk4bZl3WuiwoWodt1Oku7zQGjZrRfTXjZlzhlrb7TyMWHckdx+XyshKkahJ2ki60zRXvS+dy2Tcx7j7naLq7dhFFpyDXRFjbChtc5p9twStBcFKU0r5TzmY9ztVue9d6bYbERQMRLDvbXeOXsVBCvzolSK5s115vHlw9m95LxzPorzcYGKbZQ2hNZa55+rjFraLdpT08gstTxfPj5nd/PeOx4/zqdE51oVIDGnfV9aZ2yCKgx4W6lm784Z0lKj+fz69TH6xHgJn8WCjhApQ/VX2/antc75EmYGb8sES60jWmou5zw+Prx49jlctAQqVQI9dwTDaJ33PpFRszJF+9ZbOmOmFigXLjN3aCFSpJH7NkaWUeK1ou/jMnhbTLfMfojsvR0hUyNEbN9zGE1rXCmVVeL34uqgmt07+46sX3IddGoUOnINcry1vrym4fdCBrPsubM7qoh9H6TJVF3rZ2FkgitHZcX4XSla9rqz26vh9RNZEKlRL7EnZtM4n7yF0H6bTUYLc19jdnt1POhHQqZCIOtg1BEXMnLWJnVv6pgCBlPLnLd21UAel0KnQmEGD3XAIkY2FVqqgK8pWGlWyns1sZDvSpkKjYf9r1lYRONNCjITK8f2TsZSTaYKX5P9IhNzebQTVHICmTu4vQYW0jjrkrOslMoztjpUqhVk2Ruc/SoD88kLoJOTaLef2yqsVEzOQIl2O2kRfoN55Aao5BQGneT2GlhE41NxfFJpZqn2nBvziy84NwvJN2IyuQBLyB2lOOeTp3dF7GXNwphnO4/ZrzKxkGZvYyGS0riH3FYtwVuXnG99S62Exn1yDvt5Juay0HWDSkoEr5I7a5biUuNb+87txjjzzjUs5ozkBOr8SO5tiMU0zvmUvGrZfHKjqY6XAvnCTevslzXxEEuYmxzQ8ID3RzpUgPqsVDFRAcW80fTJDPt5TXzEOJ+HTEbg7JPexvvgghRh+GaVyq3oXWZ7s4/jflEt9iOL+TZUMgrD6Qwvw8WMUqK96T1uz29Me7qM+2fd1kdYzE+CFMyiKeETCTYVL2v5uH4+vn723cIW1BlHa/htBkRSVzMK+UXaIhp3CrS77VZ+o90LsPnVVjAy3JuVGhOdbDabUVl+q17d6dvuYS/j/t3gTUaWh1tDpsDYOIdNLAsL/Y7Sd7bg4efXG90fhxd7a5jfIgXXMPIhf/GTfXSjmqlveIdmxRtwBjR98te/unS+zZWMXMi/+Zn4Spnja12teO/xyWhqhy2tLx8Q+8/NU3AFI9qIv/9YtaSyqzIvXPe42dW522CoUhEryR2V/deWKbiKEb1xpzBNNdE2w4s3SeElqNYZ21Cx7NIQcvmnBhBJzaLxzg7H6CqpqVYOVbhV56NxL041w+a1Svv6VWsEsNk/1hJJSvQyzjvLmBZqmZppm2OVF7VbLQ+ltKufDwYBEzHtsb8DlYxA8yN03ktWXqBStLIanvVES1yxnBm0MkOFymZ/LRV1fqT1nkNQUGXVqmQWp/KSVlZYWQ5olaaSaGRnf5IclHySkfc8DpcC0e5Vs9XKZ1qa1oy3MWYFpmO9cz5kTgoC5DL0Xh+HFEoztauHyqysMClTY6iyioqxyvTOeefiXSCTUphJ63zyANDLNbMrw7L5QkWaY6VUeL7I+TzwoBnrnLfcU0uIpCQ6Haf16ZzBp6mjmW1zMk9ZppnmdFUZZiR3V0+crPM+9P+REkkLmbmTxpeMz6tWBJMWE0yzSmrYshxIy8pieqDz3kW8BEFyCLCOka88zAMFdNSqQXV7GFpaplGSc7BKLEB1Rr331h9uC5kCif8xLiFn1DRFLNvOkPZQJ3MMsiyGKmUNrBS6OMNPhRApgEp/jeZSDGiVCZKtB61jWpy00tSyQr/C51EbR8s7ZzkXCqnUuJyhlgpqWnXwmvnAPJqaVqq1lsKIVi1qmvfGH2oCkRKJNoccWemZBAp2U1C3Q16rVNEqY7BKE/VBWTkb8japkFqN9TzlpceZMhOrPGPWUZQqzcxULEPpegYttdYW90SqpMgu0kvJnNnu1UpGkcAqzdTUCrSnMFCCjfhqukSqZfDSTrfKnHlSCTVDYnAzGjGUac/3DKoYLuIAqNSh87+DpeWDMy+UWHOoES+WcVzVXoXBxNDweSWReo1f7OmpM2deqWwZG7okiJW9fuAIVeIOn42KEPIH/yZ35jnDa2n7CL1JccVe9swoVtLhXdCoSIW5DEurHPC1okQqzcreBjXvvXM+4o46SlSIUMEzDJ13NzWTb5SZFmrxDoRZznnnbVg4EBIVK2TTH2i8T60SzzuwkFmlve6opbjEkDdBo6IVBsSN9aVZydC+1NDDLU17XctbnDUu4tZ0jYoPcD1DZ1Zpqb4WZVnZ6wdNs7LWGf7UGOoUgMQDjLorr7yR3WovK6pdGecie6QbJE5Foau9w0/Ny9VtXovV3lVTSwFdFEVjoHFqSjTcs5/Tc9P0Ja18ZVMzy2uGkZmHAKeqQtYeljjvvQXMC/NKtPQyXpnPeOSdc854uwAKp65Co60MrXeWQrw2vqC9sEpZk1fjXJxFk6HFKQSNao/QGOtBS4cQngU9FxO10ntnXTF/7Y8Ap7YSuLnEhy6hGSXV8Uk+E/OCeTUR32sHjVNdKJy/nyGaY1aZvT1TapWDeRuSt1eDxqkvNJq/SE6mVlmU+IKaSlmo2Yj5MyEVTssA8vp/38+5oOZkJt5oaVKplYfceha0wGkqNX706+sDtSy9pJZWqCBu5pn9+xIFhdNXBMCFf9HHrXO+VE1rwQq9d95556z3JqR7oBmkxGmtFFqsPUYTOmcTbqXazLz3znnnrYmTb3QDNE57DZy7xdBG1jnvvaQmltY667yLDLltdgxaohIUGuj/hmEUOWc1q8ASnHPWhxG5c14NSI1KUipg4POGriSytApDdd6Gln7nvBigUYkqCQx6uID8PKbVoJYJyejZwTUBJVC5KgW02bh395wx8/qA/OXhPgLQqISVApr9+Hfd/Zik+WDdc3kTQGmBylkEQGzI/X+TJWEUJwu3nl8d0BKVuAwk0PbSPST568r/BaAlKnsVANUnv/369DMAqXA6Sl2qELpUUZrSWpamy1YyATItppEWAwKllU5UgFBaa60EoLRSSmuZILXWWpaitNZaJaRYAIAopdxKoMKVQJlKoEyZULZAj/GjcnJGTm1Vf/qY0TkjJmVBAAITr7u2AyQEVM7kUWPHTJw6ftTIFoAU6D5j1Nhxo8YNUsgcP2p0Ts6oicMFMnJyRo8eOfEf0D0uWvfg3avmtQY0ekwaOXpsU0gIDJgwavTYEVWFwqM0zvriwV3yaQyP9BQKUmSfJLemSQihHqf1jiTDg7fWg8bS0Hhv+XxMZB+gcc6Gm4Hs372x3F57+HsnWWr+3bUhb4w743Y3hJK4wzjDbY0gZI27GbeFo4D5LOE77SEBjQ0sMifOEhJC6hUMXeG2nYdJ7qwrJWbSRLytlpTI3s4o5AfVoHERQ95XYxXJopfX3fUryV2tgemhDfnuP4QSuNK4j+oB0BjqQ/7dBB2+cry/CiQgRdYvzhiugQI0evuQ+9pltN3ii7kMAbKdc74HFCQaf+Mje6yTCMSzjuuxhHG7f0gAZP2bcX6fJZofoI24RYkA2fnMgwKUGOINf8ts9SW5HFAAFBYwouPeehBQGMaIf7QAetvIvSs1OnnnOFBIIEA/YyP+B5hPbtEjvLHmfKggQMZulvBWZB+ktRE3xwLRsYBrRQIGM+L2M79jycVQEoAQ6R/5H39kxDnQUBiS0FphuIv8Z2kS5yX0hwKgcRuNK+nc6AB/biFfZQnfVVoAaZjuI1fQoNkRetqI90Ocl881KMP6g7/RTodGosKwiDffyGK+piV0Kfuy0OptlvA/0OUTstZXDPnyUyzqjVb7GOdKKABKdDjIyA1pWMD332RkuAIdC8rlSOM3CSkACCWeZPzsFke9LekNpTCExsefffVPOp7okgwUBhY7RzIPolOhj7gIGoBE832M89om+XyqwU5GhrNa5pfLk85xObQApGi5n591OetlH+edkAqDaR1JGvfzWEhZ2gBIAEIHuIcmcp9mKvQIXcTFZTT6hXF/Y9NDfBXZfzLyRev/LF/+AVrDa6EBhZtoTXFJMS1/qy80htD4o9ucMVyHAOUTAESrIkZcjnScfdiHvL6M1n8xzouaHOKLMfQ+QkMWc21ZET/rfdxba2dBQdT81Ud//r3/jxPecDFiGMKIv7V5lpE7MQ6qjIFCCY26feuj4VFGXCkCUX2HL+GjIkGL0daY+DmN8vlikI4pxZF1pjyGf2VMdc64otGogkmObzZv2abpFQz5QY0AQxnxr6a1vmbIw+cgQMeE/hBAjdc4CY0PMWQutMYKxv2R5khXWmMLS/iSbL+fL2mhcQnLIwZ5w/1tcAMjy4I+UK/TXwgAGd8zMv0h+jPi3pboc9JH3FYL8hzvnM+pWS8j+yUe7yAaHmPEJSIQou6XLOGWTABYzNAXdhft/uLzWiMduYzKkJhqisyBVhB3Miwxv58zujg83gZaBrjHFJrXamKeKY6OdwdmG1PMrbXR14Rh9OMnOz89zPCT6mhw2BSZjRCQaPsdDT+9bPDYe06EPDkB6H7CfJYOAZX2L540q6Eg5RVFJPnrApn+MMv+sD+UuCZOkp89ysTimyRuI8m9d55geR/D4F+Z+EJdCIkWT5awzA/6QIw/QvKboVAS1d4i74QSQl54a96qNatuvxjIuHH9mtUb1q9Zt+auaZBi4bq8NatWLV++9paluUvWz4OqeuX6VbnrN65bnbdqde7yJctuzl19NgZvWLJ01ep1mxpAQAGDbn3/p9/27bxvUhoCDL0tb92qO0dDQiErb+MwSJRb4LQUKL9QQJXaderUBIRC+QXKVrpUBQidFovFYoGOpUmpRVAlFosFQZVYLBYEVdK1Ejo9Foul6bRYLJamg1i61kGQnqbTY7FYTCaoID0NiSoWCEDqRJkAobUsJcUCKZUoVSBRAoBEkhIARKk4JQU6LZg5a369Ggu6ouPcuufOnz1jTlbrxfPmLmieNX/u3G4QwxbMG18PZy+YO+csZEztB/S+8eIO6Lxo1uy5DSCAHldfcp4EADV5WnWRGiFVqVopoXAXDxXEe3ZjwTnXs88jJDnpOhYeKpkzjGHhyQvSv6V3uxtuYmHxoYGt+C7mFhXaow0e47GjJ/oiwIyTRYXHu0FK0Y+cD5UgVNlSCCSpsMmuuvaSakMMP1zl+p+58PBXExvk2nuuvKXhKHv3TH7dYE9B5we4YIW9YhnvP+PwU/iY/11xOx6291w3NwaJLXzl2jvqKi3xX9o3q0itkHT62bMWrVizavWqVXmrOwCbuP/wk8jx+Szx5+MM8wmwnn/n/9RoNAv3xvOqfl78yn6OyOPB/BMT6x9/Guf/yr8fkY+wIP8zBYlBX5qjLzUDRHbR689EPQQg0X1T3urVq1evXXrhiE71UaXvgnmLFi9etGjRwovaCWwyV0wchsFm+aM0Q2WH6JMaYrVZNW5a1bFmWzy/jt5lvvr4UnG7+dS/h6YHn8O4QWO+ZKc7zM3jRsQg0W/W0C1c3Ol/sYHHj/FBdO0GdLxk4aLFixcvXrhwyoAmSFLjPv66e+/s7ry9xucchXb8vgpu54HdP08Zxssu5+O197KJBh5jz3uZ15K7ah0p2R39kvkU//r85zEI8Dq/OnZ0QMFP7eKHLrvmBLt+faIukpZa6TKFxOT/PPbf5/rUf2w2Ojx8LurcfUsaRv3r0f8+3a3944PlhkfbLLkzEwGmbm5b78FNre+8WPa899WHz8X0fz22efM5kGi98s3NQ3HLxS2fnAlMeLLrRRvSIXXZSgqkXiCFAolCIHmBlGqF1AJWUDgg5BsAALBRAJ0BKnAAiAA+VSCMRSOiIRpubuQ4BUS2AGQL6uHz23zLOU+tT3i/LdIdHefT/G+pf9Lf9T3AP7V/afPC/bH3Hftp6hv2f/Z33nP+V+1XuX/w3+p9gD+j/7P00fYo/bf2Bv5T/ffTM/dX4Lv7P/wP3E+Bj9ev/z7AH/h9QDOQ/vPgn+N/Kf3L8sP7n7O39V3+efP+R6F/x/7o/of8H+5Pq1/uPBv3/f2PqEfjv8u/vX5kf3733/Wv8h3JOef4b/k+oL6xfPf83/cf3O/vHo8/x/oT9fP9b7gH9A/pf+g/NH+6e07/tPFF++f5n/Zf3v4Af5N/Uf8//e/8F/3f819KX8J/0f8n/pP3A9on5j/dv+V/ff8z/6P9f9gn8j/of+m/vP+L/9f+P////w+6/2PftZ7Kv66/f+82G5qgPFw/dP7okmBTyfjT+JFM+mB+9wfAUhlRAlAGG9WLul/pdZyr7N/bPNlCdhVp/YPCkKEZ7HmpB4fF4RAr9XZGQGxsTi9Tnv83jwuMwunfrz16H/AVcpMc5dk6dBFlGBc9kh35cbWogt7Rg52X00AGrliv9WYNj0EHqtLb6J0IylVtSroEhVYy6bkAYjl+MISsHTMh2Sy9Pr8L0IEjH4m65B29X0cHn25ZKZCsC+419oi+/KjVELSVQBt3wzX9foqwtUGCtUc73D05pqShf8upGCiWq2f9q5vTqyfS4sHPJrv7PSVxZLDNgtkeCrLUz5/n9Hr+VtC6OzyMCWy9hbqiEFYG6nMlyp7utHm8EI6xaRomOJqaIb6W+DbKs1Y66q1uwn1YbJRGQDsqTv8667yIfINjcM1nD1Pl3jI1sFH2Qj4mqvBLE3TK4ifk2xZFtEgtLNZdzwbkxzgAAP7+0BwL8diZCdhLGV7i+Gg4HW2VCBXkGRkuv+0s7JS9UIHGmcANYTtm/yXdGehrRQ3gFpF7t1DyiYz8wQHtBw9+9BRF4rgVa+DtXkxKfTzNnVYL/+FNbtYSNIFd5B9o7wzuOpOzkC1d+/7hB7Vb8eEHshDuMd67eJ0YDO40yoV6xh4DOSZZE+LvhsmigY0qSc1TzovoQu1hJzDBzNBl3Wf9Zn77HiwODh1m7OUCVt3mnz0nb56pk7CDpd1gDHrbpy6fxNdE2nHQPb3KDM3MaKKMgRsGrk95EAsiTUiyH6WxnZ5VwhXWhrDx2Q3mKvG9avDrv858nRithO9vAqM6q4IyMmmPTv9okAw1yo4TTLvPEwe+h4WVW6PBeKwMVUW2w3VrpLq/XX2izsvic3BG08fvdENnbsgwHQCZuCsf9CTKebPpAZn36gmqx7KLHgeV93ZxYJ+qEWw1fuZVuQI0dNG9+nleZrjX7/O5CFgxFMc3x46x5EMtWIFtH6Tgij/aX9hx/+ev2xDSHAFX//w6nG818kOO6twprwqj5wF7gtf/VCLl6S2/nr6ff6UPU93/+mmJDAS+5h0sQvrOq9y2oksVcEZmRklIF11kom7WRZSPC48t6rq7lXS51vjcL/IWfNbRShFOQNT0XSVHiNHZHC0WZWUA9S7h2e1fatuOtl9N6rB21VJeUU2pZV5+06tJpx4bcMcVVtX/XclCYqbe4J3pZtuoTRwLCdo0kXNhk5rEw3jIDKQpil0GFdwlboqMozEZTjG6ZkcLY8dEO7XRDzb2+j8TP8b4fzxbHmL5TWLeGZ8wZKplVgOIFdBN6QN8RNV8mNKOLpgict1a+Ihb0+v+5TmLtfg8xlQ9wGGZjwRjlfDAVDhj6jBAVy/LFDG19jLyzHT/I7Hi8lbcvkbDhy4PtEsK+N4eGNIAfr/Gqtc4e93Ih23CJe8w0Ht6rZ5Pnf/ix4tiDrlpB0M1sUv5ufGuWBLVD5xCHci5gCMSKiPiDeq+9HncaQbHX+8uv01csLZRtdqNZaqN6cl6nIbhvDOw1Q9Ide7mp+XgSNN2U4MOWElwzRsM8QTDwHzi3xABE4UTDNV5uireKXqcV2zSxVOtPiptgLY5F6EUc9IVOuPkGFha8dUk+xpF3kBtBy5JYSFgRC5Fd6sBApZeSrBvpMYac9/WNVVV8mTdenRP8z103ZzzyqSlDaljIJEOOmh1TzZn2FqCRScjFBzU12nhDRZXcrTbVx1Li+7uzeCkvsjvZ0sOPLdVeYFJCYxHdQLyEVLYiQT2ndRIyjkc1KHnD+QyTpNZgeVDehPhrmOTULzB178EXqfysaas5Opt4Nh44o/U8PUqTUevTrOGvTGqczKNcSKHR2C3bCokf0Bpy4lnXTeqcsMamv3VEhHYd1mY/aOsLTErLPW3EW0cFU099LOe49LK+KUasiCy9HZtxYmBz4ywbFbwnidWg173Ztbjw9nsj22DZeYZM3QBrZZMfEmZuiQnQCWdgpWjxYEu1kG5xQdaxqfsNYnpjWhfvSsisnkiFPEJK+khb/9daeLPfXkBkjs338gy0uHapMuHSqs+5KtX5eHeWfRWMkjt4m85U+uRUX3KON8nZsD1y6KVoCBJ3spJ5zMz9goz5+Iy5ywazSiMTRn3zABekAPBYEBZDYAx0XJuVdfPy7SKQSBBMSlTIWCmFoCEiDoXGDQKMaK0lijIf9oRFXybYybiqAHFBNAHcaTcrj3/Y6xyl/zV3Uh7N/XjE4D9hwboPSs76pts9ZeGHqN1x5pX7gjstgzTmE2pCnN3l5msmr7rR0RD71p/0oefmL0cwHejfAffC4XqmUecHiSreOOfFB/GZ6c0my5GLwVNgA3HIA5XszsnZkmyfM2EDAxcDtzH2ISLpCjneWtst3n2/37yreIl2T6oqov7WlomrIZDntvix0VNfdol0CEfbTA3ZM/0wYU1oQGg20IPyxzr4vza1jQUvy9ZCHtNoVNLr18tex2eEzHd4L6U0O6hU9ejdzOibInthX6hjSgkFxxnjRGb/aTdP6n8urRWy/rhnYVJVAPcR/5jbAq9k7bsZb/0Nut+9MkZqGw/2Db1+zwFuhg6x2Bgws4PgY1X52Mjv+e4Cnxb95VPi/x+hPvsnhgqieRtN9sXLpom/MG0NfgY0w6Zgio35+E+XU5HYa1XFT1Yf0+Avt7UPzZHMUlAQwMTc/XsUq2p218eO/m1beCDQkYgpT7Y29uQrE+kmjvwj5UpP97I7d2T18oeFVyXi4kW4d6EJS5ePcZIXWpZ4gBY7iF5E+IvuCAmBxXkThyzUvuuHkfkh+qqv0N8vi2MB+m591qxBgGtxw1QYdGBk0aK2i76mR7lYfBE/cGDhuuDtP2xCCBH2HmBLBvwIgcC9vD/NNp+ySOC5sPgBuc+sXmUxjVR9pZ/spok60DPfCn+eVGPOLHy6O63jyWbr/mPWuxAEwwxAl01k+EdPgdHfxdSACpBjOnBXjwGMqISKO55ty7vJqyIA3aIDpP01CSCLqOuYuawQ+Kk/tBWrhsmLVM4Jnf6t8rXpXtS0uCwQMwlaatx7c6vuGiFeuqmRty3uNhnZE/ku5iZplL8MfBw6jFPfAGUJM0gopTaDB3yGq2UEKN0uZUVAk/xEp9a2TXQXq5lWBRnpSDg7RYarYETE+D3OzFQ8E6e1r27xLBonVNTPh/DbAXJNr8RN41znkSqcL8gsLEgPHmpDC8xgYzaxFtKm7+0LyM+pZn8Wogh+uev/PehUPkn7T0X6KXmQZBqt+59/zc/JuOnz1EkpTRrweVkdd/PDEF+6U50Q6qSY5UuipsWKIaJZaqnVklky38ceaFquN5yQ2+V6E9WK7AQQ+/yDCihAHXscfBn7yz9JhXsk2gEYOIzmkHbElkEvNWJH6aUogXO00l4EOvmYm1Aj7UQkTXt4WfmtaBxKdzpGoZS46rqygHF5fAoMOKJRwkFV+SmWnRHx49sMDvQ2YRVyEb1Xdc3X6rfypA0JC/63CVcTCP/xaBKWevWkmIaBr0vXfo0FCdrxfyQslr/Hi+BpD67X7oZLcIpP3yQbuVxl1H6M/ilrZbEK6cnXoiNPXS2DyVhDHCuhhuq+W+hbibspfLzvVVZX6sRqHhCB3uA6sr3aakM+MKYxsdDjoBnjDJ3a6F4qn/YuiL0xG8hfA+YDBirAI81Ed5xN4eC/bbIIX+QtRNl07T3nOOht81/WhJBHK7W6zI2O1+qnd2xry65j53BhhqZhRRdOFUe6j6z2YC+Z7sR5RVtSrTqtyG/2nA32HNSc06IyvWmCIpq584Foff4cLM1PK1Hjr+z+uevVPIFIKB79+gh9VZo7JloB2g7RqsB3YvkYK3vu6r4GAPu0nEZd/D2jECPmVhnXEN2s5KkgiTZiQ4t8J0pr3t+/27zq/+jqMgwOqU/HG2prmJ3j8X02bYVIDG9uenyq0hpG0z+ctKw8S/HQUtStn/aQlbXfmgN94u/dPaTFq6Z7/ohWMta9C63e+MkGftr/UJZKvhgV+tcp9ViyBGy8aydKMSYJvTeqzFz/IuZUxjqciPC7e40vXsqQpXxKgWTmBIFzJFjjI3vJV4oR8t1mCJsgUZnILnrkorNomhN+AxA/wHeIN/cTYozkbWARMN3sWNvqCSabzGn2gzGW8LuMBwhsAPA1n/diZQDxQr2QvvNOyCOPqN87VL/NbGIJCn0giFaIYqAktfiOnWauY+t7oWTYNJDGHC5pMyysCc4R4M3+MJ5LHBgZxEvyf5MycPEhrfzNC6SgkOhP66cCgPMaESgNghhBKeEywjXTk12tUwtVBoR5ulGQoW5mX2iJyheeOMjxCaKZNvTac2+lMLBgt7bkGpaHFNnwjR0uA4I+YuVhs6QDhWRLmdmALMu8KWleVWMv4Fz+sgxhXT/FueXwUOlGMzWEEaJl6JOMfHfKLFk76m10wXe+ASad8rqgNInYhtaL9yaZQTnza37Ko7zVcDcUfME2HcsNDkgc9UOyrXl+eV00+V7dN1KXC30ScDqXiLESGHkdGAjm9ydFBmOvcJ9vaFykoOQe/jthpb6m7Vy5DlBoLWZ1IAEeOURsCbVH5TgCstIR33DzrqnSD6ahj0UTvHQDR3HmuYWhJH8rOZXMIAV6KgMZC9BMKixF134wlxsfAs/9WFZwHgwHSeqHj/3+PlYtXR/6t4Vkg7f/c7z0RtWhFn9E37qZx0bm0wXTImigblu4bJEH03gUjZc8aoW7hT168M9w4gf4EelFN6VkMkyPqF9rA36Jicnt1ToMObOWl0vgmLtFCQHtvhX7umKFhHkn7snZYyleCjNc5YJcnUbVSKIY66F1KhBG96cbVNAk1HQnkT+lHn/Glt3sOAP2Y+KedIaPY7zz4DR5S15Uyadp0xF3GGnaWyXJcyAWjApYLJ354uYFf2IDRYSHiBaRzVxCu28aB7iw1y3UJtmwxMTZN9s17l9Uv0xnfEVcHB74C3uZ28GrXpckZ60n0rXIhVu4P/ftc7IPItupBemeQhMLhfoD6smUNTyI+IPT046p1MQmyMLUR9MCqZj7qGr/8PF3UnFrFgst6+pXqOfAjYyi+cfaBE4e3UNNpuxMqByKNUescm9rhjBn+ukOupEE1f6rZoPbrEpE9QBglDL2mXlmthnbBxZJO4jj3ZHN7yoMvMXnsLEJ5KuLxjfamgsWvsuiydDozYYMNeSav4pvl+geu0vlMkKkq/VyFx68obf8trM6VwNeqAHwi012E2DWR1tPCF4u1DYQvctkEZmCV32YgjwBXkB4y9n/5RFY8EFQPh9z3DQfF6GOCbkSn4aQ4Tn8pswhEgIaHkHlV3RCejZh7VtGqTw9cYJedL6ru3XVISFwSpA4Sl8cMy+0Y73P5euWUl6rYzNS4YbBmjOcc250mS8mn1vzQVCmUDnw2z0q2xWk8Zc2KUb7IVTTl8LiOpQxMFazeGMVEHLPbxWAbKWqxfa5B33omvwLCHXY48csp6CS3QYR7ul5FHwjJJhsdyvT24cVNYtgH1LkNW4tl9OY0piysHrqVX6RRf5JEKrfyeUqES1/gyGMiCUYgG+z8WyDcny+frppsusww4uuiuQKcsJ4uPc/F7oFsPZXtYeRy5Ca6yxP6Q2KQz5R2kyYWxqxgycooK3q/Epi9iNiXFpvqnobjoSmmtfLAap4eS5ZD+XVWnOMw/JZIZ0U2rB9/nDe0Dt2NUjdYuPw3C/Q6ezEZqnQ01mcaCmUcl2xfbYp7sXpvYWUTvLnWwswkvIk68C34PbpY11O50P5hPITZV/o1LoJnNfx6YE3p/8K0pmNdLEVmJaE+N1f+oA4FrYDOTUAnJfEs1RItw6qIyobIQAIDUPBUavGs/3qvKAEuzoEDE0zGvU8VBStF1NJgFXyZy5AnNvafoP7HF2C5MmzsHZ/6k4kwUomhM6fiUZmjeRA/M0HIR/8AgQa+O8z6fJpvZew37XFPwvOsD3eTN5KonkQ37D2FrryEOWM9iYBNI7OjmR/MOp8PZ0Z2M6WMq6rVjy0w8xy+Gbjdxd9x0mwYT9atUV/X9bx0a6f+3Sr54TsuLr42XCtuvmTuq3UmQAvkwjGhLT2fhkAJVeZrxe7hvmTxnDNwDRmxnks/p78dd5LnXT3TtyiZkzJzWLojkPEPmmqvVQHYwnHakIsafIHg2n+e0pWv9BzGrXHSpkVgrENXQrcJj5TBIt6cJPqP+FySL9lvKlYBhJpyzab1YVMOwcmhGjQQkxamD7favy/NzoqlpguBJceFPRS6K348J8stdZXKfKEpzzxC7g6SrICJ6e9WHnb8vx26ncRRZv7ZcwDKMXAhURT8vkNme8NAmN3tq2uVeJeGOf5EOe0mZIZoKSKKHChwXxATRzica6dwdSZw6DdIancz8eqGRLpr2KNqsjqm21HDW8rGscAftJI4vl5XaOT7oOlUNqHIp4Zioi0AMYKcUIkVK3tb1iN2qsfINpWrw7z3SGeqh0UdAt0QuKkBRj5E6sMV5WyHmvPaoWJbyAjCxQxlJOQjUO5aNDBV+Eiw8QqxiZ6UWj4qUhwgmU8m6hW/LqJTXglebbA4ySIVfoWaPGuXY5so7D3TFq6pXcatJvT3KwnR+Hv5d778hWUsGWJq8d3fibyClxlDn2ZXMnb+B4TwUziZTIfw97K9+gNYiF7NxRQYdXdO7UlpsO5lxaL2/rib90WQ8iAjvy1D+f9FpeANYpS/APLrugAjSrRFLW9j+nqv9NhvhHk+XO9xL3tZHBqn6rFN3j6d3TfRWPz0fju2Zr0DpiXKvfo60r2Px+nThdO+F/LsEa7CO7E+TpO7DOlFrEKKUqMU700wztdW/x/L3Th6wLglD9eZ+9X+X2yEdtzpKliEVTaV8i5qdAkduU15xd9IzP7ofNnO874efbW+sitBZrfEbSjmLGgMvAUg+ozJ1DblE9iOhDJBn260jsBSUp7D1/P/EFAcgZDC+lWiP8qhG6ny+k+82hXNUbgCvgFW5freiHR32ToVT85pkxcFHmKeCRf2VdlIanlLf+gc6dQknVg1gal9Bmhy0DAv29PJg71Wt1sDNL69NdCK5qAOp6lSNFzMk9X0jT6Ed+Zof6u5COtWbaO8uvl5mbwTU5pX73PqsdyZ2oyJkvZnwrVOiQAqyyJXKDuqSjscNEY1mqiSDBu+7QUblJWad/5BQ1rj1l1wir1WZjEvT89M3fXk/4kob49nGYrOQwxqoSyOeupQcIFhxNJdZDBOpNt86nV3V9tf5h86gQd7bsPO3RrUjvx+7pYq4ai2YysTLH/GKlrRtEw3WjSVqGlkhaA9K+fvuRYLXYF/9fniFbNZiWy/YVV0+Oe99oMCEC6vkr7sExdvkalFOE5rNQ0BDDnWPmmomf13yOhzJDiMQlcZ4MlpNtnQ7OLHNuSTvg6FfYweNbvUnu32iqc9Fjihmjce7/iKu0akvrZspRAePutr5Q8pwLgq+WE+AcRG/iX7NLVe62QdlYYUXX6ZlIzo2ZZT4vKf5yfaxuRXZAcgZYPbdjzCjQJv01VLni669Rl/u+cEGAzcE1Oh90M6NKfTCAC5akd+wr4DstRmFT59nVFdqSz0Usrj3RAQRSpf2iryUm4zrBHKempoX8MnHdKtZwbcbYfQFQiV3Ih1dzMBbfm/Uu6a/NNZl+9g0UsYQ0fLpCQ6zbqeP3deT9sUD7FWqeUTZF4ND/dIM00qpa02K/5zZg21efzd9UVJ3f0Mj41MvnpQ19H+nY9ub/Lpz3ReNbroAg4oqfRVxjJgDiGEKter8Aveu1wDZQI5PVAHLedoCeXKA/CjaWbA9e7L7NgQW45SQ8GfxOtHSWv/TmLWXdqbkXLOe4hfxw33AEyZPI3fs6T9VTvpBggt1tVaID4/UOi7gnjyiFtMW4l/ldv9A14ES6ngPbGXZ/j1RS1vkmyEuFo088Yg06qKFMfFW65+goa9kv6m1QWnejhmoAJfmT6qNlXhFu9STzaen/EEDiTxxy85RFP0TJggD06RwrPsLyGoUVLrWuxJz+AKjon4e4g+NUJyDjwJsUz0z9mFkg0j8NKUHGmSOiEH5f2VpVUwOKv2yWxYALAUmLv8nNGN1WNKA36AiZKv2UI13ellaSwLN6jCcj17JjmJcoUo++LoW23RaK4qf00d1HYT6RGguYfpaekWB+anDcO7HDi6/TWvBjivBqpjz+IF5Fpg+odZP+kghEon3j0aF0T0yP8ABfjQQvVOLsUjgH+v0b7Bn9te7jemF6qE4t2nf9NdUxh55GS3kpFUvlSon1pDOBxHScukq4XGgYA/Ky+AWTnnBXfyuF76N45E6OF/i9NGj65IjMOpKuqsFUvTldusfoPHOpCQPyhKtENZO7WT/uNw4IXJI9jdUOPomV4Bn/g+P4VqlBhKH3S5TvxD6VEx6VXaFerfY4Uo5urUMi9R3oEGwxTTcjcvpHEwia3JRC3qT4D81HN04IKHvTYvBcvxwx8XQzCCBWHFh7anzlkAaY4N7fo3Lh4qIUzSJiBA86VHGJsPjr92d0NfjvNp7NqDn+EHL+UyN11T5ACiVEuawP5z6iFyw15d6QbWr/LqiNHiLuo2jn/WNxmiRvExietlDCtf4wkd4urYGs61azhn3oTLkeEAmzdIToxU+P2/iUdjysnaI9Y8MhvTpOEDewbdmABKckkX1Wt6kSYNpu/zOkXDceWkhbt0sytgTWjdQuA3zRJdugz5zWlvS/k4f8/YSIHns9yHM2BNDliZnVSkcwutGGmgpRz0qsd2fBxVYWLp5FKajzNHceI0pPHXk4F4tse1d2PzPuOfcCTNx93uy4SUsVZ1n6IGX1erLyT6H8kGLIjmk5PhskCoWqXxRNq0VGzHQG5sq8F4rqLcf0GNidzW1TzMIvnozbO9ET9QBcp/OJ7LA7M78dNh5Ffa5H8DXF/CNlnluMN/oEVFMP8+AqC44LUf4NQ+Msz952wf8fT3TXupFftei6g3uRoDB0CCqn9lzA+Ma6HRB1Q2xBLjIQQCzZqE7EkbaE2OGA0HubqFbFxHCAUyqDEhsY4t3qnkDZVjGE7oK98nZNi0t5B57Ze4Z3gHbgHP5LTuuUvcxu/RB8XYBO5tB8mF84zYIXYfwvC6OciabTeAAAAA==";
const KLOGO = (s)=>`<img src="${KARLYON_LOGO}" alt="Karlyon Enterprise S.A." style="width:${s}px;height:${s}px;object-fit:contain;flex:0 0 auto;border-radius:12px;border:2px solid #e0e8f4;background:#fff;padding:2px;box-sizing:border-box;">`;
function pgItem(icon,t,d){return `<div class="pg-card pg-item"><span class="pg-ico">${icon}</span><div><div class="pg-t">${t}</div><div class="pg-d">${d}</div></div></div>`;}
function socialRow(){return `<div class="social-row" style="margin:0;">${["instagram","facebook","youtube","tiktok"].map(k=>`<a class="social-btn" href="${SOCIAL_LINKS[k]}" target="_blank" rel="noopener" aria-label="${k}">${SOCIAL_ICONS[k]}</a>`).join("")}</div>`;}

function renderAboutView(){
  const sp = document.getElementById("founderSplash");
  const head = sp.querySelector(".fs-head").outerHTML;
  const body = sp.querySelector(".fs-body").cloneNode(true);
  const act = body.querySelector(".fs-actions"); if(act) act.remove();
  return `
  <div class="pg-title">Sobre a Plataforma</div>
  <div class="pg-card"><p><b>Adivision Tech</b> (Alcartel Digital Vision) é uma plataforma digital para construir, em poucos passos, um <b>Currículo Vitae</b> e uma <b>Carta de Apresentação</b> profissionais, em formato A4, prontos a guardar em PDF — tudo no próprio telemóvel, sem necessidade de Internet.</p>
  <p>Plataforma gratuita, pensada para quem procura emprego em Moçambique e fala português.</p>
  <div class="pg-quote">"Ferramentas que simplificam o processo, currículos que abrem portas."</div></div>

  <div class="pg-h">Missão</div>
  <div class="pg-card pg-mv">Simplificar a criação de currículos e cartas de apresentação profissionais, de forma acessível, offline e segura, para que cada candidato em Moçambique se apresente com clareza, qualidade e confiança.</div>
  <div class="pg-h">Visão</div>
  <div class="pg-card pg-mv">Ser a referência moçambicana em ferramentas digitais de carreira, abrindo portas a mais oportunidades de emprego através de tecnologia simples, fiável e pensada para a nossa realidade.</div>
  <div class="pg-h">Valores</div>
  <div class="pg-card"><p><b>Simplicidade</b> — tudo ao alcance de um toque.</p><p><b>Privacidade</b> — os seus dados ficam consigo, no seu dispositivo.</p><p><b>Acessibilidade</b> — funciona offline e em qualquer telemóvel.</p><p><b>Qualidade</b> — documentos limpos, legíveis e em formato A4.</p><p><b>Inovação</b> — melhoria contínua, com identidade moçambicana.</p></div>

  <div class="pg-h">O que oferecemos</div>
  ${pgItem(ICONS.personal,"Dois modelos de CV","CV·A Executivo (com fotografia e barra lateral) e CV·B Tradicional (clássico, em coluna única).")}
  ${pgItem(ICONS.coverLetter,"Carta de Apresentação","Carta com o mesmo estilo visual do currículo e contactos no rodapé.")}
  ${pgItem(ICONS.skills,"Cores vivas e Relevo 3D","Azul, vermelho, verde, roxo, ciano, preto, combinações em preto · vermelho · branco e o tema Relevo 3D.")}
  ${pgItem(ICONS.profile,"A4 vertical, sem limite de páginas","O currículo cresce automaticamente para 2, 3 ou mais páginas A4, conforme a sua experiência.")}
  ${pgItem(ICONS.certifications,"Guardar em PDF","Imprima ou guarde apenas o documento — sem menus, sem opções de cor.")}
  ${pgItem(ICONS.languages,"Offline e instalável","Funciona offline depois da primeira abertura e pode ser instalada como app no telemóvel.")}

  <div class="pg-h">Apoie o Projecto</div>
  <div class="pg-card apoio">
    <div class="apoio-t">Ajude-nos a continuar a crescer</div>
    <p>O <b>Adivision Tech</b> é criado e mantido com dedicação para ajudar quem procura emprego a apresentar-se melhor. Manter, melhorar e lançar novas actualizações exige tempo e recursos.</p>
    <p>Se esta plataforma lhe tem sido útil, qualquer contribuição ajuda-nos a desenvolver novos modelos, novas funcionalidades e outros projectos. Cada gesto conta — obrigado por fazer parte desta caminhada.</p>
    <div class="apoio-box"><div class="apoio-lbl">Doação por e-Mola (Movitel)</div><div class="apoio-num">87 642 9153</div><button type="button" class="apoio-copy" onclick="copyEmola(this)">Copiar número</button></div>
    <p style="margin-top:10px">Também por transferência bancária — Millennium BIM: <b>264653347</b> · Standard Bank: <b>2010026182584</b>. Titular: <b>Sacaita Manuel Inácio</b>. <a href="/apoiar">Ver todos os dados</a></p>
  </div>

  <div class="pg-h">Como produzimos o conteúdo</div>
  <div class="pg-card">Os modelos e as dicas de carreira seguem boas práticas de recrutamento e são revistos periodicamente. Se encontrar um erro, <a href="/contactos">diga-nos</a> e corrigimos.</div>
  <div class="pg-h">Financiamento</div>
  <div class="pg-card">As páginas de conteúdo podem apresentar anúncios (Google AdSense) para ajudar a suportar os custos. Os anúncios nunca influenciam o conteúdo.</div>

  <div class="pg-h">Desenvolvido por</div>
  <div class="pg-card">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;"><img src="${BRAND_ICON_URI}" alt="Adivision" style="width:46px;height:46px;border-radius:50%;"><div><div style="font-weight:800;color:var(--navy-900);font-size:13px;">ALCARTEL DIGITAL VISION</div><div style="font-size:11px;color:var(--muted);">Adivision Tech</div></div></div>
    <div style="display:flex;align-items:center;gap:10px;">${KLOGO(46)}<div><div style="font-weight:800;color:var(--navy-900);font-size:13px;">KARLYON ENTERPRISE S.A.</div><div style="font-size:11px;color:var(--muted);">Solutions Applied · Beira, Moçambique</div></div></div>
  </div>

  <div class="pg-h">Fundador &amp; CEO</div>
  <div class="founder-inline">${head}<div class="fs-body">${body.innerHTML}</div></div>
  <div class="pg-tags" style="padding:0 0 14px;"><span>Enfermagem</span><span>Desenvolvimento Digital</span><span>Docência</span><span>Inovação em Saúde</span></div>`;
}

function renderPrivacyView(){
  return `
  <div class="pg-title">Política de Privacidade</div>
  <div class="pg-card"><p><b>Adivision Tech — Protecção de Dados Pessoais</b></p><p>A aplicação, desenvolvida pela <b>Alcartel Digital Vision</b> e pela <b>Karlyon Enterprise S.A.</b>, respeita a sua privacidade. Esta página explica que dados utilizamos e como os protegemos.</p></div>
  <div class="pg-h">Dados que introduz</div>
  <div class="pg-card">Nome, profissão, contactos, fotografia, formação, experiência, habilidades, idiomas, referências e texto da carta de apresentação. Estes dados servem apenas para montar o seu currículo e a sua carta.</div>
  <div class="pg-h">Onde ficam guardados</div>
  <div class="pg-card">Ficam <b>apenas no seu dispositivo</b>, no armazenamento local do navegador. A aplicação funciona offline e <b>não envia</b> os seus dados para servidores da Alcartel Digital Vision.</div>
  <div class="pg-h">Partilha</div>
  <div class="pg-card">Não vendemos, não alugamos e não partilhamos os dados do seu currículo com terceiros. Só o utilizador decide com quem partilha o PDF que guardar. Ao abrir as nossas redes sociais, passa a estar sujeito às políticas dessas plataformas.</div>
  <div class="pg-h">Fotografia</div>
  <div class="pg-card">A fotografia é guardada no dispositivo e só aparece no modelo que a utiliza (CV·A Executivo). Pode removê-la a qualquer momento em <b>Dados Pessoais</b>.</div>
  <div class="pg-h">Controlo e eliminação</div>
  <div class="pg-card">Pode editar ou eliminar qualquer registo na aplicação. Para apagar tudo, limpe os dados do site nas definições do navegador. Atenção: sem cópia em PDF, os dados apagados não podem ser recuperados.</div>
  <div class="pg-h">Alterações</div>
  <div class="pg-card">Esta política pode ser actualizada periodicamente. Última actualização: Outubro 2026.</div>
  <div class="pg-h">Dúvidas sobre privacidade</div>
  <a class="pg-link" href="mailto:digitalcartel@gmail.com"><span><small>E-mail</small><b>digitalcartel@gmail.com</b></span></a>`;
}

function renderContactsView(){
  const sp = document.getElementById("founderSplash");
  const photo = sp.querySelector(".fs-photo").src;
  return `
  <div class="pg-title">Contactos</div>
  <div class="pg-card">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;"><img src="${photo}" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid #fff;box-shadow:0 1px 6px rgba(11,26,51,.25);"><div><div style="font-weight:800;color:var(--navy-900);font-size:13px;">Sacaita MONTGOMERY</div><div style="font-size:11px;color:var(--muted);">Fundador &amp; CEO · Alcartel Digital Vision | Karlyon Enterprise S.A.</div></div></div>
    <div style="height:1px;background:var(--line);margin:10px 0;"></div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;"><img src="${BRAND_ICON_URI}" alt="Alcartel Digital Vision" style="width:40px;height:40px;border-radius:50%;flex:0 0 auto;"><div><div style="font-weight:700;color:var(--navy-900);font-size:12px;">ALCARTEL DIGITAL VISION</div>
    <div style="font-size:11.5px;color:var(--muted);">Desenvolvedor da plataforma Adivision Tech</div></div></div>
    <div style="display:flex;align-items:center;gap:10px;">${KLOGO(40)}<div><div style="font-weight:700;color:var(--navy-900);font-size:12px;">KARLYON ENTERPRISE S.A.</div>
    <div style="font-size:11.5px;color:var(--muted);">Solutions Applied · Beira, Sofala, Moçambique</div></div></div>
  </div>
  <div class="pg-h">Canais de Contacto</div>
  <a class="pg-link" href="mailto:digitalcartel@gmail.com"><span class="pg-ico">${ico("mail")}</span><span><small>E-mail</small><b>digitalcartel@gmail.com</b></span></a>
  <a class="pg-link" href="tel:+258821300088"><span class="pg-ico">${ico("phone")}</span><span><small>Telefone</small><b>+258 821300088</b></span></a>
  <a class="pg-link" href="https://wa.me/258821300088?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20o%20Adivision%20CV%20Builder" target="_blank" rel="noopener"><span class="pg-ico pg-brand">${SOCIAL_ICONS.whatsapp}</span><span><small>WhatsApp</small><b style="color:#128C7E;">+258 821300088</b></span></a>
  <a class="pg-link" href="https://sacaitami.vercel.app/" target="_blank" rel="noopener noreferrer"><span class="pg-ico">${ico("globe")}</span><span><small>Website do fundador</small><b>sacaitami.vercel.app</b></span></a>
  <div class="pg-h">Redes Sociais</div>
  <div class="pg-card" style="text-align:center;"><div style="font-weight:700;color:var(--navy-900);margin-bottom:12px;">Siga Alcartel Digital Vision</div>${socialRow()}</div>`;
}

ICON_PATHS.share='<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/>';
ICON_PATHS.lock='<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>';
ICON_PATHS.info='<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.6v.01"/>';
ICON_PATHS.cookie='<path d="M21 12.5A9 9 0 1 1 11.5 3a3.5 3.5 0 0 0 3.5 3.5 3 3 0 0 0 3 3 3 3 0 0 0 3 3Z"/><path d="M8.5 11h.01M12 15.5h.01M15.5 14h.01M8.8 15.6h.01"/>';
ICON_PATHS.doc='<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h5M9.5 15.5h5"/>';
ICON_PATHS.edit='<path d="M4 17.5 15 6.5l2.5 2.5-11 11H4v-2.5Z"/><path d="M13 8.5 15.5 11"/>';
ICON_PATHS.eye='<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/>';
ICON_PATHS.globe='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18"/>';
ICON_PATHS.download='<path d="M12 3v10.5m0 0-3.6-3.6M12 13.5l3.6-3.6M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/>';
function copyEmola(btn){
  const t="876429153";
  const ok=()=>{ btn.textContent="Número copiado ✓"; setTimeout(()=>btn.textContent="Copiar número",2000); };
  try{ navigator.clipboard.writeText(t).then(ok,()=>{}); }catch(e){
    const ta=document.createElement("textarea"); ta.value=t; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");ok();}catch(_){} ta.remove();
  }
}
function renderCookiesView(){
  return `
  <div class="pg-title">Política de Cookies</div>
  <div class="pg-card">Os cookies são pequenos ficheiros guardados no seu dispositivo. Esta página explica o que o <b>Adivision Tech</b> guarda no seu telemóvel e porquê.</div>
  <div class="pg-h">Sem cookies de rastreio</div>
  <div class="pg-card">A aplicação de criação do CV <b>não usa</b> cookies de medição, de publicidade nem de perfis. As páginas de conteúdo do site (Dicas de Carreira e guias) podem mostrar anúncios do Google AdSense, <b>só depois de aceitar</b> o aviso de cookies. Veja a política completa em <a href="cookies" style="color:var(--blue-600);font-weight:700;">cookies</a>.</div>
  <div class="pg-h">Armazenamento local</div>
  <div class="pg-card">Para não perder o seu trabalho, o CV e a carta são guardados no armazenamento local do navegador (<i>localStorage</i>). Esse espaço fica só no seu dispositivo e permite que a aplicação funcione offline.</div>
  <div class="pg-h">Serviços de terceiros</div>
  <div class="pg-card">As ligações às redes sociais (Instagram, Facebook, YouTube, TikTok) abrem sites externos, que podem usar os seus próprios cookies. Só são contactados quando toca nessas ligações.</div>
  <div class="pg-h">Alterar a sua escolha</div>
  <div class="pg-card">Para apagar o que a aplicação guardou, limpe os dados do site nas definições do navegador. Veja também a <a href="#" onclick="currentView='privacy';render();return false;" style="color:var(--blue-600);font-weight:700;">Política de Privacidade</a>.</div>`;
}
function renderTermsView(){
  return `
  <div class="pg-title">Termos de Uso</div>
  <div class="pg-card">Ao utilizar o <b>Adivision Tech</b>, desenvolvido pela <b>Alcartel Digital Vision</b> (Karlyon Enterprise S.A.), concorda com os termos abaixo.</div>
  <div class="pg-h">Utilização</div>
  <div class="pg-card">Recebe uma licença pessoal, não exclusiva e revogável para criar currículos e cartas de apresentação. É proibido revender, alugar ou redistribuir a aplicação sem autorização.</div>
  <div class="pg-h">Responsabilidade pelo conteúdo</div>
  <div class="pg-card">Os dados do currículo são introduzidos por si. É da sua responsabilidade garantir que são verdadeiros, actuais e que tem o direito de os utilizar, incluindo a fotografia e as referências de terceiros.</div>
  <div class="pg-h">Sem garantias</div>
  <div class="pg-card">A aplicação é fornecida "tal como está". A Alcartel Digital Vision não garante resultados em processos de recrutamento nem a ausência total de erros. Reveja sempre o documento antes de o enviar.</div>
  <div class="pg-h">Direitos de autor</div>
  <div class="pg-card">© 2024-2026 Alcartel Digital Vision &amp; Karlyon Enterprise S.A. Todos os direitos reservados. O design, o código e os modelos são propriedade exclusiva dos desenvolvedores. O conteúdo dos seus documentos continua a ser seu.</div>
  <div class="pg-h">Alterações</div>
  <div class="pg-card">Estes termos podem ser actualizados. O uso continuado da aplicação implica a aceitação das alterações.</div>
  <div class="pg-h">Contacto</div>
  <a class="pg-link" href="mailto:digitalcartel@gmail.com"><span><small>E-mail</small><b>digitalcartel@gmail.com</b></span></a>
  <div class="pg-card" style="font-size:11.5px;color:var(--muted);">Alcartel Digital Vision · Beira, Moçambique</div>`;
}
/* ===== v20: armazenamento automático, pasta, link, permissões, ditado, localização, data ===== */
async function opfsSave(json){
  try{ if(!navigator.storage||!navigator.storage.getDirectory) return false;
    const root=await navigator.storage.getDirectory(); const d=await root.getDirectoryHandle("CV Builder",{create:true});
    const f=await d.getFileHandle("projecto.json",{create:true}); const w=await f.createWritable(); await w.write(json); await w.close(); return true; }catch(e){ return false; }
}
function idbPut(k,v){ return idbOpen().then(db=>new Promise((res,rej)=>{ const tx=db.transaction("kv","readwrite"); tx.objectStore("kv").put(v,k); tx.oncomplete=()=>res(true); tx.onerror=()=>rej(tx.error); })).catch(()=>false); }
function idbGet(k){ return idbOpen().then(db=>new Promise(res=>{ const r=db.transaction("kv").objectStore("kv").get(k); r.onsuccess=()=>res(r.result||null); r.onerror=()=>res(null); })).catch(()=>null); }
function continueUrl(){ return location.origin+"/?continuar=1"; }
function continueHtml(){ const u=continueUrl(); return '<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url='+u+'"><title>Continuar o meu CV</title></head><body style="font-family:sans-serif;padding:24px"><p><a href="'+u+'">Continuar o meu CV no Adivision Tech</a></p></body></html>'; }
async function writeFile(dir,name,data){ const f=await dir.getFileHandle(name,{create:true}); const w=await f.createWritable(); await w.write(data); await w.close(); }
async function saveToDir(json,interactive){
  if(!window.showDirectoryPicker) return false;
  let h=await idbGet("dirHandle");
  if(h){ let perm=await h.queryPermission({mode:"readwrite"}); if(perm!=="granted" && interactive) perm=await h.requestPermission({mode:"readwrite"}); if(perm!=="granted") h=null; }
  if(!h){ if(!interactive) return false; h=await window.showDirectoryPicker({mode:"readwrite",id:"cvbuilder"}); await idbPut("dirHandle",h); }
  const sub=await h.getDirectoryHandle("CV Builder",{create:true});
  await writeFile(sub,"projecto.json",json); await writeFile(sub,"Continuar_CV.html",continueHtml()); return true;
}
async function copyContinueLink(){
  const u=continueUrl();
  try{ await navigator.clipboard.writeText(u); toast("Link copiado. Abra-o para continuar ou editar o CV."); }
  catch(e){ try{ if(navigator.share){ await navigator.share({title:"Continuar o meu CV",url:u}); return; } }catch(_){ } toast(u,null,null,8000); }
}
async function saveProject(){
  let json; try{ json=JSON.stringify(state); }catch(e){ toast("Não foi possível guardar."); return; }
  saveState(); await opfsSave(json);
  let dirOk=false; try{ dirOk=await saveToDir(json,true); }catch(e){ dirOk=false; }
  if(dirOk) toast("Projecto guardado na pasta CV Builder.","Copiar link",copyContinueLink,9000);
  else { exportBackup(); setTimeout(()=>toast("Projecto guardado. Use o link para continuar mais tarde.","Copiar link",copyContinueLink,9000),1200); }
}
(function(){ const _ss=saveState; saveState=function(){ const r=_ss(); try{ const j=JSON.stringify(state); opfsSave(j); saveToDir(j,false).catch(()=>{}); }catch(e){} return r; }; })();
function autoPersistOnTap(){ const f=()=>{ requestPersist(); document.removeEventListener("pointerdown",f,true); }; document.addEventListener("pointerdown",f,true); }
function autoDirRestore(){ try{ if(!localStorage.getItem(STORAGE_KEY) && navigator.storage && navigator.storage.getDirectory){ navigator.storage.getDirectory().then(r=>r.getDirectoryHandle("CV Builder")).then(d=>d.getFileHandle("projecto.json")).then(f=>f.getFile()).then(f=>f.text()).then(t=>{ const d=JSON.parse(t); if(d&&d.personal&&!(state.personal&&state.personal.nome)){ state=Object.assign(defaultState(),d); render(); } }).catch(()=>{}); } }catch(e){} }
async function askCam(){ try{ const st=await navigator.mediaDevices.getUserMedia({video:true}); st.getTracks().forEach(t=>t.stop()); return true; }catch(e){ return false; } }
async function askMic(){ try{ const st=await navigator.mediaDevices.getUserMedia({audio:true}); st.getTracks().forEach(t=>t.stop()); return true; }catch(e){ return false; } }
function askGeo(){ return new Promise(res=>{ if(!navigator.geolocation) return res(false); navigator.geolocation.getCurrentPosition(()=>res(true),()=>res(false),{timeout:12000}); }); }
function setupGeo(){
  const b=document.getElementById("geoBtn"); if(!b) return;
  b.addEventListener("click",()=>{
    if(!navigator.geolocation){ toast("Localização não disponível neste dispositivo."); return; }
    b.disabled=true; b.textContent="A obter localização…";
    const done=()=>{ b.disabled=false; b.textContent="Usar a minha localização"; };
    navigator.geolocation.getCurrentPosition(async pos=>{
      const {latitude:la,longitude:lo}=pos.coords; let txt="";
      try{ const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=pt&lat=${la}&lon=${lo}`); const j=await r.json(); const a=j.address||{};
        txt=[a.city||a.town||a.village||a.municipality||a.county, a.state, a.country].filter(Boolean).join(", "); }catch(e){}
      done();
      if(!txt){ toast("Localização obtida, mas sem ligação à internet para saber a cidade. Escreva-a à mão."); return; }
      const el=document.getElementById("f_localizacao"); el.value=txt; el.dispatchEvent(new Event("input",{bubbles:true})); toast("Localização preenchida.");
    },()=>{ done(); toast("Localização não permitida. Active-a nas definições do navegador."); },{timeout:15000,maximumAge:60000});
  });
}
function setupDob(){
  const h=document.getElementById("f_dataNascimento"), d=document.getElementById("dob_d"), m=document.getElementById("dob_m"), y=document.getElementById("dob_y");
  if(!h||!d||!m||!y) return;
  const mm=/^(\d{4})-(\d{2})-(\d{2})$/.exec(h.value||"");
  if(mm){ y.value=mm[1]; m.value=String(+mm[2]); d.value=String(+mm[3]); }
  const sync=()=>{
    y.value=y.value.replace(/\D/g,"").slice(0,4);
    let v="";
    if(d.value&&m.value&&/^(19|20)\d{2}$/.test(y.value)){
      const Y=+y.value, M=+m.value; let D=+d.value; const max=new Date(Y,M,0).getDate(); if(D>max){ D=max; d.value=String(D); }
      v=`${Y}-${String(M).padStart(2,"0")}-${String(D).padStart(2,"0")}`;
    }
    h.value=v; h.dispatchEvent(new Event("input",{bubbles:true}));
  };
  [d,m].forEach(e=>e.addEventListener("change",sync)); y.addEventListener("input",sync); y.addEventListener("change",sync);
}
/* ditar texto (microfone) */
function enhanceTextareas(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return;
  document.querySelectorAll("#appContent textarea:not([data-mic])").forEach(t=>{
    t.dataset.mic="1";
    const b=document.createElement("button"); b.type="button"; b.className="btn btn-sm mic-btn"; b.textContent="Ditar";
    let rec=null;
    b.addEventListener("click",()=>{
      if(rec){ rec.stop(); return; }
      rec=new SR(); rec.lang="pt-PT"; rec.interimResults=false; rec.continuous=true;
      rec.onresult=e=>{ let tx=""; for(let i=e.resultIndex;i<e.results.length;i++) if(e.results[i].isFinal) tx+=e.results[i][0].transcript; if(tx){ t.value=(t.value?t.value.replace(/\s*$/," "):"")+tx.trim(); t.dispatchEvent(new Event("input",{bubbles:true})); } };
      rec.onend=()=>{ rec=null; b.textContent="Ditar"; b.classList.remove("rec"); };
      rec.onerror=ev=>{ toast(ev.error==="not-allowed"?"Microfone não permitido. Active-o nas definições do navegador.":"Não foi possível ditar agora."); };
      try{ rec.start(); b.textContent="A ouvir… toque para parar"; b.classList.add("rec"); }catch(e){ rec=null; }
    });
    t.insertAdjacentElement("afterend",b);
  });
}
(function(){ const c=document.getElementById("appContent"); if(c){ let tm; new MutationObserver(()=>{ clearTimeout(tm); tm=setTimeout(enhanceTextareas,60); }).observe(c,{childList:true,subtree:true}); } })();
/* ---------- PERMISSÕES E DADOS ---------- */
function renderPermsView(){
  return `
  <div class="pg-title">Permissões e dados</div>
  <div class="pg-card">Os seus dados ficam <b>só neste telemóvel</b>. Aqui pode activar o armazenamento permanente, guardar uma cópia e permitir a câmara.</div>
  <div class="pg-h">Estado</div>
  <div class="pg-card perm-list" id="permList">A verificar…</div>
  <div class="pg-h">Instalar</div>
  <div class="pg-card">Instale a app no ecrã inicial para abrir sem o navegador e manter os dados mais seguros.</div>
  <div class="perm-actions"><button class="btn btn-sm" id="pmInstall">Instalar app</button></div>
  <div class="pg-h">Armazenamento</div>
  <div class="perm-actions">
    <button class="btn btn-sm" id="pmPersist">Activar armazenamento permanente</button>
  </div>
  <div class="pg-h">Cópia de segurança (gestor de ficheiros)</div>
  <div class="pg-card">Guarda um ficheiro .json no telemóvel (Transferências) ou escolha-o do gestor de ficheiros para restaurar.</div>
  <div class="perm-actions">
    <button class="btn btn-sm" id="pmExport">Guardar cópia</button>
    <label class="btn btn-sm file-label" for="pmImportFile">Restaurar cópia</label>
    <input type="file" id="pmImportFile" accept=".json,application/json" style="display:none;">
  </div>
  <div class="pg-h">Câmara</div>
  <div class="pg-card">Usada só para tirar a fotografia do currículo (Editar &gt; Dados Pessoais &gt; Tirar foto).</div>
  <div class="perm-actions"><button class="btn btn-sm" id="pmCam">Permitir câmara</button></div>
  <div class="pg-h">Microfone</div>
  <div class="pg-card">Permite ditar o texto das descrições e do perfil (botão Ditar por baixo das caixas de texto).</div>
  <div class="perm-actions"><button class="btn btn-sm" id="pmMic">Permitir microfone</button></div>
  <div class="pg-h">Localização</div>
  <div class="pg-card">Preenche o campo Localização do currículo com a sua cidade (botão Usar a minha localização).</div>
  <div class="perm-actions"><button class="btn btn-sm" id="pmGeo">Permitir localização</button></div>
  <div class="pg-h">Tudo de uma vez</div>
  <div class="perm-actions"><button class="btn btn-sm main" id="pmAll">Activar tudo</button></div>`;
}
async function refreshPermStatus(){
  const box=document.getElementById("permList"); if(!box) return;
  const row=(n,v,ok)=>`<div class="perm-row"><span>${n}</span><b class="${ok===true?'ok':ok===false?'no':''}">${v}</b></div>`;
  let ls=true; try{ localStorage.setItem("__t","1"); localStorage.removeItem("__t"); }catch(e){ ls=false; }
  let pers=null; try{ pers=navigator.storage&&navigator.storage.persisted?await navigator.storage.persisted():null; }catch(e){}
  let cam="Pedida ao usar"; try{ if(navigator.permissions){ const r=await navigator.permissions.query({name:"camera"}); cam=r.state==="granted"?"Permitida":r.state==="denied"?"Bloqueada":"Ainda não pedida"; } }catch(e){}
  const q=async n=>{ try{ if(navigator.permissions){ const r=await navigator.permissions.query({name:n}); return r.state; } }catch(e){} return null; };
  const ms=await q("microphone"), gs=await q("geolocation");
  const mic=ms==="granted"?"Permitido":ms==="denied"?"Bloqueado":"Ainda não pedido";
  const geo=gs==="granted"?"Permitida":gs==="denied"?"Bloqueada":"Ainda não pedida";
  box.innerHTML=row("Guardar no navegador",ls?"Activo":"Bloqueado",ls)+row("Armazenamento permanente",pers===null?"Não suportado":pers?"Activo":"Não activo",pers===null?undefined:pers)+row("Cópia interna (IndexedDB)",window.indexedDB?"Activo":"Indisponível",!!window.indexedDB)+row("Câmara",cam,cam==="Permitida"?true:cam==="Bloqueada"?false:undefined)+row("Microfone",mic,mic==="Permitido"?true:mic==="Bloqueado"?false:undefined)+row("Localização",geo,geo==="Permitida"?true:geo==="Bloqueada"?false:undefined)+row("Impressão / PDF",window.print?"Disponível":"Indisponível",!!window.print);
}
function bindPermsEvents(){
  refreshPermStatus();
  const $=id=>document.getElementById(id);
  $("pmPersist").addEventListener("click",async()=>{ const r=await requestPersist(); toast(r?"Armazenamento permanente activado.":"O navegador não concedeu (pode conceder-se após uso regular ou ao instalar a app no ecrã inicial)."); refreshPermStatus(); });
  $("pmExport").addEventListener("click",exportBackup);
  $("pmInstall").addEventListener("click",installApp);
  $("pmImportFile").addEventListener("change",e=>{
    const f=e.target.files[0]; if(!f) return; const r=new FileReader();
    r.onload=()=>{ try{ const d=JSON.parse(r.result); if(!d||typeof d!=="object"||!d.personal) throw 0; state=Object.assign(defaultState(),d); saveState(); toast("Cópia restaurada."); render(); }catch(x){ toast("Ficheiro inválido."); } };
    r.readAsText(f);
  });
  $("pmMic").addEventListener("click",async()=>{ toast((await askMic())?"Microfone permitido.":"Microfone não permitido. Active-o nas definições do navegador."); refreshPermStatus(); });
  $("pmGeo").addEventListener("click",async()=>{ toast((await askGeo())?"Localização permitida.":"Localização não permitida. Active-a nas definições do navegador."); refreshPermStatus(); });
  $("pmAll").addEventListener("click",async()=>{ await requestPersist(); await askCam(); await askMic(); await askGeo(); toast("Permissões pedidas. Se alguma ficou bloqueada, active-a nas definições do navegador."); refreshPermStatus(); });
  $("pmCam").addEventListener("click",async()=>{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){ toast("Câmara não disponível aqui. Use 'Tirar foto' no editor."); return; }
    try{ const st=await navigator.mediaDevices.getUserMedia({video:true}); st.getTracks().forEach(t=>t.stop()); toast("Câmara permitida."); }catch(e){ toast("Câmara não permitida. Pode activá-la nas definições do navegador."); }
    refreshPermStatus();
  });
}
/* ícones no menu lateral */
(function(){ const m={tips:"book",about:"info",privacy:"shield",contacts:"mail",cookies:"cookie",terms:"doc",perms:"lock"};
  document.querySelectorAll(".drawer-link[data-go]").forEach(b=>{ b.insertAdjacentHTML("afterbegin",`<span class="dl-ico">${ico(m[b.dataset.go]||"info")}</span>`); }); 
})();
/* menu lateral */
const menuDrawer = document.getElementById("menuDrawer");
function openMenu(){ menuDrawer.classList.add("open"); }
function closeMenu(){ menuDrawer.classList.remove("open"); }
document.getElementById("closeMenu").addEventListener("click", closeMenu);
menuDrawer.addEventListener("click", e=>{ if(e.target===menuDrawer) closeMenu(); });
menuDrawer.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click", ()=>{
  closeMenu();
  const g=b.dataset.go;
  if(g==="tips"){ tipsModal.classList.add("active"); return; }
  currentView=g; render();
  document.getElementById("appContent").scrollTop=0; window.scrollTo(0,0);
}));

/* ---------- MODAL DICAS DE CARREIRA ---------- */
const tipsModal = document.getElementById("tipsModal");
const closeTipsBtn = document.getElementById("closeTipsModal");

closeTipsBtn.addEventListener("click", ()=>{ tipsModal.classList.remove("active"); });

tipsModal.addEventListener("click", (e)=>{
  if(e.target === tipsModal) tipsModal.classList.remove("active");
});

if(/[?&]continuar=1/.test(location.search)){ currentView="editor"; try{ history.replaceState(null,"",location.pathname); }catch(e){} }
render();
requestPersist();
autoPersistOnTap(); autoDirRestore();
if(!localStorage.getItem(STORAGE_KEY)){ idbLoad().then(j=>{ if(j){ try{ state=Object.assign(defaultState(),JSON.parse(j)); render(); }catch(e){} } }); }
(function(){
  let show=!(currentView==="editor"); /* o card do fundador abre sempre, menos ao continuar o CV */
  if(show) setTimeout(()=>openFounderSplash(true), 300); else setTimeout(backupReminder, 1500);
})();
if("serviceWorker" in navigator && /^https?:/.test(location.protocol)){ window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{})); }
