var nakiliTu = nakiliAndiko;
nakiliAndiko = function (andiko) {
  nakiliTu(andiko);
  if (!confirm("Unataka kuituma kwa WhatsApp?")) { return; }
  var namba = (prompt("Namba ya mteja (mfano 0712345678):") || "").replace(/\D/g, "");
  if (namba.charAt(0) === "0") { namba = "255" + namba.slice(1); }
  if (namba.length !== 12) { alert("Namba si sahihi."); return; }
  var a = document.createElement("a");
  a.href = "https://wa.me/" + namba + "?text=" + encodeURIComponent(andiko);
  a.target = "_blank";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

var ukC = document.createElement("div");
ukC.style.display = "none";
ukC.innerHTML = '<h2>Chati za Duka</h2><div id="chatiSiku"></div><div id="chatiMiezi"></div><button id="rudiChati">Rudi</button>';
document.body.appendChild(ukC);

function chora(mahali, kichwa, data) {
  var h = document.createElement("h3");
  h.textContent = kichwa;
  mahali.appendChild(h);
  var kubwa = Math.max.apply(null, data.map(function (d) { return Math.abs(d.kiasi); }).concat(1));
  data.forEach(function (d) {
    var p = mstari(mahali, d.jina + ": TZS " + d.kiasi.toLocaleString());
    p.style.margin = "8px 0 2px";
    var mwamba = document.createElement("div");
    mwamba.style.height = "14px";
    mwamba.style.width = (Math.abs(d.kiasi) / kubwa * 100) + "%";
    mwamba.style.background = d.kiasi < 0 ? "red" : d.rangi;
    mahali.appendChild(mwamba);
  });
}

function faidaHalisi(kipindi) {
  return jumlisha(mauzoZote, kipindi, "faida") - jumlisha(matumiziZote, kipindi, "kiasi") -
    jumlisha(hasaraZote, kipindi, "thamani");
}

function onyeshaChati() {
  var siku7 = [], miezi = [];
  for (var i = 6; i >= 0; i--) {
    var d = new Date();
    d.setDate(d.getDate() - i);
    siku7.push(d.toLocaleDateString("en-CA"));
  }
  var leo = new Date();
  for (var j = 5; j >= 0; j--) {
    miezi.push(new Date(leo.getFullYear(), leo.getMonth() - j, 1).toLocaleDateString("en-CA").slice(0, 7));
  }
  function data(vipindi, hesabu, rangi) {
    return vipindi.map(function (k) { return { jina: k, kiasi: hesabu(k), rangi: rangi }; });
  }
  function mauzo(k) { return jumlisha(mauzoZote, k, "jumla"); }

  el("chatiSiku").innerHTML = "";
  el("chatiMiezi").innerHTML = "";
  chora(el("chatiSiku"), "Mauzo: siku 7", data(siku7, mauzo, "#1565c0"));
  chora(el("chatiSiku"), "Faida au hasara: siku 7", data(siku7, faidaHalisi, "green"));
  chora(el("chatiMiezi"), "Mauzo: miezi 6", data(miezi, mauzo, "#1565c0"));
  chora(el("chatiMiezi"), "Faida au hasara: miezi 6", data(miezi, faidaHalisi, "green"));
}

var kitufeChati = document.createElement("button");
kitufeChati.textContent = "Chati";
var tokaC = el("mkuu").querySelector('[onclick="toka()"]');
el("mkuu").insertBefore(kitufeChati, tokaC);
el("mkuu").insertBefore(document.createElement("br"), tokaC);
el("mkuu").insertBefore(document.createElement("br"), tokaC);

kitufeChati.onclick = function () {
  el("mkuu").style.display = "none";
  ukC.style.display = "block";
  onyeshaChati();
};

el("rudiChati").onclick = function () { onyesha("mkuu"); };

var onyeshaCAwali = onyesha;
onyesha = function (ukurasa) {
  ukC.style.display = "none";
  onyeshaCAwali(ukurasa);
  if (ukurasa === "mkuu") { kitufeChati.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none"; }
};