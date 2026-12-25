(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var hoje=new Date();qa(".hor tr").forEach(function(r){if(+r.dataset.d===hoje.getDay())r.className="hoje"});
var f=q("#marcar");
if(f){
 f.dia.min=hoje.getFullYear()+"-"+("0"+(hoje.getMonth()+1)).slice(-2)+"-"+("0"+hoje.getDate()).slice(-2);
 var marca=function(){return f.servico.value!=="voucher"&&f.servico.value!=="formacao"};
 var mostra=function(){qa(".so-marca",f).forEach(function(x){x.hidden=!marca()})};
 var s=new URLSearchParams(location.search).get("servico");
 if(s&&qa("option",f.servico).some(function(o){return o.value===s}))f.servico.value=s;
 mostra();f.servico.addEventListener("change",mostra);
 var erro=function(c,x){q("#e-"+c.id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var ver={nome:function(){return erro(f.nome,f.nome.value.trim()?"":"Escreve o teu nome.")},
  servico:function(){return erro(f.servico,f.servico.value?"":"Escolhe uma opção.")},
  dia:function(){var v=f.dia.value;if(!v||!marca())return erro(f.dia,"");if(v<f.dia.min)return erro(f.dia,"Esse dia já passou. Escolhe outro.");var n=new Date(v+"T12:00").getDay();return erro(f.dia,n<2?"Fechamos ao domingo e à segunda. Escolhe outro dia.":"")}};
 ["nome","servico","dia"].forEach(function(k){f[k].addEventListener("change",ver[k])});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=["nome","servico","dia"].filter(function(k){return !ver[k]()});if(mau.length){f[mau[0]].focus();return}
  var v=f.servico.value,l=["Olá! Chamo-me "+f.nome.value.trim()+(v==="voucher"?" e queria oferecer um voucher.":v==="formacao"?" e queria informações sobre formação.":" e queria fazer uma marcação.")];
  if(marca()){l.push("Serviço: "+f.servico.selectedOptions[0].text);
   if(f.dia.value)l.push("Dia preferido: "+f.dia.value.split("-").reverse().join("/"));
   if(f.hora.value)l.push("Altura do dia: "+f.hora.value.toLowerCase())}
  if(f.msg.value.trim())l.push(f.msg.value.trim());
  var u="https://wa.me/351915402581?text="+encodeURIComponent(l.join("\n"));
  q(".ok",f).textContent="Se o WhatsApp não abriu, liga 915\u00a0402\u00a0581.";
  var w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: Dany Centro de Estética";i.src="https://www.google.com/maps?q=Dany+Centro+Est%C3%A9tica,+Rua+Sedouros+347,+4580-201+Paredes&hl=pt-PT&z=16&output=embed";var p=q(".mapa");p.textContent="";p.appendChild(i)});
})();
