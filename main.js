const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href=`https://wa.me/5532988137985?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Endorphin e quero treinar aí. Como funciona?"));$$("[data-wah]").forEach(a=>liga(a,"Olá! Vi o site da Endorphin. Qual é o horário de funcionamento da semana?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"}),olha=r=>$$("[data-v],[data-p]",r).forEach(e=>io.observe(e));
// seu dia: cada coisa entra na frase ligada pelo E da logo, e o treino fecha
const EE=$("h1 .e").outerHTML,fr=$("[data-frase]"),itens=[];let quando="";
const junta=l=>l.length>1?l.slice(0,-1).join(", ")+" e "+l.at(-1):l[0];
const passo=(t,treino)=>{const s=document.createElement("span");s.innerHTML=EE+(treino?"<b></b>":"<em></em>");s.lastChild.textContent=t;return s};
const texto=()=>{const t="treino"+(quando?" "+quando:"");$("b",fr).textContent=t;$("[data-leitura]").textContent=itens.length?`${junta(itens)}, e ${t}.`:`E ${t}.`;
liga($("[data-envia]"),`Olá! Vi o site da Endorphin. ${itens.length?`Meu dia já tem ${junta(itens)}, e agora quero colocar o treino${quando?" "+quando:""}.`:`Quero colocar o treino no meu dia${quando?", "+quando:""}.`} Como funciona?`)};
const primeiro=()=>$$(":scope>span",fr).forEach((s,i)=>$(".e",s).style.display=i||!itens.length?"":"none");
const mexe=f=>{const a=new Map($$(":scope>span",fr).map(s=>[s,s.getBoundingClientRect()]));f();primeiro();if(calmo)return;$$(":scope>span",fr).forEach(s=>{const o=a.get(s);if(!o)return;const n=s.getBoundingClientRect();if(o.x!=n.x||o.y!=n.y)s.animate([{transform:`translate(${o.x-n.x}px,${o.y-n.y}px)`},{transform:"none"}],{duration:500,easing:"cubic-bezier(.2,.8,.2,1)"})})};
fr.append(passo("treino",true));
$$("[data-t]").forEach(b=>b.onclick=()=>{const t=b.dataset.t,i=itens.indexOf(t),on=i<0;b.setAttribute("aria-pressed",on);mexe(()=>{if(on){itens.push(t);const s=passo(t);s.className="novo";s.dataset.i=t;fr.lastChild.before(s)}else{itens.splice(i,1);$(`[data-i="${t}"]`,fr).remove()}});texto()});
$$("[data-q]").forEach(b=>b.onclick=()=>{quando=quando==b.dataset.q?"":b.dataset.q;$$("[data-q]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.q==quando));texto()});texto();
// HORÁRIO DA SEMANA: ainda não conferido. Para ligar, preencher por dia (0 = domingo) com os períodos em horas, ex.:
// const SEMANA={0:[],1:[[5,22]],2:[[5,22]],3:[[5,22]],4:[[5,22]],5:[[5,21]],6:[[8,12]]};
const SEMANA=null;
// Fim de ano: aviso publicado pela academia no Instagram
const AVISO={"2026-12-24":[[5,11.5]],"2026-12-25":[],"2026-12-26":[[7.5,11.5]],"2026-12-31":[[5,11.5]],"2027-01-01":[],"2027-01-02":[],"2027-01-03":[]},VOLTA="2027-01-04";
const hh=n=>`${n|0}h${n%1?String(Math.round(n%1*60)).padStart(2,"0"):""}`,faixa=p=>p.length?p.map(([a,z])=>`${hh(a)} às ${hh(z)}`).join(" e "):"Fechada",DS=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],mai=s=>s[0].toUpperCase()+s.slice(1),larg=p=>p.length?`;--w:${Math.min(100,62+p.reduce((s,[a,z])=>s+z-a,0)*2.4)}%`:"";
const titulo=(...l)=>`<h2 data-p>${l.map((t,i)=>`<span><i style="--i:${i}">${t}</i></span>`).join(" ")}</h2>`;
const lista=l=>`<ul class="dias" data-v>${l.map(([k,n,p],i)=>`<li data-k="${k}" class="${p.length?"":"f"}" style="--i:${i}${larg(p)}"><b>${n}</b><strong>${faixa(p)}</strong></li>`).join("")}</ul>`;
let modo="";const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),dia=`${p.year}-${p.month}-${p.day}`,t=+p.hour+p.minute/60,
soma=n=>new Date(Date.parse(dia+"T12:00Z")+n*864e5).toISOString().slice(0,10),sem=d=>new Date(d+"T12:00Z").getUTCDay(),
// entre o aviso e a volta, só vale o que o aviso diz
de=d=>AVISO[d]||(SEMANA&&!(d>"2026-12-24"&&d<VOLTA)?SEMANA[sem(d)]:null),h=de(dia),festa=dia>="2026-12-20"&&dia<VOLTA,m=festa?"festa":SEMANA?"semana":"nada";
if(m!=modo){modo=m;const c=$("[data-hor]");if(m!="nada"){c.className="hor__d";c.innerHTML=m=="festa"?`<div>${titulo("Fim de ano","na Endorphin.")}<p class="lead">Datas do aviso da academia. No dia 4 de janeiro, segunda, volta o horário normal.</p><a class="btn btn--k" data-wah href="#">Perguntar outros dias</a></div>${lista(Object.entries(AVISO).map(([d,v])=>[d,`${d.slice(8)}/${d.slice(5,7)}, ${["dom","seg","ter","qua","qui","sex","sáb"][sem(d)]}`,v]))}`:`<div>${titulo("Hoje, amanhã","e depois.")}<p class="lead">Em feriados, confirme pelo WhatsApp.</p></div>${lista([1,2,3,4,5,6,0].map(d=>[d,mai(DS[d]),SEMANA[d]]))}`;$$("[data-wah]",c).forEach(a=>liga(a,"Olá! Vi o site da Endorphin. Qual é o horário de funcionamento da semana?"))}olha(c)}
let est="Horário",s="Confirme pelo WhatsApp",on=false;if(h){const a=h.find(([a,z])=>t>=a&&t<z),b=h.find(([a])=>t<a);on=!!a;est=on?"Aberta agora":"Fechada agora";if(a)s=`Até as ${hh(a[1])} de hoje`;else if(b)s=`Abre hoje às ${hh(b[0])}`;else{s="Confirme a volta pelo WhatsApp";for(let i=1;i<9;i++){const d=soma(i),q=de(d);if(!q){if(d==VOLTA)s="Volta na segunda, 4 de janeiro";else if(d>"2027-01-03"&&d<VOLTA)continue;break}if(q.length){s=`Abre ${i==1?"amanhã":sem(d)==0||sem(d)==6?"no "+DS[sem(d)]:"na "+DS[sem(d)]} às ${hh(q[0][0])}`;break}}}}
document.body.classList.toggle("aberta",on);document.body.classList.toggle("sabe",!!h);$("[data-est]").textContent=est;$("[data-status]").textContent=s;$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.k==dia||l.dataset.k==""+sem(dia)))};
hora();setInterval(hora,20000);olha(document);
