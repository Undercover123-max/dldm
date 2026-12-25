var wauzaji = [];
try { wauzaji = JSON.parse(localStorage.getItem("wauzaji")) || []; } catch (e) {}
var aliyeingia = null;

function tunzaWauzaji() {
  localStorage.setItem("wauzaji", JSON.stringify(wauzaji));
}

var ingiaMwenye = ingia;
ingia = function () {
  var jina = el("jina").value.trim();
  var siri = el("siri").value;
  var m = wauzaji.find(function (x) { return x.jina === jina && x.siri === fupisha(siri); });
  if (m) {
    aliyeingia = { jina: m.jina, mwenye: false };
    el("ujumbe").textContent = "";
    onyesha("mkuu");
    return;
  }
  if (akaunti && jina === akaunti.jina && fupisha(siri) === akaunti.siri) {
    aliyeingia = { jina: akaunti.jina, mwenye: true };
  }
  ingiaMwenye();
};

var uzaKabla = el("uza").onclick;
el("uza").onclick = function () {
  var idadiKabla = mauzoZote.length;
  uzaKabla();
  if (mauzoZote.length > idadiKabla) {
    mauzoZote[mauzoZote.length - 1].muuzaji = aliyeingia.jina;
    localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  }
};

var sehemuW = document.createElement("div");
sehemuW.innerHTML = '<h3>Wauzaji</h3><input type="text" id="wJina" placeholder="Jina la muuzaji" autocapitalize="none"><br><br>' +
  '<input type="password" id="wSiri" placeholder="Neno lake la siri (angalau 6)"><br><br>' +
  '<button id="wOngeza">Ongeza Muuzaji</button><div id="wOrodha"></div>' +
  '<h3>Mauzo ya leo kwa muuzaji</h3><div id="wRipoti"></div>';
el("mkuu").appendChild(sehemuW);

function onyeshaWauzaji() {
  var orodha = el("wOrodha");
  orodha.innerHTML = "";
  wauzaji.forEach(function (w, n) {
    var p = mstari(orodha, w.jina + " ");
    kitufe(p, "Futa", function () {
      if (confirm("Futa muuzaji " + w.jina + "?")) { wauzaji.splice(n, 1); tunzaWauzaji(); onyeshaWauzaji(); }
    });
  });

  var ripoti = el("wRipoti");
  ripoti.innerHTML = "";
  var leo = mauzoZote.filter(function (m) { return m.siku === siku(); });
  var jumla = {};
  leo.forEach(function (m) {
    var nani = m.muuzaji || "Mauzo ya zamani";
    if (!jumla[nani]) { jumla[nani] = { zote: 0, taslimu: 0 }; }
    jumla[nani].zote += m.jumla;
    if (m.malipo === "Taslimu") { jumla[nani].taslimu += m.jumla; }
    mstari(ripoti, nani + ": " + m.jina + " x" + m.idadi + " | TZS " + m.jumla.toLocaleString() + " | " + (m.malipo || "-"));
  });
  Object.keys(jumla).forEach(function (nani) {
    var p = mstari(ripoti, "JUMLA " + nani + ": TZS " + jumla[nani].zote.toLocaleString() +
      " (Taslimu: TZS " + jumla[nani].taslimu.toLocaleString() + ")");
    p.style.fontWeight = "bold";
  });
  if (leo.length === 0) { mstari(ripoti, "Hakuna mauzo leo."); }
}

el("wOngeza").onclick = function () {
  var jina = el("wJina").value.trim();
  var siri = el("wSiri").value;
  if (!jina || siri.length < 6) { alert("Andika jina na neno la siri la herufi 6 au zaidi."); return; }
  if (jina === akaunti.jina || wauzaji.some(function (w) { return w.jina === jina; })) { alert("Jina hili tayari lipo."); return; }
  wauzaji.push({ jina: jina, siri: fupisha(siri) });
  tunzaWauzaji();
  el("wJina").value = "";
  el("wSiri").value = "";
  onyeshaWauzaji();
};

function ruhusa() {
  var mwenye = aliyeingia && aliyeingia.mwenye;
  Array.from(el("mkuu").querySelectorAll("button")).forEach(function (b) {
    if (b.textContent === "Dawa" || b.textContent === "Matumizi") { b.style.display = mwenye ? "" : "none"; }
  });
  [sehemuNakala, sehemuW, el("leo")].forEach(function (s) { s.style.display = mwenye ? "" : "none"; });
  if (mwenye) { onyeshaWauzaji(); }
}

var onyeshaWAwali = onyesha;
onyesha = function (ukurasa) {
  onyeshaWAwali(ukurasa);
  if (ukurasa === "mkuu") { ruhusa(); }
  if (ukurasa === "kuingia") { aliyeingia = null; el("jina").value = ""; }
};