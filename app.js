(function(){
var LANGS=["en","ar"];
var state={site:null,proj:null,lang:"en"};
function saved(){try{var l=localStorage.getItem("lang");if(LANGS.indexOf(l)>-1)return l}catch(e){}return null}
function save(l){try{localStorage.setItem("lang",l)}catch(e){}}
function t(o,l){return o&&typeof o==="object"&&!Array.isArray(o)&&(l in o)?o[l]:o}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function sec(id,cls){var s=el("section",cls||"");s.id=id;var d=el("div","in");s.appendChild(d);return[s,d]}
function render(){
 var S=state.site,U=S.ui,l=state.lang,m=document.getElementById("main");
 document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
 document.title=t(U.title,l);
 document.getElementById("brand").textContent=S.name;
 var nav=document.getElementById("nav");nav.innerHTML="";
 Object.keys(U.nav).forEach(function(k){var a=el("a","",t(U.nav[k],l));a.href="#"+k;a.addEventListener("click",function(){document.body.classList.remove("nav-open")});nav.appendChild(a)});
 var b=document.getElementById("lang");b.textContent=t(U.switch,l);b.lang=l==="en"?"ar":"en";
 m.innerHTML="";
 // hero
 var h=el("section","hero");h.id="home";var hi=el("div","in");h.appendChild(hi);
 hi.appendChild(el("h1","",S.name));hi.appendChild(el("div","role",t(U.role,l)));hi.appendChild(el("p","",t(U.tagline,l)));if(U.tagline2)hi.appendChild(el("p","tag2",t(U.tagline2,l)));
 var a1=el("a","btn p",t(U.cta1,l));a1.href="#projects";
 if(S.cv){var cvb=el("a","btn s",t(U.cta2,l));cvb.href=S.cv;cvb.target="_blank";cvb.rel="noopener";hi.appendChild(cvb)}
 var a2=el("a","btn s",t(U.cta3||U.cta2,l));a2.href="#contact";
 hi.appendChild(a1);hi.appendChild(a2);m.appendChild(h);
 // about
 var x=sec("about");x[1].appendChild(el("h2","",t(U.aboutH,l)));(Array.isArray(U.about)?U.about:[U.about]).forEach(function(pr){x[1].appendChild(el("p","",t(pr,l)))});
 var f=el("div","facts");U.facts.forEach(function(r){var d=el("div","fact");d.appendChild(el("b","",t(r.k,l)));d.appendChild(el("span","",t(r.v,l)));f.appendChild(d)});x[1].appendChild(f);m.appendChild(x[0]);
 // services
 x=sec("services","alt");x[1].appendChild(el("h2","",t(U.servicesH,l)));var g=el("div","grid g3");
 U.services.forEach(function(s){var c=el("div","card");c.appendChild(el("h3","",t(s.h,l)));var u=el("ul");s.items.forEach(function(i){u.appendChild(el("li","",t(i,l)))});c.appendChild(u);g.appendChild(c)});
 x[1].appendChild(g);m.appendChild(x[0]);
 // projects
 x=sec("projects");x[1].appendChild(el("h2","",t(U.projectsH,l)));x[1].appendChild(el("p","",t(U.projectsIntro,l)));g=el("div","grid g2");g.style.marginTop="20px";
 function card(p){
  var title=p["title_"+l]||p.title_en;if(!title)return null;
  var c=el("article","card proj"),sh=el("div","shot");
  if(p.video){var vd=el("video");vd.controls=true;vd.preload="metadata";vd.playsInline=true;if(p.image)vd.poster=p.image;var vs=document.createElement("source");vs.src=p.video;vs.type="video/mp4";vd.appendChild(vs);sh.appendChild(vd)}
  else if(p.image){var im=el("img");im.src=p.image;im.alt=title;im.loading="lazy";sh.appendChild(im)}
  c.appendChild(sh);var pb=el("div","pb");pb.appendChild(el("h3","",title));
  var nt=p["note_"+l]||p.note_en;if(nt)pb.appendChild(el("span","badge",nt));
  var sm=p["summary_"+l]||p.summary_en;if(sm)pb.appendChild(el("p","",sm));
  [["role",U.labels.role],["objectives",U.labels.objectives],["tools",U.labels.tools],["result",U.labels.result]].forEach(function(k){var v=p[k[0]+"_"+l]||p[k[0]+"_en"];if(v){var d=el("div","meta");d.appendChild(el("b","",t(k[1],l)+": "));d.appendChild(document.createTextNode(v));pb.appendChild(d)}});
  if(p.link&&/^https?:\/\//.test(p.link)){var a=el("a","btn",t(U.labels.link,l));a.href=p.link;a.target="_blank";a.rel="noopener";pb.appendChild(a)}
  c.appendChild(pb);return c}
 var secs=state.proj.sections||[],used={};
 var soon={en:"Coming soon",ar:"قريبًا"};
 g=el("div","secgrid");
 var more={en:"View projects",ar:"عرض المشاريع"};
 function openSec(sc,ps,opener){
  var ov=el("div","secmodal");ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
  var bx=el("div","secbox"),cl=el("button","secclose","×");cl.type="button";cl.setAttribute("aria-label",l==="ar"?"إغلاق":"Close");
  bx.appendChild(cl);bx.appendChild(el("h3","",sc["title_"+l]||sc.title_en));
  if(!ps.length){var e=el("p","",soon[l]);e.style.color="var(--mute)";bx.appendChild(e)}
  ps.forEach(function(p){var c=card(p);if(c){c.style.marginTop="16px";c.style.borderTopColor="var(--sand)";c.classList.add("in");bx.appendChild(c)}});
  ov.appendChild(bx);document.body.appendChild(ov);document.body.style.overflow="hidden";cl.focus();
  function close(){document.removeEventListener("keydown",key);if(ov.parentNode)ov.parentNode.removeChild(ov);document.body.style.overflow="";if(opener)opener.focus()}
  function key(ev){if(ev.key==="Escape")close()}
  document.addEventListener("keydown",key);cl.addEventListener("click",close);ov.addEventListener("click",function(ev){if(ev.target===ov)close()})}
 if(!document.getElementById("secstyle")){var st=document.createElement("style");st.id="secstyle";st.textContent=".secgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:24px}@media(max-width:700px){.secgrid{grid-template-columns:1fr}}button.seccard{font:inherit;color:inherit;text-align:start;cursor:pointer;width:100%;padding:24px;display:block}button.seccard:hover,button.seccard:focus-visible{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.12)}button.seccard .more{display:inline-block;margin-top:14px;font-weight:600}.secmodal{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:1000;display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:24px 14px}.secbox{position:relative;background:#fff;color:#222;border-radius:14px;max-width:760px;width:100%;padding:28px 22px;margin:auto}.secclose{position:absolute;top:10px;inset-inline-end:12px;border:0;background:transparent;font-size:30px;line-height:1;cursor:pointer;color:inherit}";document.head.appendChild(st)}
 secs.forEach(function(sc){var ps=state.proj.projects.filter(function(p){return p.section===sc.id&&(p["title_"+l]||p.title_en)});used[sc.id]=1;
  var sc2=el("button","card seccard");sc2.type="button";sc2.appendChild(el("h3","",sc["title_"+l]||sc.title_en));
  var e=el("p","",ps.length?"":soon[l]);if(!ps.length){e.style.color="var(--mute)";e.style.margin="12px 0 0";sc2.appendChild(e)}
  sc2.appendChild(el("span","more",more[l]+(l==="ar"?" ←":" →")));
  sc2.addEventListener("click",function(){openSec(sc,ps,sc2)});g.appendChild(sc2)});
 x[1].appendChild(g);
 var rest=state.proj.projects.filter(function(p){return !used[p.section]&&(p["title_"+l]||p.title_en)});
 if(rest.length){g=el("div","grid g2");g.style.marginTop="20px";rest.forEach(function(p){var c=card(p);if(c)g.appendChild(c)});x[1].appendChild(g)}
 m.appendChild(x[0]);
 // experience
 x=sec("experience");x[1].appendChild(el("h2","",t(U.experienceH,l)));
 U.jobs.forEach(function(j){var r=el("div","job"),L=el("div");L.appendChild(el("div","d",t(j.date,l)));L.appendChild(el("h3","",t(j.title,l)));L.appendChild(el("div","o",j.org));
  var u=el("ul");j.points.forEach(function(p){u.appendChild(el("li","",t(p,l)))});r.appendChild(L);r.appendChild(u);x[1].appendChild(r)});m.appendChild(x[0]);
 // education
 x=sec("education","alt");x[1].appendChild(el("h2","",t(U.educationH,l)));
 U.education.forEach(function(j){var r=el("div","job"),L=el("div");L.appendChild(el("div","d",t(j.date,l)));L.appendChild(el("h3","",t(j.title,l)));var od=el("div","o",t(j.org,l));L.appendChild(od);
  var u=el("ul");j.points.forEach(function(p){u.appendChild(el("li","",t(p,l)))});r.appendChild(L);r.appendChild(u);x[1].appendChild(r)});m.appendChild(x[0]);
 // ai
 x=sec("ai","alt");x[1].appendChild(el("h2","",t(U.aiH,l)));x[1].appendChild(el("p","",t(U.aiIntro,l)));g=el("div","grid g2");g.style.marginTop="20px";
 U.ai.forEach(function(s){var c=el("div","card");c.appendChild(el("h3","",t(s.h,l)));c.appendChild(el("p","",t(s.t,l)));g.appendChild(c)});x[1].appendChild(g);
 var th=el("h3","",t(U.toolsH,l));th.style.margin="40px 0 14px";x[1].appendChild(th);var ch=el("div","chips");U.tools.forEach(function(n){ch.appendChild(el("span","chip",n))});x[1].appendChild(ch);m.appendChild(x[0]);
 // contact
 x=sec("contact","contact");x[1].appendChild(el("h2","",t(U.contactH,l)));x[1].appendChild(el("p","",t(U.contact,l)));
 var mail=el("a","btn p",t(U.emailLabel,l)+": "+S.email);mail.href="mailto:"+S.email;x[1].appendChild(mail);
 if(U.linkedin){var li=el("a","btn s",t(U.linkedinLabel,l));li.href=U.linkedin;li.target="_blank";li.rel="noopener";x[1].appendChild(li)}
 if(S.cv){var cv2=el("a","btn s",t(U.cta2,l));cv2.href=S.cv;cv2.target="_blank";cv2.rel="noopener";x[1].appendChild(cv2)}
 m.appendChild(x[0]);
 var ft=el("footer","","© "+new Date().getFullYear()+" "+S.name);m.appendChild(ft);
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll(".card,.job,.fact").forEach(function(n){n.classList.add("reveal");io.observe(n)})}
}
document.getElementById("burger").addEventListener("click",function(){document.body.classList.toggle("nav-open")});
document.getElementById("lang").addEventListener("click",function(){state.lang=state.lang==="en"?"ar":"en";save(state.lang);render();window.scrollTo(0,0)});
Promise.all([fetch("data/site.json?v="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}),fetch("data/projects.json?v="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()})]).then(function(d){
 state.site=d[0];state.proj=d[1];
 var q=(location.search.match(/lang=(en|ar)/)||[])[1];state.lang=q||saved()||"en";render()
}).catch(function(){document.getElementById("main").textContent="Could not load content."});
})();
