/* extras.js: tarjetas de proyectos, proyectos académicos separados y movimiento.
   Para quitar todo, borra la línea <script src="extras.js"></script> del index.html. */
(function(){

/* ---------- 1. Estilos ---------- */
var css = `
/* sección proyectos */
#proyectos{background:var(--cream)}
#inicio .sl.s3{background:linear-gradient(150deg,#e3e8ee,#c9d1db)}
/* franja guinda con frases que suben */
.puedo{background:#4c050d;color:#fdfcf3;display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;gap:0 clamp(16px,3vw,48px);padding:clamp(40px,6vw,80px) 20px;font-family:var(--disp)}
.puedo .yo{font-size:clamp(34px,5.4vw,76px);letter-spacing:-.04em;white-space:nowrap}
.puedo .yo b{font-weight:800}
.puedo ul{position:relative;list-style:none;margin:0;padding:0;height:7em;width:9em;max-width:100%;overflow:hidden;font-size:clamp(22px,3vw,44px);letter-spacing:-.02em}
.puedo li{position:absolute;left:0;top:2.8em;line-height:1.4em;white-space:nowrap;transition:transform .7s cubic-bezier(.6,0,.2,1),opacity .7s}
@media (max-width:700px){.puedo{grid-template-columns:auto;justify-items:start;justify-content:start;padding-inline:24px;gap:8px}.puedo ul{font-size:21px}}
#proyectos>div:first-child.cab{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
#proyectos .cab .t{font-weight:400;font-size:clamp(44px,6.4vw,104px);line-height:.95;margin-top:14px}
#proyectos .cab .t b{display:block;font-weight:800}
#proyectos .cab .num{text-align:right;margin-left:auto}
#proyectos .cab .num b{display:block;font:800 clamp(56px,6.4vw,104px)/1 var(--disp);letter-spacing:-.04em;color:var(--wine)}
#proyectos .cab .num span{font:500 11px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;opacity:.7}
#proyectos>#rows{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px 18px;align-items:start}
#rows .row{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;gap:14px 12px;align-items:start;align-content:start;width:100%;padding:0;border:0;background:none;text-align:left}
#rows .row:hover{background:none}
#rows .thumb{display:none}
#rows .pic{grid-column:1/-1;position:relative;display:block;aspect-ratio:4/5;border-radius:12px;overflow:hidden;background:var(--mist-l)}
#rows .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#rows .cuenta,#rows .ver-mas{position:absolute;z-index:1;background:rgba(255,255,255,.92);color:#141414;border-radius:999px;font:600 11px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;opacity:0;transition:opacity .25s,translate .25s}
#rows .cuenta{top:14px;left:14px;padding:5px 10px}
#rows .ver-mas{right:14px;bottom:14px;padding:9px 16px;translate:0 8px}
#rows .row.viendo .cuenta:not(:empty),#rows .row.viendo .ver-mas,#rows .row:focus-visible .ver-mas{opacity:1;translate:0 0}
#rows .row h3{font-size:clamp(19px,1.6vw,26px);line-height:1.1}
#rows .row small,#rows .der em,#rows .der span{display:block;font:500 11px/1.6 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.1em;text-transform:uppercase;font-style:normal}
#rows .row small{margin-top:6px;opacity:.65}
#rows .der{text-align:right;max-width:13ch}
#rows .der em{border:0;padding:0;border-radius:0;white-space:normal;color:var(--wine)}
#rows .der span{margin-top:6px;opacity:.65}
@media (max-width:900px){#proyectos>#rows{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){#proyectos>#rows{grid-template-columns:minmax(0,1fr)}}

#pj .posts.libres{align-items:start}
#pj .posts.libres .shot{aspect-ratio:auto;height:auto}
#pj .posts.libres img{width:100%;height:auto}

.cunas{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.cunas span{display:block;margin-bottom:8px}
.cunas audio{width:100%}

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
  intro:"¡Un rollo de sabor! Campaña integral para iSushi, creada en equipo como Dhalí Studios.",
  ab:"Campaña académica para diferenciar a iSushi en la categoría de comida japonesa y conectar con el público joven. Concepto: “¡Un rollo de sabor!”, que convierte a los makis en protagonistas. Mi rol: Directora de Estrategia.",
  re:"Campaña integral bajo un mismo concepto: 1 spot, 3 reels, 1 valla y 3 cuñas de radio.",
  sw:"Photoshop, Illustrator, CapCut", portada:"valla.webp", piezas:[],
  videos:["DfzHCW_ihQs","JqVrZz5C79E","Eajk4u6XY-c"].map(function(v){ return "https://www.youtube.com/shorts/" + v; })},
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
    p.posts = p.piezas; p.reels = p.videos || []; p.titulo = "Piezas";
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

  /* Si subes isushi.jpg, supernova.jpg, isushi-1, supernova-1... se usan solos */
  nuevos.forEach(function(p, n){
    Promise.all([buscar(p.id), serie(p.id, 30)]).then(function(r){
      if(r[0]){ p.media[0] = {t:"img", s:r[0], a:p.t, c:"w"}; pon(tarjetas[n].querySelector(".thumb"), r[0]); }
      if(r[1].length){ p.posts = r[1].map(function(s){ return s.slice(4); }); }
      if((r[0] || r[1].length) && location.hash === "#" + p.id) route();
    });
  });
}
/* enlaces antiguos */
if(location.hash === "#campanas-upn") location.replace("#isushi");

/* ---------- 2b. Tarjetas: al pasar el mouse cambian las fotos del proyecto ---------- */
/* Foto de cada tarjeta. Para cambiarla sube img/card-ID.jpg (1080 × 1350), p. ej. card-isushi.jpg */
var TAPA = {
 "web-baterias":["portada-3.jpeg","60% 50%"], "social-baterias":["portada-1.jpg","60% 50%"], "social-gedk":["portada-2.jpg","50% 50%"],
 "branding-gedk":["gedk-bolsa.jpg","50% 50%"], "amaq-fisa":["portada-5.png","50% 50%"],
 "isushi":["valla.webp","52% 50%"], "supernova":["supernovaweb.png","46% 50%"]
};
/* Año de cada proyecto (opcional): escríbelo entre las comillas, p. ej. "2025" */
var ANIO = {"web-baterias":"", "social-baterias":"", "social-gedk":"", "branding-gedk":"", "amaq-fisa":"", "isushi":"", "supernova":""};
var VELOCIDAD = 300; /* milisegundos por foto: menos = más rápido */

var cabeza = document.querySelector("#proyectos>div:first-child");
cabeza.className = "cab";
cabeza.innerHTML = '<div><span class="mono lab">Proyectos seleccionados</span><h2 class="t">Proyectos que<b>hice realidad.</b></h2></div>' +
  '<div class="num"><b>' + P.length + '</b><span>proyectos · trabajo y universidad</span></div>';

function fotosDe(p, tapa){
  var l = [tapa];
  function mas(s){ if(s && l.indexOf(s) < 0) l.push(s); }
  (p.media || []).forEach(function(m){ if(m.t === "img") mas(m.s); });
  (p.posts || []).forEach(function(n){ mas(ruta(n)); });
  (p.extra || []).forEach(function(x){ mas(x[1]); });
  return l.slice(0, 12);
}
var sinMouse = window.matchMedia && matchMedia("(hover: none)").matches;
var reducir = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

[].forEach.call(document.querySelectorAll("#rows .row"), function(b){
  var p = P.filter(function(x){ return x.id === b.dataset.id; })[0];
  if(!p) return;
  var t = TAPA[p.id] || ["", "50% 50%"], tapa = ruta(t[0]);
  var pic = el("div","pic"), im = el("img"), cuenta = el("span","cuenta"), ver = el("span","ver-mas","VER →");
  im.alt = ""; im.src = tapa; im.style.objectPosition = t[1];
  pic.appendChild(im); pic.appendChild(cuenta); pic.appendChild(ver);
  b.insertBefore(pic, b.firstChild);
  var der = el("div","der"); der.appendChild(b.querySelector("em")); der.appendChild(el("span","",ANIO[p.id] || "")); b.appendChild(der);
  buscar("card-" + p.id).then(function(s){ if(s){ tapa = s; im.src = s; im.style.objectPosition = "50% 50%"; } });

  var reloj = null, cargadas = {};
  function empezar(){
    if(reloj || reducir) return;
    b.classList.add("viendo");
    var l = fotosDe(p, tapa), i = 0;
    if(l.length < 2) return;
    l.forEach(function(s){ if(!cargadas[s]){ var x = new Image(); x.src = s; cargadas[s] = x; } });
    cuenta.textContent = "1/" + l.length;
    reloj = setInterval(function(){
      var j = (i + 1) % l.length, x = cargadas[l[j]];
      if(!x.complete) return;          /* espera a que cargue para no parpadear */
      i = j;
      if(!x.naturalWidth) return;
      im.src = l[i]; im.style.objectPosition = i ? "50% 50%" : t[1];
      cuenta.textContent = (i + 1) + "/" + l.length;
    }, VELOCIDAD);
  }
  function parar(){
    clearInterval(reloj); reloj = null; b.classList.remove("viendo");
    im.src = tapa; im.style.objectPosition = tapa === ruta(t[0]) ? t[1] : "50% 50%"; cuenta.textContent = "";
  }
  b.addEventListener("mouseenter", empezar);
  b.addEventListener("mouseleave", parar);
  b.addEventListener("click", parar);
  /* en el celular no hay mouse: cambian solas cuando la tarjeta está en el centro */
  if(sinMouse && "IntersectionObserver" in window)
    new IntersectionObserver(function(e){ e[0].isIntersecting ? empezar() : parar(); }, {rootMargin:"-40% 0px -40% 0px"}).observe(pic);
});

/* ---------- 2c. Franja "Creo desde" debajo de Sobre mí ---------- */
/* Cambia, agrega o quita frases aquí */
var FRASES = ["la estrategia.","el contenido.","el diseño.","los datos.","las tendencias."];
(function(){
  var sobre = document.getElementById("sobre-mi"); if(!sobre) return;
  var franja = el("section","puedo"), yo = el("div","yo"), ul = el("ul");
  yo.innerHTML = "Creo <b>DESDE</b>";
  var li = FRASES.map(function(f){ var x = el("li","",f); ul.appendChild(x); return x; });
  franja.appendChild(yo); franja.appendChild(ul);
  sobre.parentNode.insertBefore(franja, sobre.nextSibling);
  var n = li.length, actual = 0, antes = [];
  function pintar(){
    li.forEach(function(x, i){
      var d = ((i - actual) % n + n) % n; if(d > n/2) d -= n;
      x.style.transition = (antes[i] !== undefined && Math.abs(d - antes[i]) > 1) ? "none" : "";
      x.style.transform = "translateY(" + d*1.4 + "em)";
      x.style.opacity = d === 0 ? 1 : Math.abs(d) === 1 ? .4 : Math.abs(d) === 2 ? .15 : 0;
      antes[i] = d;
    });
  }
  pintar();
  if(!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches))
    setInterval(function(){ actual = (actual + 1) % n; pintar(); }, 1600);
})();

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
/* spot y cuñas de radio de iSushi */
var DHALI = "https://dhali-create.github.io/dhali-studios/audio/";
function extrasIsushi(){
  var reels = pagina.querySelector(".reels");
  if(location.hash !== "#isushi" || !reels || pagina.querySelector(".spot")) return;
  var w = reels.parentNode, titulo = reels.previousSibling;
  var spot = el("div","reels spot"); spot.appendChild(reel("https://www.youtube.com/embed/XUQXjkGz7iA"));
  w.insertBefore(el("h2","sub","Spot publicitario"), titulo); w.insertBefore(spot, titulo);
  var radio = el("div","cunas");
  [1,2,3].forEach(function(n){
    var d = el("div"), a = el("audio"); a.controls = true; a.preload = "none"; a.src = DHALI + "cuna" + n + ".mp3";
    d.appendChild(el("span","mono","Cuña " + n)); d.appendChild(a); radio.appendChild(d);
  });
  var h = el("h2","sub","Cuñas de radio");
  w.insertBefore(h, reels.nextSibling); w.insertBefore(radio, h.nextSibling);
}
function alAbrir(){
  extrasIsushi();
  if(location.hash === "#isushi" || location.hash === "#supernova"){
    var g = pagina.querySelector(".posts"); if(g) g.classList.add("libres");
  }
  animar("#pj .wrap>*:not(.posts):not(.reels):not(.gal), #pj .posts>*, #pj .reels>*, #pj .gal>*");
}
new MutationObserver(alAbrir).observe(pagina, {childList:true});
if(!pagina.hidden || location.hash === "#isushi" || location.hash === "#supernova") route();
})();
