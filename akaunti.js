var akaunti = null;
try { akaunti = JSON.parse(localStorage.getItem("akaunti")); } catch (e) {}

function fupisha(andiko) {
  var h = 5381;
  for (var r = 0; r < 1000; r++) {
    for (var i = 0; i < andiko.length; i++) { h = ((h * 33) ^ andiko.charCodeAt(i)) >>> 0; }
  }
  return String(h);
}

var ukA = document.createElement("div");
ukA.style.display = "none";
ukA.innerHTML = '<h2>Fungua Akaunti ya Duka</h2>' +
  '<input type="text" id="aDuka" placeholder="Jina la duka"><br><br>' +
  '<input type="tel" id="aSimu" placeholder="Namba ya simu"><br><br>' +
  '<input type="text" id="aJina" placeholder="Jina la mtumiaji" autocapitalize="none"><br><br>' +
  '<input type="password" id="aSiri" placeholder="Neno la siri (angalau 6)"><br><br>' +
  '<input type="password" id="aSiri2" placeholder="Rudia neno la siri"><br><br>' +
  '<input type="text" id="aKurejesha" placeholder="Neno la kurejesha (ukisahau)" autocapitalize="none"><br><br>' +
  '<button id="aHifadhi">Fungua Akaunti</button><p id="aUjumbe"></p>';
document.body.appendChild(ukA);

function wekaJinaLaDuka() {
  document.querySelector("h1").textContent = akaunti.duka.toUpperCase();
}

function tunzaAkaunti() {
  localStorage.setItem("akaunti", JSON.stringify(akaunti));
}

el("aHifadhi").onclick = function () {
  var duka = el("aDuka").value.trim();
  var simu = el("aSimu").value.trim();
  var jina = el("aJina").value.trim();
  var siri = el("aSiri").value;
  var kurejesha = el("aKurejesha").value.trim().toLowerCase();
  if (!duka || !simu || !jina || !kurejesha) { el("aUjumbe").textContent = "Jaza sehemu zote."; return; }
  if (siri.length < 6) { el("aUjumbe").textContent = "Neno la siri liwe angalau herufi 6."; return; }
  if (siri !== el("aSiri2").value) { el("aUjumbe").textContent = "Maneno ya siri hayafanani."; return; }
  akaunti = { duka: duka, simu: simu, jina: jina, siri: fupisha(siri), kurejesha: fupisha(kurejesha) };
  tunzaAkaunti();
  wekaJinaLaDuka();
  ukA.style.display = "none";
  el("kuingia").style.display = "block";
};

var sahau = document.createElement("button");
sahau.textContent = "Umesahau neno la siri?";
el("kuingia").appendChild(sahau);

sahau.onclick = function () {
  var neno = prompt("Andika neno lako la kurejesha:");
  if (!neno || fupisha(neno.trim().toLowerCase()) !== akaunti.kurejesha) { alert("Si sahihi."); return; }
  var mpya = prompt("Andika neno jipya la siri (angalau 6):");
  if (!mpya || mpya.length < 6) { alert("Halijabadilishwa."); return; }
  akaunti.siri = fupisha(mpya);
  tunzaAkaunti();
  alert("Neno la siri limebadilishwa.");
};

ingia = function () {
  var jina = el("jina").value.trim();
  var siri = el("siri").value;
  if (akaunti && jina === akaunti.jina && fupisha(siri) === akaunti.siri) {
    el("ujumbe").textContent = "";
    onyesha("mkuu");
  } else {
    el("ujumbe").textContent = "Jina au neno la siri si sahihi.";
  }
};

if (akaunti) {
  wekaJinaLaDuka();
} else {
  el("kuingia").style.display = "none";
  ukA.style.display = "block";
}