/* ===== 1. NENO LA SIRI ===== */
function sifaZaSiri(s) {
  var kasoro = [];
  if (s.length < 8) { kasoro.push("herufi 8 au zaidi"); }
  if (!/[A-Z]/.test(s)) { kasoro.push("herufi KUBWA"); }
  if (!/[a-z]/.test(s)) { kasoro.push("herufi ndogo"); }
  if (!/[0-9]/.test(s)) { kasoro.push("namba"); }
  return kasoro;
}

function jicho(box) {
  var b = document.createElement("button");
  b.type = "button";
  b.textContent = "👁 Onyesha";
  b.onclick = function () {
    var ficha = box.type === "password";
    box.type = ficha ? "text" : "password";
    b.textContent = ficha ? "🙈 Ficha" : "👁 Onyesha";
  };
  box.parentNode.insertBefore(b, box.nextSibling);
}

function sanduku2(baadaYa, maandishi) {
  var box = document.createElement("input");
  box.type = "password";
  box.placeholder = maandishi;
  baadaYa.parentNode.insertBefore(box, baadaYa.nextSibling);
  baadaYa.parentNode.insertBefore(document.createElement("br"), box);
  return box;
}

var vikaguzi = [];
function linda(siri, rudia, kitufeChake, siLazima) {
  var ujumbe = document.createElement("p");
  kitufeChake.parentNode.insertBefore(ujumbe, kitufeChake);
  function kagua2() {
    if (siLazima && !siri.value && !rudia.value) { ujumbe.textContent = ""; kitufeChake.disabled = false; return; }
    var kasoro = sifaZaSiri(siri.value);
    var sawa = rudia.value !== "" && siri.value === rudia.value;
    ujumbe.textContent = (kasoro.length ? "❌ Inahitaji: " + kasoro.join(", ") : "✅ Neno la siri ni imara") +
      (rudia.value ? (sawa ? " | ✅ Yanafanana" : " | ❌ Hayafanani") : "");
    kitufeChake.disabled = kasoro.length > 0 || !sawa;
  }
  siri.addEventListener("input", kagua2);
  rudia.addEventListener("input", kagua2);
  kitufeChake.addEventListener("click", function () { setTimeout(kagua2, 0); });
  vikaguzi.push(kagua2);
  kagua2();
}

var wRudia = sanduku2(el("wSiri"), "Rudia neno la siri");
var pRudia = sanduku2(el("pMpya"), "Rudia neno jipya");
linda(el("aSiri"), el("aSiri2"), el("aHifadhi"));
linda(el("wSiri"), wRudia, el("wOngeza"));
linda(el("pMpya"), pRudia, el("pHifadhi"), true);

var fomuSahau = document.createElement("div");
fomuSahau.style.display = "none";
fomuSahau.innerHTML = '<p>Weka neno jipya:</p><input type="text" id="sNeno" placeholder="Neno la kurejesha" autocapitalize="none"><br><br>' +
  '<input type="password" id="sSiri" placeholder="Neno jipya la siri"><br><br>' +
  '<input type="password" id="sRudia" placeholder="Rudia neno jipya"><br><button id="sHifadhi">Badilisha</button>';
el("kuingia").appendChild(fomuSahau);
linda(el("sSiri"), el("sRudia"), el("sHifadhi"));
sahau.onclick = function () { fomuSahau.style.display = fomuSahau.style.display === "none" ? "block" : "none"; };
el("sHifadhi").onclick = function () {
  if (fupisha(el("sNeno").value.trim().toLowerCase()) !== akaunti.kurejesha) { alert("Neno la kurejesha si sahihi."); return; }
  akaunti.siri = fupisha(el("sSiri").value);
  tunzaAkaunti();
  el("sNeno").value = el("sSiri").value = el("sRudia").value = "";
  fomuSahau.style.display = "none";
  alert("Neno la siri limebadilishwa.");
};

Array.from(document.querySelectorAll('input[type="password"]')).forEach(jicho);

/* ===== 2. NAMBA ZA RISITI ===== */
function kodiMpya() {
  var herufi = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var kodi;
  do {
    kodi = Array.from(crypto.getRandomValues(new Uint8Array(10))).map(function (n) { return herufi[n % 32]; }).join("");
  } while (mauzoZote.some(function (m) { return m.risiti === kodi; }));
  return kodi;
}

(function () {
  var zaZamani = {};
  mauzoZote.forEach(function (m) {
    if (typeof m.risiti === "string") { return; }
    if (!m.risiti) { m.risiti = kodiMpya(); return; }
    zaZamani[m.risiti] = zaZamani[m.risiti] || kodiMpya();
    m.risiti = zaZamani[m.risiti];
  });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
})();

