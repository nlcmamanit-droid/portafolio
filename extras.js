/* extras.js: tarjetas de proyectos, proyectos académicos separados y movimiento.
   Para quitar todo, borra la línea <script src="extras.js"></script> del index.html. */
(function(){

/* ---------- 1. Estilos ---------- */
var css = `
#proyectos>#rows{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:34px 18px;align-items:start}
#rows .row{grid-column:span 2;display:flex;flex-direction:column;align-items:stretch;gap:0;width:100%;padding:0;border:0;background:none;text-align:left}
#rows .row:nth-of-type(4),#rows .row:nth-of-type(5),#rows .row.acad{grid-column:span 3}
#rows .thumb{width:100%;height:auto;aspect-ratio:4/3;border-radius:14px;margin-bottom:14px;font-size:44px}
#rows .thumb img{width:100%;height:100%;object-fit:cover;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
#rows .row:hover .thumb img,#rows .row:focus-visible .thumb img{transform:scale(1.07)}
#rows .row:hover{background:none}
#rows .row h3{font-size:clamp(20px,1.9vw,28px)}
#rows .row small{font:500 11px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.1em;text-transform:uppercase;margin-top:8px}
#rows .row em{display:block;align-self:flex-start;order:3;margin-top:10px;border:1.5px solid var(--wine);border-radius:999px;padding:5px 14px;font-size:12px}
#rows .grupo{grid-column:1/-1;margin-top:22px;padding-top:24px;border-top:1px solid var(--wine);font:800 clamp(24px,2.6vw,36px)/1 var(--disp);letter-spacing:-.04em;color:var(--wine)}
@media (max-width:900px){#rows .row,#rows .row:nth-of-type(n),#rows .row.acad{grid-column:span 3}}
@media (max-width:600px){#rows .row,#rows .row:nth-of-type(n),#rows .row.acad{grid-column:1/-1}}

#pj .posts.libres{align-items:start}
#pj .posts.libres .shot{aspect-ratio:auto;height:auto}
#pj .posts.libres img{width:100%;height:auto}

/* aparecer al bajar */
.ap{opacity:0;translate:0 36px}
.ap.ver{opacity:1;translate:0 0;transition:opacity .8s ease,translate .8s cubic-bezier(.2,.7,.2,1)}
/* flotar */
.phones img,.br,.feeds .prof,.photo .st{animation:flotar 6s ease-in-out infinite}
.feeds .prof:nth-child(2),.photo .st:last-child{animation-delay:-2s}
.feeds .prof:nth-child(3){animation-delay:-4s}
@keyframes flotar{50%{translate:0 -12px}}
/* al pasar el mouse */
.tools .tool,.btn,.apps span,.sw span{transition:scale .25s ease}
.tools .tool:hover,.apps span:hover,.sw span:hover{scale:1.06}
.btn:hover{scale:1.05}
@media (prefers-reduced-motion:reduce){.phones img,.br,.feeds .prof,.photo .st{animation:none}}
`;
var st = document.createElement("style");
st.textContent = css;
document.head.appendChild(st);

/* ---------- 2. iSushi y Supernova como proyectos separados ---------- */
var tam = "Posts de Instagram: 1080 × 1440 px (3:4) · Afiches en su formato original";
var nuevos = [
 {id:"isushi", t:"iSushi", h:"iSushi", s:"Proyecto académico", m:"Campaña publicitaria · UPN",
  eye:"Proyecto académico · UPN", tg:["Proyecto académico","Campaña"],
  intro:"Campaña creativa para iSushi, desarrollada como proyecto académico en la universidad.",
  ab:"Proyecto académico de campaña publicitaria para iSushi, con el concepto “Cuando es iSushi se nota”.",
  re:"Concepto de campaña y pieza de vía pública desarrollados desde el brief.",
  sw:"Photoshop, Illustrator", portada:"valla.webp", piezas:[]},
 {id:"supernova", t:"Halloween con Supernova", h:"Supernova", s:"Proyecto académico", m:"Campaña de Halloween · UPN",
  eye:"Proyecto académico · UPN", tg:["Proyecto académico","Campaña"],
  intro:"Campaña de Halloween para Supernova, desarrollada como proyecto académico en la universidad.",
  ab:"Proyecto académico “Halloween Espacial”: campaña temática para Supernova con concurso de disfraces.",
  re:"Afiche, post para redes y diseño web de la campaña.",
  sw:"Photoshop, Illustrator", portada:"supernovaweb.png", piezas:["flyer.png","jabolin-2.png"]}
];
var k = -1;
P.forEach(function(p,i){ if(p.id==="campanas-upn") k=i; });
if(k >= 0){
  nuevos.forEach(function(p){
    p.size = tam;
    p.media = [{t:"img", s:ruta(p.portada), a:p.t, c:"w"}];
    p.posts = p.piezas; p.reels = []; p.titulo = "Piezas";
  });
  P.splice(k, 1, nuevos[0], nuevos[1]);

  var filas = document.getElementById("rows");
  var vieja = filas.children[k];
  var tarjetas = nuevos.map(function(p){
    var b = el("button","row acad"); b.type = "button"; b.dataset.id = p.id;
    var th = el("div","thumb"); th.appendChild(mk(p.media[0], false));
    var mid = el("div"); mid.appendChild(el("h3","",p.t)); mid.appendChild(el("small","",p.m));
    b.appendChild(th); b.appendChild(mid); b.appendChild(el("em","",p.s));
    return b;
  });
  filas.replaceChild(tarjetas[0], vieja);
  filas.insertBefore(tarjetas[1], tarjetas[0].nextSibling);
  filas.insertBefore(el("h3","grupo","proyectos académicos"), tarjetas[0]);

  /* Si subes isushi.jpg, supernova.jpg, isushi-1, supernova-1... se usan solos */
  nuevos.forEach(function(p, n){
    Promise.all([buscar(p.id), serie(p.id, 30)]).then(function(r){
      if(r[0]){ p.media[0] = {t:"img", s:r[0], a:p.t, c:"w"}; pon(tarjetas[n].querySelector(".thumb"), r[0]); }
      if(r[1].length){ p.posts = r[1].map(function(s){ return s.slice(4); }); }
      if((r[0] || r[1].length) && location.hash === "#" + p.id) route();
    });
  });
}
var texto = document.querySelector("#proyectos p");
if(texto) texto.textContent = "Siete proyectos entre trabajo profesional y académico. Haz clic en cada uno para ver sus piezas.";
/* enlaces antiguos */
if(location.hash === "#campanas-upn") location.replace("#isushi");

/* ---------- 3. Movimiento al bajar ---------- */
var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
var ojo = (!quieto && "IntersectionObserver" in window) ? new IntersectionObserver(function(lista){
  var turno = 0;
  lista.forEach(function(x){
    if(!x.isIntersecting) return;
    var e = x.target; ojo.unobserve(e);
    var espera = (turno++ % 6) * 90;
    e.style.transitionDelay = espera + "ms";
    e.classList.add("ver");
    setTimeout(function(){ e.classList.remove("ap","ver"); e.style.transitionDelay = ""; }, espera + 900);
  });
}, {rootMargin:"0px 0px -6% 0px"}) : null;

function animar(selector){
  if(!ojo) return;
  [].forEach.call(document.querySelectorAll(selector), function(e){ e.classList.add("ap"); ojo.observe(e); });
}
animar("#inicio .sl:not(.s1) .col>*, #inicio .photo, #inicio .phones, #inicio .feeds, #inicio .br, #inicio .gk, " +
       "#proyectos>div:first-child, #rows>*, #inicio .s4>*:not(.tools), .tools>*, #inicio .s8 .en, #inicio footer>*, #inicio .s9>*");

/* páginas de proyecto */
var pagina = document.getElementById("pj");
function alAbrir(){
  if(location.hash === "#isushi" || location.hash === "#supernova"){
    var g = pagina.querySelector(".posts"); if(g) g.classList.add("libres");
  }
  animar("#pj .wrap>*:not(.posts):not(.reels):not(.gal), #pj .posts>*, #pj .reels>*, #pj .gal>*");
}
new MutationObserver(alAbrir).observe(pagina, {childList:true});
if(!pagina.hidden || location.hash === "#isushi" || location.hash === "#supernova") route();
})();