var risitiYaKikapu = andikoLaRisiti;
andikoLaRisiti = function (m, namba) { return risitiYaKikapu(m, m.risiti || namba); };

/* ===== 3. MADENI ===== */
function baadaYaSiku(tarehe, n) {
  var t = tarehe.split("-");
  return new Date(t[0], t[1] - 1, Number(t[2]) + n).toLocaleDateString("en-CA");
}
function tareheYaKulipa(d) { return d.mwisho || baadaYaSiku(d.siku, 5); }

var sikuBox = document.createElement("div");
sikuBox.innerHTML = '<br>Atalipa baada ya siku ngapi?<br><input type="number" id="sikuDeni" value="5" min="1">';
el("mtejaBox").appendChild(sikuBox);

var uzaKabisa = el("uza").onclick;
el("uza").onclick = function () {
  var nM = mauzoZote.length, nD = madeniZote.length;
  var sikuZake = Math.max(1, parseInt(el("sikuDeni").value, 10) || 5);
  uzaKabisa();
  if (mauzoZote.length === nM) { return; }
  var kodi = kodiMpya();
  mauzoZote.slice(nM).forEach(function (m) { m.risiti = kodi; });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  var p = risitiMpya.querySelector("p");
  if (p) { p.textContent = andikoLaRisiti(mauzoZote[nM]); }
  if (madeniZote.length > nD) {
    var d = madeniZote[madeniZote.length - 1];
    d.mwisho = baadaYaSiku(d.siku, sikuZake);
    d.muuzaji = aliyeingia.jina;
    tunzaMadeni();
  }
  el("sikuDeni").value = 5;
};

onyeshaMadeni = function () {
  var mahali = el("orodhaMadeni");
  var jumla = 0;
  mahali.innerHTML = "";
  madeniZote.forEach(function (d) {
    if (d.deni <= 0) { return; }
    jumla += d.deni;
    var sugu = tareheYaKulipa(d) <= siku();
    var p = mstari(mahali, (sugu ? "🔴 SUGU | " : "") + d.mteja + " (" + d.simu + ") | " + d.dawa + " x" + d.idadi +
      " | Deni: TZS " + d.deni.toLocaleString() + " | Alikopa: " + d.siku + " | Mwisho: " + tareheYaKulipa(d) + " ");
    kitufe(p, "Lipa", function () {
      var kiasi = Number(prompt("Amelipa TZS ngapi?"));
      if (!(kiasi > 0) || kiasi > d.deni) { alert("Kiasi si sahihi."); return; }
      d.deni -= kiasi;
      tunzaMadeni();
      onyeshaMadeni();
    });
    kitufe(p, "Badili siku", function () {
      var n = parseInt(prompt("Mpe siku ngapi kuanzia LEO?"), 10);
      if (!(n > 0)) { return; }
      d.mwisho = baadaYaSiku(siku(), n);
      tunzaMadeni();
      onyeshaMadeni();
    });
    kitufe(p, "Kumbusha", function () { nakiliUkumbusho(d); });
  });
  mstari(mahali, "Jumla ya madeni: TZS " + jumla.toLocaleString());
};

var tahadhariDeni = document.createElement("div");
el("mkuu").insertBefore(tahadhariDeni, el("mkuu").children[1]);
function onyeshaSugu() {
  tahadhariDeni.innerHTML = "";
  madeniZote.forEach(function (d) {
    if (d.deni <= 0 || tareheYaKulipa(d) > siku()) { return; }
    var p = mstari(tahadhariDeni, "🔴 MDAIWA SUGU: " + d.mteja + " | TZS " + d.deni.toLocaleString() + " ");
    p.style.color = "red";
    kitufe(p, "Kumbusha", function () { nakiliUkumbusho(d); });
  });
}

/* ===== 4. MWENENDO ===== */
var mwenendo = document.createElement("div");
ukC.insertBefore(mwenendo, el("rudiChati"));

function kichwa(t) { var h = document.createElement("h3"); h.textContent = t; mwenendo.appendChild(h); }

function mstariGrafu(siku30, thamani, rangi) {
  var juu = Math.max.apply(null, thamani.concat(1));
  var chini = Math.min.apply(null, thamani.concat(0));
  function y(v) { return 110 - (v - chini) / (juu - chini) * 100; }
  var nukta = thamani.map(function (v, i) { return (i * 300 / (thamani.length - 1)) + "," + y(v); }).join(" ");
  var d = document.createElement("div");
  d.innerHTML = '<svg viewBox="0 0 300 120" style="width:100%;border:1px solid #ccc">' +
    '<line x1="0" x2="300" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#999"/>' +
    '<polyline fill="none" stroke="' + rangi + '" stroke-width="2" points="' + nukta + '"/></svg>';
  mwenendo.appendChild(d);
  mstari(mwenendo, siku30[0] + " hadi " + siku30[siku30.length - 1] + " | Juu: TZS " + juu.toLocaleString() +
    " | Chini: TZS " + chini.toLocaleString());
}

function duara(vitu) {
  var rangi = ["#1565c0", "#2e7d32", "#ef6c00", "#6a1b9a", "#c62828", "#00838f"];
  var jumla = vitu.reduce(function (a, v) { return a + v[1]; }, 0);
  if (!jumla) { mstari(mwenendo, "Hakuna data bado."); return; }
  var mwanzo = 0;
  var vipande = vitu.map(function (v, i) {
    var mwisho = mwanzo + v[1] / jumla * 100;
    var s = rangi[i % 6] + " " + mwanzo + "% " + mwisho + "%";
    mwanzo = mwisho;
    return s;
  });
  var c = document.createElement("div");
  c.style.cssText = "width:180px;height:180px;border-radius:50%;background:conic-gradient(" + vipande.join(",") + ")";
  mwenendo.appendChild(c);
  vitu.forEach(function (v, i) {
    mstari(mwenendo, "■ " + v[0] + ": " + Math.round(v[1] / jumla * 100) + "% (TZS " + v[1].toLocaleString() + ")").style.color = rangi[i % 6];
  });
}

function kwaKundi(orodha, ufunguo) {
  var j = {};
  orodha.forEach(function (m) { var k = m[ufunguo] || "Taslimu"; j[k] = (j[k] || 0) + m.jumla; });
  return Object.keys(j).map(function (k) { return [k, j[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
}

function onyeshaMwenendo() {
  mwenendo.innerHTML = "";
  var siku30 = [];
  for (var i = 29; i >= 0; i--) { siku30.push(baadaYaSiku(siku(), -i)); }
  var za30 = mauzoZote.filter(function (m) { return m.siku >= siku30[0]; });

  kichwa("Mwenendo wa mauzo (siku 30)");
  mstariGrafu(siku30, siku30.map(function (s) { return jumlisha(mauzoZote, s, "jumla"); }), "#1565c0");
  kichwa("Mwenendo wa faida/hasara (siku 30)");
  mstariGrafu(siku30, siku30.map(faidaHalisi), "green");

  kichwa("Njia za malipo");
  duara(kwaKundi(za30, "malipo"));
  kichwa("Dawa 5 zinazoingiza zaidi");
  duara(kwaKundi(za30, "jina").slice(0, 5));

  kichwa("Wauzaji (siku 30)");
  var w = {};
  za30.forEach(function (m) {
    var n = m.muuzaji || "Haijulikani";
    w[n] = w[n] || { mauzo: 0, faida: 0, hasara: 0 };
    w[n].mauzo += m.jumla;
    if (m.faida >= 0) { w[n].faida += m.faida; } else { w[n].hasara -= m.faida; }
  });
  var majinaW = Object.keys(w).sort(function (a, b) { return w[b].faida - w[a].faida; });
  var kubwa = Math.max.apply(null, majinaW.map(function (n) { return w[n].faida; }).concat(1));
  majinaW.forEach(function (n) {
    var sugu = madeniZote.reduce(function (a, d) {
      return a + (d.muuzaji === n && d.deni > 0 && tareheYaKulipa(d) <= siku() ? d.deni : 0);
    }, 0);
    mstari(mwenendo, n + " | Mauzo: " + w[n].mauzo.toLocaleString() + " | Faida ghafi: " + w[n].faida.toLocaleString() +
      " | Hasara (chini ya bei): " + w[n].hasara.toLocaleString() + " | Madeni sugu: " + sugu.toLocaleString());
    var b = document.createElement("div");
    b.style.cssText = "height:14px;background:green;width:" + (w[n].faida / kubwa * 100) + "%";
    mwenendo.appendChild(b);
  });
  if (!majinaW.length) { mstari(mwenendo, "Hakuna mauzo bado."); }
}

var chatiAwali = onyeshaChati;
onyeshaChati = function () { chatiAwali(); onyeshaMwenendo(); };

var onyeshaVipya = onyesha;
onyesha = function (ukurasa) {
  onyeshaVipya(ukurasa);
  fomuSahau.style.display = "none";
  vikaguzi.forEach(function (f) { f(); });
  if (ukurasa === "mkuu") { onyeshaSugu(); }
};
