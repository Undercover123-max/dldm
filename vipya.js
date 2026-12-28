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
/* ===== RISITI YA A4 ===== */
var mtejaRisiti = document.createElement("div");
mtejaRisiti.innerHTML = '<p>Mteja kwenye risiti (si lazima):</p><input type="text" id="rJina" placeholder="Jina la mteja"><br><br>' +
  '<input type="tel" id="rSimu" placeholder="Simu ya mteja"><br><br>';
el("uza").parentNode.insertBefore(mtejaRisiti, el("uza"));

var uzaA4 = el("uza").onclick;
el("uza").onclick = function () {
  var n = mauzoZote.length, deni = el("malipo").value === "Deni";
  var jina = (deni ? el("mteja") : el("rJina")).value.trim();
  var simu = (deni ? el("mtejaSimu") : el("rSimu")).value.trim();
  uzaA4();
  if (mauzoZote.length === n) { return; }
  mauzoZote.slice(n).forEach(function (m) {
    var d = dawaZote.find(function (x) { return x.jina === m.jina; });
    m.mteja = jina;
    m.mtejaSimu = simu;
    m.exp = d ? d.mwisho : "";
  });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  var p = risitiMpya.querySelector("p");
  if (p) { p.textContent = andikoLaRisiti(mauzoZote[n]); }
  el("rJina").value = el("rSimu").value = "";
};

var anwaniBox = document.createElement("div");
anwaniBox.innerHTML = '<h3>Anwani kwenye risiti</h3><input type="text" id="anwani" placeholder="Mtaa, Kata, Mkoa" style="width:100%">' +
  '<button id="hifadhiAnwani">Hifadhi Anwani</button>';
wasifu.appendChild(anwaniBox);
el("anwani").value = akaunti && akaunti.anwani || "";
el("hifadhiAnwani").onclick = function () {
  if (!aliyeingia.mwenye) { alert("Mwenye duka tu."); return; }
  akaunti.anwani = el("anwani").value.trim();
  tunzaAkaunti();
  alert("Imehifadhiwa.");
};

function chora_logo(x, kushoto, juu, s) {
  x.save();
  x.translate(kushoto, juu);
  x.scale(s / 200, s / 200);
  x.fillStyle = "#0b6b3a";
  x.beginPath(); x.arc(100, 100, 100, 0, 7); x.fill();
  x.fillStyle = "white";
  x.fillRect(75, 35, 50, 130);
  x.fillRect(35, 75, 130, 50);
  x.translate(140, 148);
  x.rotate(-0.7);
  x.lineWidth = 8; x.strokeStyle = "white"; x.lineCap = "round";
  x.fillStyle = "#f2a900";
  x.beginPath(); x.moveTo(0, -20); x.lineTo(-28, -20); x.arc(-28, 0, 20, -1.571, 1.571, true); x.lineTo(0, 20); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#c62828";
  x.beginPath(); x.moveTo(0, -20); x.lineTo(28, -20); x.arc(28, 0, 20, -1.571, 1.571); x.lineTo(0, 20); x.closePath(); x.fill(); x.stroke();
  x.restore();
}

function risitiA4(vitu) {
  var m = vitu[0];
  var c = document.createElement("canvas");
  c.width = 1240;
  c.height = Math.max(1754, 1100 + vitu.length * 170);
  var x = c.getContext("2d");
  x.fillStyle = "white";
  x.fillRect(0, 0, c.width, c.height);

  function andika(t, kushoto, juu, ukubwa, nene, rangi, upande, upana) {
    x.font = (nene ? "bold " : "") + ukubwa + "px sans-serif";
    x.fillStyle = rangi || "#111";
    x.textAlign = upande || "left";
    x.fillText(t, kushoto, juu, upana || 1080);
  }
  function mstariMlalo(juu) { x.fillStyle = "#0b6b3a"; x.fillRect(80, juu, 1080, 4); }

  chora_logo(x, 80, 70, 190);
  andika(akaunti.duka.toUpperCase(), 310, 130, 50, true, "#0b6b3a", "left", 850);
  andika("Duka la Dawa Muhimu", 310, 175, 30, false, "#111", "left", 850);
  andika((akaunti.anwani ? akaunti.anwani + " | " : "") + "Simu: " + akaunti.simu, 310, 220, 28, false, "#111", "left", 850);
  mstariMlalo(295);

  andika("RISITI YA MAUZO", 620, 360, 40, true, "#111", "center");
  andika("Risiti Na: " + m.risiti, 80, 420, 30, true);
  andika("Tarehe: " + m.siku + " " + (m.saa || ""), 1160, 420, 30, false, "#111", "right");
  andika("Mteja: " + (m.mteja || "................................"), 80, 470, 30, false, "#111", "left", 640);
  andika("Simu: " + (m.mtejaSimu || "........................"), 1160, 470, 30, false, "#111", "right", 420);
  andika("Malipo: " + (m.malipo || "Taslimu"), 80, 520, 30);
  andika("Muuzaji: " + (m.muuzaji || "-"), 1160, 520, 30, false, "#111", "right");

  mstariMlalo(550);
  andika("DAWA", 80, 600, 28, true);
  andika("IDADI", 730, 600, 28, true, "#111", "right");
  andika("BEI (TZS)", 940, 600, 28, true, "#111", "right");
  andika("JUMLA (TZS)", 1160, 600, 28, true, "#111", "right");
  mstariMlalo(625);

  var y = 680, jumla = 0;
  vitu.forEach(function (v) {
    jumla += v.jumla;
    andika(v.jina, 80, y, 30, true, "#111", "left", 560);
    andika(String(v.idadi), 730, y, 30, false, "#111", "right");
    andika((v.jumla / v.idadi).toLocaleString(), 940, y, 30, false, "#111", "right");
    andika(v.jumla.toLocaleString(), 1160, y, 30, false, "#111", "right");
    if (v.exp) { y += 38; andika("Mwisho wa matumizi: " + v.exp, 100, y, 24, false, "#555"); }
    if (v.dozi) { y += 38; andika("Dozi: " + v.dozi, 100, y, 26); }
    if (v.maelekezo) { y += 38; andika("Maelekezo: " + v.maelekezo, 100, y, 26); }
    y += 60;
  });
  mstariMlalo(y - 25);
  andika("JUMLA KUU: TZS " + jumla.toLocaleString(), 1160, y + 30, 40, true, "#0b6b3a", "right");

  y = c.height - 410;
  andika("SERA YA KURUDISHA DAWA", 80, y, 28, true);
  andika("• Dawa haitarudishwa baada ya siku 1 kupita tangu tarehe ya kununua.", 80, y + 45, 26);
  andika("• Njoo na risiti hii. Dawa iwe haijafunguliwa wala kuharibika.", 80, y + 85, 26);
  andika("• Hifadhi dawa mbali na watoto. Ukipata madhara, rudi au nenda kituo cha afya.", 80, y + 125, 26);
  andika("Sahihi ya muuzaji: ..............................", 80, y + 210, 28);
  mstariMlalo(y + 245);
  andika("Asante kwa kununua kwetu. Karibu tena.", 620, y + 295, 28, false, "#111", "center");
  andika("ZINGATIA MATUMIZI SAHIHI YA DAWA", 620, y + 350, 36, true, "#0b6b3a", "center");
  return c;
}

function pdfYaPicha(c) {
  var jpg = atob(c.toDataURL("image/jpeg", 0.92).split(",")[1]);
  var k = Math.min(595 / c.width, 842 / c.height), w = c.width * k, h = c.height * k;
  var amri = "q " + w + " 0 0 " + h + " " + (595 - w) / 2 + " " + (842 - h) + " cm /P Do Q";
  var vitu = [
    "<</Type/Catalog/Pages 2 0 R>>",
    "<</Type/Pages/Kids[3 0 R]/Count 1>>",
    "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</P 4 0 R>>>>/Contents 5 0 R>>",
    "<</Type/XObject/Subtype/Image/Width " + c.width + "/Height " + c.height +
      "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + jpg.length + ">>\nstream\n" + jpg + "\nendstream",
    "<</Length " + amri.length + ">>\nstream\n" + amri + "\nendstream"
  ];
  var pdf = "%PDF-1.4\n", nafasi = [];
  vitu.forEach(function (v, i) { nafasi.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + v + "\nendobj\n"; });
  var xr = pdf.length;
  pdf += "xref\n0 6\n0000000000 65535 f \n";
  nafasi.forEach(function (n) { pdf += ("000000000" + n).slice(-10) + " 00000 n \n"; });
  pdf += "trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n" + xr + "\n%%EOF";
  return new Blob([Uint8Array.from(pdf, function (h) { return h.charCodeAt(0); })], { type: "application/pdf" });
}

function hifadhiFaili(url, jina) {
  var a = document.createElement("a");
  a.href = url;
  a.download = jina;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

var mtindo = document.createElement("style");
mtindo.textContent = "#eneoPrint{display:none}@media print{@page{size:A4;margin:0}body>*{display:none!important}" +
  "#eneoPrint{display:block!important}#eneoPrint img{width:100%;max-height:100vh;object-fit:contain}}";
document.head.appendChild(mtindo);
var eneoPrint = document.createElement("div");
eneoPrint.id = "eneoPrint";
document.body.appendChild(eneoPrint);

pakuaRisiti = function (andiko) {
  var kodi = (andiko.match(/Risiti Na\. (\S+)/) || [])[1];
  var vitu = mauzoZote.filter(function (m) { return String(m.risiti) === kodi; });
  if (!vitu.length) { alert("Risiti haijapatikana."); return; }
  var c = risitiA4(vitu), picha = c.toDataURL("image/png"), pdf = pdfYaPicha(c);
  var jina = "risiti-" + kodi + ".pdf";
  var d = document.createElement("div");
  d.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;background:white;overflow:auto;padding:10px;z-index:10";
  var img = document.createElement("img");
  img.src = picha;
  img.style.cssText = "width:100%;border:1px solid #999";
  function pakuaPdf() { hifadhiFaili(URL.createObjectURL(pdf), jina); }
  kitufe(d, "⬇️ Hifadhi kwenye simu (PDF)", pakuaPdf);
  kitufe(d, "📲 Tuma WhatsApp", function () {
    var faili = new File([pdf], jina, { type: "application/pdf" });
    if (navigator.canShare && navigator.canShare({ files: [faili] })) {
      navigator.share({ files: [faili] }).catch(function () {});
    } else {
      pakuaPdf();
      alert("Simu imeshindwa kutuma moja kwa moja. PDF imehifadhiwa: iambatanishe WhatsApp.");
    }
  });
  kitufe(d, "🖨️ Print", function () {
    eneoPrint.innerHTML = "";
    var nakala = new Image();
    nakala.onload = function () { window.print(); };
    nakala.src = picha;
    eneoPrint.appendChild(nakala);
  });
  kitufe(d, "Pakua logo", function () {
    var l = document.createElement("canvas");
    l.width = l.height = 600;
    chora_logo(l.getContext("2d"), 0, 0, 600);
    hifadhiFaili(l.toDataURL("image/png"), "logo-duka.png");
  });
  kitufe(d, "Funga", function () { d.remove(); });
  d.appendChild(img);
  document.body.appendChild(d);
};

var wekaRisitiAwali = wekaRisiti;
wekaRisiti = function (mahali, m, namba) {
  var p = wekaRisitiAwali(mahali, m, namba);
  kitufe(mahali, "🧾 Risiti A4", function () { pakuaRisiti(p.textContent); });
  return p;
};
/* ===== MAREKEBISHO YA RISITI ===== */
var risitiA4Awali = risitiA4;
risitiA4 = function (vitu) {
  var c = risitiA4Awali(vitu), x = c.getContext("2d");
  x.fillStyle = "white";
  x.fillRect(70, c.height - 445, 1100, 45);
  return c;
};

var fichaMteja = document.createElement("button");
fichaMteja.textContent = "➕ Taarifa za mteja (si lazima)";
mtejaRisiti.parentNode.insertBefore(fichaMteja, mtejaRisiti);
mtejaRisiti.style.display = "none";
fichaMteja.onclick = function () {
  mtejaRisiti.style.display = mtejaRisiti.style.display === "none" ? "block" : "none";
};

var pakuaAwali = pakuaRisiti;
pakuaRisiti = function (andiko) {
  var kabla = document.body.lastChild;
  pakuaAwali(andiko);
  var paneli = document.body.lastChild;
  if (paneli === kabla) { return; }
  var kodi = (andiko.match(/Risiti Na\. (\S+)/) || [])[1];
  var vitu = mauzoZote.filter(function (m) { return String(m.risiti) === kodi; });
  var fomu = document.createElement("div");
  fomu.innerHTML = '<p>Mteja (si lazima):</p><input type="text" placeholder="Jina la mteja"><br><br>' +
    '<input type="tel" placeholder="Simu ya mteja"><br><br>';
  var sanduku3 = fomu.querySelectorAll("input");
  sanduku3[0].value = vitu[0].mteja || "";
  sanduku3[1].value = vitu[0].mtejaSimu || "";
  kitufe(fomu, "✔ Weka kwenye risiti", function () {
    vitu.forEach(function (m) { m.mteja = sanduku3[0].value.trim(); m.mtejaSimu = sanduku3[1].value.trim(); });
    localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
    paneli.remove();
    pakuaRisiti(andiko);
  });
  paneli.insertBefore(fomu, paneli.querySelector("img"));
};
/* ===== QR CODE ===== */
var maktabaQR = document.createElement("script");
maktabaQR.src = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";
document.body.appendChild(maktabaQR);

var risitiBilaQR = risitiA4;
risitiA4 = function (vitu) {
  var c = risitiBilaQR(vitu);
  if (typeof qrcode !== "function") { return c; }
  var m = vitu[0], jumla = 0, mwisho = 680;
  vitu.forEach(function (v) {
    jumla += v.jumla;
    mwisho += 60 + 38 * [v.exp, v.dozi, v.maelekezo].filter(Boolean).length;
  });
  var juu = mwisho + 70;
  if (juu + 250 > c.height - 420) {
    var kubwa = document.createElement("canvas");
    kubwa.width = c.width;
    kubwa.height = c.height + 260;
    var k = kubwa.getContext("2d");
    k.fillStyle = "white";
    k.fillRect(0, 0, kubwa.width, kubwa.height);
    k.drawImage(c, 0, 0);
    juu = c.height;
    c = kubwa;
  }
  var qr = qrcode(0, "M");
  qr.addData("Duka: " + akaunti.duka + "\nRisiti: " + m.risiti + "\nTarehe: " + m.siku + " " + (m.saa || "") +
    "\nJumla: TZS " + jumla + "\nSimu: " + akaunti.simu);
  qr.make();
  var x = c.getContext("2d"), n = qr.getModuleCount(), p = Math.floor(220 / n);
  x.fillStyle = "black";
  for (var r = 0; r < n; r++) {
    for (var s = 0; s < n; s++) {
      if (qr.isDark(r, s)) { x.fillRect(80 + s * p, juu + r * p, p, p); }
    }
  }
  x.font = "26px sans-serif";
  x.textAlign = "left";
  x.fillText("Skani QR kuona namba ya risiti na jumla", 330, juu + 110);
  return c;
};
/* ===== WASIFU (PROFILE) ===== */
var ukW = document.createElement("div");
ukW.style.display = "none";
ukW.innerHTML = '<h2>Wasifu Wangu</h2>' +
  '<img id="wPicha" alt="" style="width:140px;height:140px;border-radius:50%;object-fit:cover;border:3px solid #0b6b3a">' +
  '<p id="wMaelezo" style="white-space:pre-line"></p>' +
  '<p>Badilisha picha:</p><input type="file" id="wFaili" accept="image/*"><br><br>' +
  '<button id="wOndoaPicha">Ondoa picha</button> <button id="wRudi">Rudi</button>';
document.body.appendChild(ukW);
ukW.appendChild(wasifu);

var hakunaPicha = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<rect width="100" height="100" fill="#ddd"/><circle cx="50" cy="38" r="18" fill="#888"/><ellipse cx="50" cy="88" rx="32" ry="26" fill="#888"/></svg>');

var kitufeWasifu = document.createElement("button");
kitufeWasifu.textContent = "👤 Wasifu";
el("mkuu").insertBefore(kitufeWasifu, el("mkuu").children[1]);

function onyeshaPicha() {
  var u = mimi();
  el("wPicha").src = u.picha || hakunaPicha;
  el("wMaelezo").textContent = "Jina: " + u.jina +
    "\nCheo: " + (aliyeingia.mwenye ? "Mwenye duka (Admin)" : "Muuzaji") +
    "\nSimu: " + (u.simu || "-") +
    "\nDuka: " + akaunti.duka +
    "\nAnwani: " + (akaunti.anwani || "-");
}

function hifadhiPicha(data) {
  var u = mimi();
  var zamani = u.picha;
  u.picha = data;
  try {
    if (aliyeingia.mwenye) { tunzaAkaunti(); } else { tunzaWauzaji(); }
  } catch (e) {
    u.picha = zamani;
    alert("Imeshindikana kuhifadhi picha. Kumbukumbu imejaa.");
  }
  onyeshaPicha();
}

el("wFaili").onchange = function () {
  var f = el("wFaili").files[0];
  if (!f) { return; }
  var url = URL.createObjectURL(f);
  var img = new Image();
  img.onload = function () {
    var c = document.createElement("canvas");
    c.width = c.height = 300;
    var upande = Math.min(img.width, img.height);
    c.getContext("2d").drawImage(img, (img.width - upande) / 2, (img.height - upande) / 2, upande, upande, 0, 0, 300, 300);
    URL.revokeObjectURL(url);
    hifadhiPicha(c.toDataURL("image/jpeg", 0.8));
    el("wFaili").value = "";
  };
  img.onerror = function () { alert("Chagua faili la picha."); };
  img.src = url;
};
el("wOndoaPicha").onclick = function () { if (confirm("Ondoa picha?")) { hifadhiPicha(""); } };

kitufeWasifu.onclick = function () {
  el("mkuu").style.display = "none";
  ukW.style.display = "block";
  anwaniBox.style.display = aliyeingia.mwenye ? "" : "none";
  jazaWasifu();
  onyeshaPicha();
};
el("wRudi").onclick = function () { onyesha("mkuu"); };

var onyeshaWasifuAwali = onyesha;
onyesha = function (ukurasa) {
  ukW.style.display = "none";
  onyeshaWasifuAwali(ukurasa);
};
/* ===== KUKATA PICHA (CROP) ===== */
var kataBox = document.createElement("div");
kataBox.style.display = "none";
kataBox.innerHTML = '<p>Sogeza picha kwa kidole, na ukuze kwa kitelezi:</p>' +
  '<canvas id="kataC" width="300" height="300" style="width:260px;height:260px;touch-action:none;border:1px solid #999"></canvas><br>' +
  '<input type="range" id="kataKuza" min="1" max="4" step="0.01" style="width:260px"><br><br>' +
  '<button id="kataSawa">✔ Tumia picha hii</button> <button id="kataGhairi">Ghairi</button>';
el("wFaili").parentNode.insertBefore(kataBox, el("wFaili").nextSibling);

var kImg = null, kx = 0, ky = 0, kidole = null;

function choraKata(c, mduara) {
  var x = c.getContext("2d");
  var k = 300 / Math.min(kImg.width, kImg.height) * Number(el("kataKuza").value);
  var w = kImg.width * k, h = kImg.height * k;
  kx = Math.min(0, Math.max(300 - w, kx));
  ky = Math.min(0, Math.max(300 - h, ky));
  x.fillStyle = "white";
  x.fillRect(0, 0, 300, 300);
  x.drawImage(kImg, kx, ky, w, h);
  if (mduara) {
    x.fillStyle = "rgba(0,0,0,0.55)";
    x.beginPath();
    x.rect(0, 0, 300, 300);
    x.arc(150, 150, 150, 0, Math.PI * 2, true);
    x.fill();
  }
}

el("wFaili").onchange = function () {
  var f = el("wFaili").files[0];
  if (!f) { return; }
  var url = URL.createObjectURL(f);
  var img = new Image();
  img.onload = function () {
    URL.revokeObjectURL(url);
    kImg = img;
    var k = 300 / Math.min(img.width, img.height);
    kx = (300 - img.width * k) / 2;
    ky = (300 - img.height * k) / 2;
    el("kataKuza").value = 1;
    el("kataKuza").dataset.zamani = 1;
    kataBox.style.display = "block";
    choraKata(el("kataC"), true);
    el("wFaili").value = "";
  };
  img.onerror = function () { alert("Chagua faili la picha."); };
  img.src = url;
};

el("kataKuza").oninput = function () {
  var mpya = Number(el("kataKuza").value), uwiano = mpya / Number(el("kataKuza").dataset.zamani);
  kx = 150 - (150 - kx) * uwiano;
  ky = 150 - (150 - ky) * uwiano;
  el("kataKuza").dataset.zamani = mpya;
  choraKata(el("kataC"), true);
};

el("kataC").onpointerdown = function (e) {
  kidole = { x: e.clientX, y: e.clientY };
  el("kataC").setPointerCapture(e.pointerId);
};
el("kataC").onpointermove = function (e) {
  if (!kidole) { return; }
  var uwiano = 300 / el("kataC").clientWidth;
  kx += (e.clientX - kidole.x) * uwiano;
  ky += (e.clientY - kidole.y) * uwiano;
  kidole = { x: e.clientX, y: e.clientY };
  choraKata(el("kataC"), true);
};
el("kataC").onpointerup = el("kataC").onpointercancel = function () { kidole = null; };

function fungaKata() { kataBox.style.display = "none"; kImg = null; kidole = null; }

el("kataSawa").onclick = function () {
  var c = document.createElement("canvas");
  c.width = c.height = 300;
  choraKata(c, false);
  hifadhiPicha(c.toDataURL("image/jpeg", 0.85));
  fungaKata();
};
el("kataGhairi").onclick = fungaKata;

var onyeshaKataAwali = onyesha;
onyesha = function (ukurasa) {
  fungaKata();
  onyeshaKataAwali(ukurasa);
};
/* ===== HATUA 1: STOCK, KUHARIRI NA KUTAFUTA ===== */
var kumbukumbu = [];
try { kumbukumbu = JSON.parse(localStorage.getItem("kumbukumbuStock")) || []; } catch (e) {}
funguo.push("kumbukumbuStock");

var rejeshaH1 = el("rejesha").onclick;
el("rejesha").onclick = function () {
  try {
    var data = JSON.parse(el("sandukuNakala").value);
    if (data && data.mfumo === "DLDM" && !data.kumbukumbuStock) {
      data.kumbukumbuStock = [];
      el("sandukuNakala").value = JSON.stringify(data);
    }
  } catch (e) {}
  rejeshaH1();
};

function andikaKumbukumbu(maelezo) {
  kumbukumbu.push({ siku: siku(), saa: new Date().toTimeString().slice(0, 5), nani: aliyeingia.jina, maelezo: maelezo });
  localStorage.setItem("kumbukumbuStock", JSON.stringify(kumbukumbu));
}

function dawaMoja(a, b) {
  return a.jina.toLowerCase() === b.jina.toLowerCase() && a.aina === b.aina && a.kipimo === b.kipimo;
}

function sandukuTafuta(maandishi, kazi) {
  var t = document.createElement("input");
  t.type = "search";
  t.placeholder = maandishi;
  t.style.width = "100%";
  t.oninput = kazi;
  return t;
}

/* Kutafuta wakati wa kuuza: inayoisha mapema inakuja kwanza */
var tafutaUza = sandukuTafuta("🔍 Tafuta dawa (andika herufi)", function () { jazaOrodha(); });
el("chaguaDawa").parentNode.insertBefore(tafutaUza, el("chaguaDawa"));

jazaOrodha = function () {
  var s = el("chaguaDawa"), neno = tafutaUza.value.trim().toLowerCase();
  s.innerHTML = "";
  s.add(new Option("Chagua dawa", ""));
  dawaZote.map(function (d, n) { return { d: d, n: n }; })
    .filter(function (v) { return Number(v.d.idadi) > 0 && v.d.jina.toLowerCase().indexOf(neno) !== -1; })
    .sort(function (a, b) { return a.d.jina.localeCompare(b.d.jina) || a.d.mwisho.localeCompare(b.d.mwisho); })
    .forEach(function (v) { s.add(new Option(v.d.jina + " (" + v.d.idadi + ") | exp " + v.d.mwisho, v.n)); });
  if (neno && s.options.length === 2) { s.selectedIndex = 1; }
  el("idadiUza").value = "";
  hesabu();
};

var kitufeMauzo = Array.from(el("mkuu").querySelectorAll("button")).find(function (b) { return b.textContent === "Mauzo"; });
var funguaMauzo = kitufeMauzo.onclick;
kitufeMauzo.onclick = function () { tafutaUza.value = ""; funguaMauzo(); };

/* Risiti ionyeshe tarehe ya batch iliyouzwa */
var uzaH1 = el("uza").onclick;
el("uza").onclick = function () {
  var n = mauzoZote.length;
  var tarehe = kikapu.map(function (k) { return k.d.mwisho; });
  uzaH1();
  if (mauzoZote.length === n) { return; }
  mauzoZote.slice(n).forEach(function (m, i) { m.exp = tarehe[i]; });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  tafutaUza.value = "";
  jazaOrodha();
};

/* Orodha ya dawa yenye Stock na Hariri */
var tafutaDawa = sandukuTafuta("🔍 Tafuta kwenye dawa zilizopo", function () { onyeshaDawa(); });
orodha.parentNode.insertBefore(tafutaDawa, orodha);

function fomu(mahali, sehemu, jinaKitufe, kazi) {
  var zamani = document.getElementById("fomuDawa");
  if (zamani) { zamani.remove(); }
  var f = document.createElement("div");
  f.id = "fomuDawa";
  f.style.cssText = "border:2px solid #0b6b3a;padding:8px";
  var masanduku = sehemu.map(function (s) {
    var lebo = document.createElement("label");
    lebo.textContent = s[0] + ": ";
    var i = document.createElement("input");
    i.type = s[1];
    i.value = s[2];
    lebo.appendChild(i);
    f.appendChild(lebo);
    f.appendChild(document.createElement("br"));
    return i;
  });
  kitufe(f, jinaKitufe, function () { kazi(masanduku.map(function (i) { return i.value.trim(); })); });
  kitufe(f, "Ghairi", function () { f.remove(); });
  mahali.appendChild(f);
}

function ongezaStock(d, mahali) {
  fomu(mahali, [["Idadi mpya iliyoingia", "number", ""], ["Bei ya kununua (TZS)", "number", d.kununua],
    ["Bei ya kuuza (TZS)", "number", d.kuuza], ["Tarehe ya kuisha ya mzigo huu", "date", ""]], "✔ Ongeza", function (v) {
    var q = Number(v[0]);
    if (!Number.isInteger(q) || q <= 0 || !(Number(v[1]) > 0) || !(Number(v[2]) > 0) || !v[3]) { alert("Jaza sehemu zote kwa usahihi."); return; }
    if (v[3] <= siku()) { alert("Mzigo huu umeisha muda. Usiupokee."); return; }
    if (Number(v[2]) < Number(v[1]) && !confirm("Bei ya kuuza ni ndogo kuliko ya kununua. Endelea?")) { return; }
    var batch = dawaZote.find(function (x) { return dawaMoja(x, d) && x.mwisho === v[3] && Number(x.kununua) === Number(v[1]); });
    if (batch) { batch.idadi = Number(batch.idadi) + q; }
    else { dawaZote.push(Object.assign({}, d, { idadi: q, kununua: v[1], mwisho: v[3] })); }
    dawaZote.forEach(function (x) { if (dawaMoja(x, d)) { x.kuuza = v[2]; } });
    tunza();
    andikaKumbukumbu("Stock +" + q + " " + d.jina + " (exp " + v[3] + ", nunua " + v[1] + ", uza " + v[2] + ")");
    onyeshaDawa();
  });
}

function haririDawa(d, mahali) {
  fomu(mahali, [["Jina", "text", d.jina], ["Bei ya kununua (batch hii)", "number", d.kununua],
    ["Bei ya kuuza", "number", d.kuuza], ["Kiwango cha tahadhari", "number", d.chini],
    ["Tarehe ya kuisha (batch hii)", "date", d.mwisho]], "✔ Hifadhi", function (v) {
    if (!v[0] || !(Number(v[1]) > 0) || !(Number(v[2]) > 0) || v[3] === "" || !(Number(v[3]) >= 0) || !v[4]) { alert("Jaza sehemu zote kwa usahihi."); return; }
    if (Number(v[2]) < Number(v[1]) && !confirm("Bei ya kuuza ni ndogo kuliko ya kununua. Endelea?")) { return; }
    var kabla = d.jina + " (nunua " + d.kununua + ", uza " + d.kuuza + ", tahadhari " + d.chini + ", exp " + d.mwisho + ")";
    var zake = dawaZote.filter(function (x) { return dawaMoja(x, d); });
    zake.forEach(function (x) { x.jina = v[0]; x.kuuza = v[2]; x.chini = v[3]; });
    d.kununua = v[1];
    d.mwisho = v[4];
    tunza();
    andikaKumbukumbu("Hariri: " + kabla + " → " + v[0] + " (nunua " + v[1] + ", uza " + v[2] + ", tahadhari " + v[3] + ", exp " + v[4] + ")");
    onyeshaDawa();
  });
}

onyeshaDawa = function () {
  var neno = tafutaDawa.value.trim().toLowerCase();
  orodha.innerHTML = "<h3>Dawa zilizohifadhiwa</h3>";
  dawaZote.slice()
    .sort(function (a, b) { return a.jina.localeCompare(b.jina) || a.mwisho.localeCompare(b.mwisho); })
    .forEach(function (d) {
      if (d.jina.toLowerCase().indexOf(neno) === -1) { return; }
      var div = document.createElement("div");
      orodha.appendChild(div);
      var p = mstari(div, d.jina + " | " + d.aina + " | Idadi: " + d.idadi + " | TZS " + d.kuuza + " | exp " + d.mwisho + " ");
      kitufe(p, "➕ Stock", function () { ongezaStock(d, div); });
      kitufe(p, "✏️ Hariri", function () { haririDawa(d, div); });
      kitufe(p, "Futa", function () {
        if (!confirm("Futa " + d.jina + " (exp " + d.mwisho + ")?")) { return; }
        dawaZote.splice(dawaZote.indexOf(d), 1);
        tunza();
        andikaKumbukumbu("Imefutwa: " + d.jina + " (idadi " + d.idadi + ", exp " + d.mwisho + ")");
        onyeshaDawa();
      });
    });
  var h = document.createElement("h3");
  h.textContent = "Kumbukumbu ya mabadiliko";
  orodha.appendChild(h);
  kumbukumbu.slice(-10).reverse().forEach(function (k) {
    mstari(orodha, k.siku + " " + k.saa + " | " + k.nani + " | " + k.maelezo);
  });
};

/* Tahadhari ya stock ihesabu batch zote za dawa moja */
onyeshaTahadhari = function () {
  var mpaka = new Date();
  mpaka.setDate(mpaka.getDate() + 90);
  var miezi3 = mpaka.toLocaleDateString("en-CA"), idadiYake = 0, zilizohesabiwa = [];
  sehemuTahadhari.innerHTML = "<h3>Tahadhari</h3>";
  function weka(andiko, rangi) { mstari(sehemuTahadhari, andiko).style.color = rangi; idadiYake++; }
  dawaZote.forEach(function (d) {
    if (Number(d.idadi) > 0 && d.mwisho < siku()) { weka("🔴 IMEISHA MUDA: " + d.jina + " (" + d.mwisho + ")", "red"); }
    else if (Number(d.idadi) > 0 && d.mwisho <= miezi3) { weka("🟠 Inakaribia kuisha: " + d.jina + " (" + d.mwisho + ")", "#c46200"); }
    if (zilizohesabiwa.some(function (x) { return dawaMoja(x, d); })) { return; }
    zilizohesabiwa.push(d);
    var jumla = dawaZote.reduce(function (a, x) { return a + (dawaMoja(x, d) && x.mwisho >= siku() ? Number(x.idadi) : 0); }, 0);
    if (jumla <= Number(d.chini)) { weka("📦 Stock iko chini: " + d.jina + " (zimebaki " + jumla + ")", "blue"); }
  });
  if (!idadiYake) { mstari(sehemuTahadhari, "✔ Hakuna tahadhari."); }
};

onyeshaDawa();
/* ===== TAFUTA DAWA: ORODHA INAYOONEKANA ===== */
var matokeo = document.createElement("div");
tafutaUza.parentNode.insertBefore(matokeo, tafutaUza.nextSibling);

var jazaZoteH1 = jazaOrodha;
jazaOrodha = function () {
  var neno = tafutaUza.value;
  tafutaUza.value = "";
  jazaZoteH1();
  tafutaUza.value = neno;
  onyeshaMatokeo();
};

function onyeshaMatokeo() {
  var neno = tafutaUza.value.trim().toLowerCase();
  matokeo.innerHTML = "";
  if (!neno) { return; }
  var zilizopo = Array.from(el("chaguaDawa").options).filter(function (o) {
    return o.value !== "" && dawaZote[o.value].jina.toLowerCase().indexOf(neno) === 0;
  });
  zilizopo.forEach(function (o) {
    var b = document.createElement("button");
    b.textContent = o.text + " | TZS " + dawaZote[o.value].kuuza;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:10px;margin:2px 0";
    b.onclick = function () {
      el("chaguaDawa").value = o.value;
      tafutaUza.value = "";
      matokeo.innerHTML = "";
      hesabu();
      el("idadiUza").focus();
    };
    matokeo.appendChild(b);
  });
  if (!zilizopo.length) { mstari(matokeo, "Hakuna dawa inayoanza na \"" + neno + "\"."); }
}

tafutaUza.oninput = onyeshaMatokeo;
/* ===== TAFUTA KUNDI LA DAWA ===== */
var tafutaKundi = sandukuTafuta("🔍 Tafuta kundi (andika herufi)", onyeshaMakundi);
var matokeoKundi = document.createElement("div");
el("kundi").parentNode.insertBefore(tafutaKundi, el("kundi"));
el("kundi").parentNode.insertBefore(matokeoKundi, el("kundi"));

function onyeshaMakundi() {
  var neno = tafutaKundi.value.trim().toLowerCase();
  matokeoKundi.innerHTML = "";
  if (!neno) { return; }
  var zilizopo = Array.from(el("kundi").options).filter(function (o) {
    return o.value !== "" && o.value.toLowerCase().indexOf(neno) !== -1;
  });
  zilizopo.sort(function (a, b) {
    return (a.value.toLowerCase().indexOf(neno) !== 0) - (b.value.toLowerCase().indexOf(neno) !== 0);
  });
  zilizopo.forEach(function (o) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = o.value;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:10px;margin:2px 0";
    b.onclick = function () {
      el("kundi").value = o.value;
      tafutaKundi.value = "";
      matokeoKundi.innerHTML = "";
      kagua();
    };
    matokeoKundi.appendChild(b);
  });
  if (!zilizopo.length) { mstari(matokeoKundi, "Kundi halipo. Liongeze hapa chini."); }
}
/* ===== MALIPO KWA KILA DAWA ===== */
[sehemuDozi, malipoBox, sehemuKikapu, el("mtejaBox"), fichaMteja, mtejaRisiti].forEach(function (s) {
  el("uza").parentNode.insertBefore(s, el("uza"));
});
malipoBox.querySelector("p").textContent = "Njia ya malipo ya dawa hii:";
el("malipo").onchange = null;

onyeshaKikapu = function () {
  var mahali = el("orodhaKikapu"), jumla = 0, deni = 0;
  mahali.innerHTML = "";
  kikapu.forEach(function (k, n) {
    var bei = k.idadi * k.d.kuuza;
    jumla += bei;
    if (k.njia === "Deni") { deni += bei; }
    var p = mstari(mahali, k.d.jina + " x" + k.idadi + " = TZS " + bei.toLocaleString() + " [" + k.njia + "] ");
    kitufe(p, "Ondoa", function () { kikapu.splice(n, 1); onyeshaKikapu(); });
  });
  if (kikapu.length) {
    mstari(mahali, "JUMLA: TZS " + jumla.toLocaleString() + " | Analipa: " + (jumla - deni).toLocaleString() +
      " | Deni: " + deni.toLocaleString()).style.fontWeight = "bold";
  }
  el("mtejaBox").style.display = deni ? "block" : "none";
};

el("wekaKikapu").onclick = function () {
  var d = chaguliwa(), q = Number(el("idadiUza").value), ujumbe = el("ujumbeMauzo");
  if (!d || !Number.isInteger(q) || q <= 0) { ujumbe.textContent = "Chagua dawa na idadi sahihi."; return; }
  if (d.mwisho < siku()) { ujumbe.textContent = "⛔ Dawa hii imeisha muda. Usiuze!"; return; }
  var tayari = kikapu.reduce(function (a, k) { return a + (k.d === d ? k.idadi : 0); }, 0);
  if (q + tayari > Number(d.idadi)) { ujumbe.textContent = "Stock haitoshi."; return; }
  if (hatari(d) && !confirm("ONYO: Dawa hii hairuhusiwi DLDM. Endelea?")) { return; }
  kikapu.push({ d: d, idadi: q, njia: el("malipo").value, dozi: el("dozi").value.trim(), maelekezo: el("maelekezo").value.trim() });
  el("chaguaDawa").value = el("idadiUza").value = el("dozi").value = el("maelekezo").value = "";
  el("malipo").value = "Taslimu";
  ujumbe.textContent = "";
  risitiMpya.innerHTML = "";
  hesabu();
  onyeshaKikapu();
};

el("uza").onclick = function () {
  var ujumbe = el("ujumbeMauzo");
  if (!kikapu.length) { ujumbe.textContent = "Kikapu ni tupu. Weka dawa kwanza."; return; }
  var zaDeni = kikapu.filter(function (k) { return k.njia === "Deni"; });
  var jina = (zaDeni.length ? el("mteja") : el("rJina")).value.trim();
  var simu = (zaDeni.length ? el("mtejaSimu") : el("rSimu")).value.trim();
  if (zaDeni.length && (!jina || !simu)) { ujumbe.textContent = "Andika jina na simu ya mteja anayekopa."; return; }
  var n = mauzoZote.length, kodi = kodiMpya(), saa = new Date().toTimeString().slice(0, 5);
  kikapu.forEach(function (k) {
    var d = k.d;
    d.idadi = Number(d.idadi) - k.idadi;
    mauzoZote.push({ risiti: kodi, siku: siku(), saa: saa, jina: d.jina, idadi: k.idadi,
      jumla: k.idadi * d.kuuza, faida: k.idadi * (d.kuuza - d.kununua), malipo: k.njia,
      mteja: jina, mtejaSimu: simu, muuzaji: aliyeingia.jina, dozi: k.dozi, maelekezo: k.maelekezo, exp: d.mwisho });
  });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  tunza();
  onyeshaDawa();
  if (zaDeni.length) {
    var mwisho = zaDeni[zaDeni.length - 1];
    var mengine = zaDeni.slice(0, -1).map(function (k) { return k.d.jina + " x" + k.idadi + ", "; }).join("");
    madeniZote.push({ siku: siku(), mteja: jina, simu: simu, dawa: mengine + mwisho.d.jina, idadi: mwisho.idadi,
      deni: zaDeni.reduce(function (a, k) { return a + k.idadi * k.d.kuuza; }, 0),
      mwisho: baadaYaSiku(siku(), Math.max(1, parseInt(el("sikuDeni").value, 10) || 5)), muuzaji: aliyeingia.jina });
    tunzaMadeni();
  }
  kikapu = [];
  onyeshaKikapu();
  el("malipo").value = "Taslimu";
  el("mteja").value = el("mtejaSimu").value = el("rJina").value = el("rSimu").value = "";
  el("sikuDeni").value = 5;
  tafutaUza.value = "";
  jazaOrodha();
  onyeshaLeo();
  ujumbe.textContent = "✔ Imeuzwa.";
  risitiMpya.innerHTML = "";
  var p = wekaRisiti(risitiMpya, mauzoZote[n], kodi);
  var chini = document.createElement("div");
  risitiMpya.appendChild(chini);
  kitufe(chini, "Nakili risiti", function () { nakiliAndiko(p.textContent); });
  kitufe(chini, "Ruka", function () { risitiMpya.innerHTML = ""; });
};

function muhtasariMalipo(vitu) {
  var deni = 0, imelipwa = 0, njia = [];
  vitu.forEach(function (v) {
    var j = v.malipo || "Taslimu";
    if (njia.indexOf(j) === -1) { njia.push(j); }
    if (j === "Deni") { deni += v.jumla; } else { imelipwa += v.jumla; }
  });
  if (njia.length === 1) { return njia[0]; }
  return "Imelipwa TZS " + imelipwa.toLocaleString() + (deni ? " | Deni TZS " + deni.toLocaleString() : "");
}

andikoLaRisiti = function (m, namba) {
  var vitu = m.risiti ? mauzoZote.filter(function (x) { return x.risiti === m.risiti; }) : [m];
  var jumla = 0;
  var mistari = vitu.map(function (x) {
    jumla += x.jumla;
    return x.jina + " x" + x.idadi + " = " + x.jumla.toLocaleString() + " [" + (x.malipo || "Taslimu") + "]" +
      (x.dozi ? "\n  Dozi: " + x.dozi : "") + (x.maelekezo ? "\n  Maelekezo: " + x.maelekezo : "");
  });
  return akaunti.duka + "\nSimu: " + akaunti.simu + "\nRisiti Na. " + (m.risiti || namba) +
    "\nTarehe: " + m.siku + " " + (m.saa || "") + "\n----------------\n" + mistari.join("\n") +
    "\n----------------\nJUMLA: TZS " + jumla.toLocaleString() + "\nMalipo: " + muhtasariMalipo(vitu) +
    (m.mteja ? "\nMteja: " + m.mteja : "") + "\nMuuzaji: " + (m.muuzaji || "-") + "\nAsante, karibu tena.";
};

var risitiA4Malipo = risitiA4;
risitiA4 = function (vitu) {
  var muhtasari = muhtasariMalipo(vitu);
  var mchanganyiko = vitu.some(function (v) { return v.malipo !== vitu[0].malipo; });
  return risitiA4Malipo(vitu.map(function (v, i) {
    var nakala = Object.assign({}, v);
    if (mchanganyiko) { nakala.jina = v.jina + " [" + (v.malipo || "Taslimu") + "]"; }
    if (i === 0) { nakala.malipo = muhtasari; }
    return nakala;
  }));
};
/* ===== HATUA 2: KUREKEBISHA MAUZO ===== */
var uzaH2 = el("uza").onclick;
el("uza").onclick = function () {
  var nM = mauzoZote.length, nD = madeniZote.length;
  uzaH2();
  if (madeniZote.length > nD) {
    madeniZote[madeniZote.length - 1].risiti = mauzoZote[nM].risiti;
    tunzaMadeni();
  }
};

var ukRk = document.createElement("div");
ukRk.style.display = "none";
ukRk.innerHTML = '<h2>Rekebisha Mauzo</h2><input type="search" id="rkTafuta" placeholder="Namba ya risiti, dawa au mteja" style="width:100%">' +
  '<div id="rkOrodha"></div><h3>Marekebisho yaliyofanyika</h3><div id="rkKumbukumbu"></div><button id="rkRudi">Rudi</button>';
document.body.appendChild(ukRk);

var kitufeRk = document.createElement("button");
kitufeRk.textContent = "🔧 Rekebisha Mauzo";
el("mkuu").insertBefore(kitufeRk, el("mkuu").querySelector('[onclick="toka()"]'));

var onyeshaH2 = onyesha;
onyesha = function (ukurasa) {
  ukRk.style.display = "none";
  onyeshaH2(ukurasa);
  if (ukurasa === "mkuu") { kitufeRk.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none"; }
};

kitufeRk.onclick = function () {
  if (!aliyeingia.mwenye) { return; }
  el("mkuu").style.display = "none";
  ukRk.style.display = "block";
  el("rkTafuta").value = "";
  onyeshaRk();
};
el("rkRudi").onclick = function () { onyesha("mkuu"); };
el("rkTafuta").oninput = function () { onyeshaRk(); };

function onyeshaRk() {
  var neno = el("rkTafuta").value.trim().toLowerCase(), mahali = el("rkOrodha"), idadiYake = 0;
  mahali.innerHTML = "";
  for (var i = mauzoZote.length - 1; i >= 0 && idadiYake < 15; i--) {
    var m = mauzoZote[i];
    if ([m.risiti, m.jina, m.mteja || ""].join(" ").toLowerCase().indexOf(neno) === -1) { continue; }
    idadiYake++;
    (function (m) {
      var div = document.createElement("div");
      mahali.appendChild(div);
      var p = mstari(div, m.siku + " " + (m.saa || "") + " | " + m.risiti + " | " + m.jina + " x" + m.idadi +
        " | TZS " + m.jumla.toLocaleString() + " [" + (m.malipo || "Taslimu") + "] | " + (m.muuzaji || "-") + " ");
      kitufe(p, "Rekebisha", function () { fomuRk(m, div); });
    })(m);
  }
  if (!idadiYake) { mstari(mahali, "Hakuna mauzo."); }
  var k = el("rkKumbukumbu");
  k.innerHTML = "";
  kumbukumbu.filter(function (x) { return x.rejesho; }).slice(-10).reverse().forEach(function (x) {
    mstari(k, x.siku + " " + x.saa + " | " + x.nani + " | " + x.maelezo);
  });
}

function fomuRk(m, div) {
  var zamani = document.getElementById("rkFomu");
  if (zamani) { zamani.remove(); }
  var f = document.createElement("div");
  f.id = "rkFomu";
  f.style.cssText = "border:2px solid #c62828;padding:8px";
  f.innerHTML = 'Idadi ya kurudisha/kufuta: <input type="number" value="' + Number(m.idadi) + '"><br>' +
    '<input type="text" placeholder="Sababu (lazima)" style="width:100%"><br>' +
    '<label><input type="checkbox"> Dawa iko salama, irudi kwenye stock</label><br>';
  var s = f.querySelectorAll("input");
  kitufe(f, "✔ Thibitisha", function () { rekebisha(m, Number(s[0].value), s[1].value.trim(), s[2].checked); });
  kitufe(f, "Ghairi", function () { f.remove(); });
  div.appendChild(f);
}

function rekebisha(m, q, sababu, irudi) {
  if (!Number.isInteger(q) || q <= 0 || q > m.idadi) { alert("Idadi si sahihi."); return; }
  if (!sababu) { alert("Andika sababu."); return; }
  if (m.siku < baadaYaSiku(siku(), -1) && !confirm("Imepita siku 1 ya sera ya kurudisha. Endelea?")) { return; }

  var thamani = m.jumla / m.idadi * q;
  var gharama = (m.jumla - m.faida) / m.idadi * q;

  var deni = null;
  if (m.malipo === "Deni") {
    var wagombea = madeniZote.filter(function (d) {
      return d.risiti ? d.risiti === m.risiti : d.siku === m.siku && d.mteja === m.mteja && d.dawa.indexOf(m.jina) !== -1;
    });
    deni = wagombea.find(function (d) { return d.deni > 0; }) || wagombea[0];
    if (!deni) { alert("Deni la mauzo haya halijapatikana. Hakuna kilichobadilishwa."); return; }
  }

  var batch = null, mfano = null;
  if (irudi) {
    mfano = dawaZote.find(function (d) { return d.jina === m.jina; });
    batch = dawaZote.find(function (d) { return d.jina === m.jina && (!m.exp || d.mwisho === m.exp); });
    if (!batch && !mfano) { alert("Dawa hii haipo tena kwenye orodha. Iongeze kwanza."); return; }
  }

  var punguzoDeni = deni ? Math.min(deni.deni, thamani) : 0;
  var pesa = thamani - punguzoDeni;
  if (!confirm("Rekebisha " + m.jina + " x" + q + "? Pesa ya kumrudishia mteja: TZS " + pesa.toLocaleString())) { return; }

  if (irudi) {
    if (batch) { batch.idadi = Number(batch.idadi) + q; }
    else { dawaZote.push(Object.assign({}, mfano, { idadi: q, mwisho: m.exp })); }
    tunza();
  } else {
    hasaraZote.push({ siku: siku(), jina: m.jina + " (imerudishwa, haifai)", idadi: q, thamani: gharama });
    localStorage.setItem("hasaraZote", JSON.stringify(hasaraZote));
  }
  if (deni) { deni.deni -= punguzoDeni; tunzaMadeni(); }

  kumbukumbu.push({ siku: siku(), saa: new Date().toTimeString().slice(0, 5), nani: aliyeingia.jina,
    maelezo: "Risiti " + m.risiti + ": " + m.jina + " x" + q + " (TZS " + thamani.toLocaleString() + "). Sababu: " + sababu +
      (irudi ? " | Imerudi stock" : " | Haikurudi stock") + " | Pesa iliyorudishwa: " + pesa.toLocaleString(),
    rejesho: { risiti: m.risiti, jina: m.jina, idadi: q, pesa: pesa, njia: m.malipo || "Taslimu",
      sikuYaMauzo: m.siku, muuzaji: m.muuzaji || "" } });
  localStorage.setItem("kumbukumbuStock", JSON.stringify(kumbukumbu));

  if (q === m.idadi) { mauzoZote.splice(mauzoZote.indexOf(m), 1); }
  else {
    m.idadi -= q;
    m.jumla -= thamani;
    m.faida -= thamani - gharama;
  }
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  onyeshaDawa();
  onyeshaHasara();
  onyeshaRk();
}
/* ===== REKEBISHA: NAMBA KAMILI YA RISITI TU ===== */
el("rkTafuta").placeholder = "🔍 Andika namba kamili ya risiti";
el("rkTafuta").setAttribute("autocapitalize", "characters");

var onyeshaRkAwali = onyeshaRk;
onyeshaRk = function () {
  var namba = el("rkTafuta").value.trim(), mahali = el("rkOrodha");
  onyeshaRkAwali();
  mahali.innerHTML = "";
  if (!namba) { mstari(mahali, "Andika namba kamili ya risiti."); return; }
  var zilizopo = mauzoZote.filter(function (m) { return String(m.risiti) === namba; });
  if (!zilizopo.length) { mstari(mahali, "Hakuna risiti yenye namba hiyo. Hakikisha ni kamili na herufi kubwa."); return; }
  zilizopo.forEach(function (m) {
    var div = document.createElement("div");
    mahali.appendChild(div);
    var p = mstari(div, m.siku + " " + (m.saa || "") + " | " + m.risiti + " | " + m.jina + " x" + m.idadi +
      " | TZS " + m.jumla.toLocaleString() + " [" + (m.malipo || "Taslimu") + "] | " + (m.muuzaji || "-") + " ");
    kitufe(p, "Rekebisha", function () { fomuRk(m, div); });
  });
};
/* ===== HATUA 3: KUFUNGA SIKU ===== */
var kufungaZote = [];
try { kufungaZote = JSON.parse(localStorage.getItem("kufungaZote")) || []; } catch (e) {}
funguo.push("kufungaZote");

var rejeshaH3 = el("rejesha").onclick;
el("rejesha").onclick = function () {
  try {
    var data = JSON.parse(el("sandukuNakala").value);
    if (data && data.mfumo === "DLDM" && !data.kufungaZote) {
      data.kufungaZote = [];
      el("sandukuNakala").value = JSON.stringify(data);
    }
  } catch (e) {}
  rejeshaH3();
};

var njiaZaPesa = Array.from(el("malipo").options).map(function (o) { return o.text; })
  .filter(function (n) { return n !== "Deni"; });

/* Malipo ya deni yaandikwe: njia na aliyepokea */
var onyeshaMadeniH3 = onyeshaMadeni;
onyeshaMadeni = function () {
  onyeshaMadeniH3();
  var wadaiwa = madeniZote.filter(function (d) { return d.deni > 0; });
  Array.from(el("orodhaMadeni").querySelectorAll("button"))
    .filter(function (b) { return b.textContent === "Lipa"; })
    .forEach(function (b, n) {
      var d = wadaiwa[n];
      b.onclick = function () {
        var zamani = document.getElementById("lipaFomu");
        if (zamani) { zamani.remove(); }
        var f = document.createElement("div");
        f.id = "lipaFomu";
        f.innerHTML = '<input type="number" placeholder="Amelipa TZS"> <select></select> ';
        var kiasiBox = f.querySelector("input"), njiaBox = f.querySelector("select");
        njiaZaPesa.forEach(function (j) { njiaBox.add(new Option(j, j)); });
        kitufe(f, "✔ Pokea", function () {
          var kiasi = Number(kiasiBox.value);
          if (!(kiasi > 0) || kiasi > d.deni) { alert("Kiasi si sahihi."); return; }
          d.deni -= kiasi;
          tunzaMadeni();
          kumbukumbu.push({ siku: siku(), saa: new Date().toTimeString().slice(0, 5), nani: aliyeingia.jina,
            maelezo: "Deni limelipwa: " + d.mteja + " TZS " + kiasi.toLocaleString() + " [" + njiaBox.value + "]",
            malipoDeni: { kiasi: kiasi, njia: njiaBox.value } });
          localStorage.setItem("kumbukumbuStock", JSON.stringify(kumbukumbu));
          onyeshaMadeni();
        });
        b.parentNode.appendChild(f);
      };
    });
};

function pesaInayotarajiwa(tarehe, nani) {
  var t = {};
  njiaZaPesa.forEach(function (j) { t[j] = 0; });
  function ongeza(njia, kiasi) { if (njia !== "Deni") { t[njia] = (t[njia] || 0) + kiasi; } }
  mauzoZote.forEach(function (m) {
    if (m.siku === tarehe && m.muuzaji === nani) { ongeza(m.malipo || "Taslimu", m.jumla); }
  });
  kumbukumbu.forEach(function (k) {
    if (k.siku !== tarehe || k.nani !== nani) { return; }
    if (k.malipoDeni) { ongeza(k.malipoDeni.njia, k.malipoDeni.kiasi); }
    if (k.rejesho && k.rejesho.sikuYaMauzo !== tarehe && k.rejesho.pesa > 0) {
      ongeza(k.rejesho.njia === "Deni" ? "Taslimu" : k.rejesho.njia, -k.rejesho.pesa);
    }
  });
  return t;
}

var ukF = document.createElement("div");
ukF.style.display = "none";
ukF.innerHTML = '<h2>Kufunga Siku</h2><div id="fFomu"></div><p id="fUjumbe"></p><div id="fRipoti"></div><button id="fRudi">Rudi</button>';
document.body.appendChild(ukF);

var kitufeF = document.createElement("button");
kitufeF.textContent = "🔒 Funga Siku";
el("mkuu").insertBefore(kitufeF, el("mkuu").querySelector('[onclick="toka()"]'));

var onyeshaH3 = onyesha;
onyesha = function (ukurasa) {
  ukF.style.display = "none";
  onyeshaH3(ukurasa);
};

function yamefungwa() {
  return kufungaZote.some(function (k) { return k.siku === siku() && k.muuzaji === aliyeingia.jina; });
}

function onyeshaFomuF() {
  var mahali = el("fFomu");
  mahali.innerHTML = "";
  if (yamefungwa()) { mstari(mahali, "✔ Umeshafunga siku ya leo."); return; }
  mstari(mahali, "Hesabu pesa zako za leo (" + siku() + "), kisha andika ulichonacho. Andika 0 kama hakuna.");
  function sanduku(lebo) {
    var p = mstari(mahali, lebo + ": ");
    var i = document.createElement("input");
    i.type = "number";
    p.appendChild(i);
    return i;
  }
  var chenji = sanduku("Chenji uliyoanza nayo asubuhi");
  var matumizi = sanduku("Pesa taslimu uliyotoa kwa matumizi");
  var masanduku = njiaZaPesa.map(function (j) { return sanduku(j + " uliyonayo"); });
  var sababu = document.createElement("input");
  sababu.placeholder = "Maelezo (mf. pesa ilitumika wapi)";
  sababu.style.width = "100%";
  mahali.appendChild(sababu);
  kitufe(mahali, "✔ Funga Siku", function () {
    var zote = [chenji, matumizi].concat(masanduku);
    if (zote.some(function (i) { return i.value === "" || !(Number(i.value) >= 0); })) { alert("Jaza sehemu zote. Andika 0 kama hakuna."); return; }
    if (yamefungwa()) { return; }
    if (!confirm("Funga siku? Huwezi kubadilisha baadaye.")) { return; }
    var tarajiwa = pesaInayotarajiwa(siku(), aliyeingia.jina), halisi = {};
    tarajiwa.Taslimu += Number(chenji.value) - Number(matumizi.value);
    njiaZaPesa.forEach(function (j, n) { halisi[j] = Number(masanduku[n].value); });
    kufungaZote.push({ siku: siku(), saa: new Date().toTimeString().slice(0, 5), muuzaji: aliyeingia.jina,
      chenji: Number(chenji.value), matumizi: Number(matumizi.value), tarajiwa: tarajiwa, halisi: halisi, maelezo: sababu.value.trim() });
    localStorage.setItem("kufungaZote", JSON.stringify(kufungaZote));
    onyeshaFomuF();
    onyeshaRipotiF();
  });
}

function onyeshaRipotiF() {
  var r = el("fRipoti");
  r.innerHTML = "";
  if (!aliyeingia.mwenye) { return; }
  var h = document.createElement("h3");
  h.textContent = "Ripoti za kufunga (Admin)";
  r.appendChild(h);
  kufungaZote.slice(-20).reverse().forEach(function (k) {
    var div = document.createElement("div");
    div.style.cssText = "border:1px solid #999;padding:6px;margin-bottom:6px";
    r.appendChild(div);
    mstari(div, k.siku + " " + k.saa + " | " + k.muuzaji + " | Chenji: " + k.chenji.toLocaleString() + " | Matumizi: " + k.matumizi.toLocaleString());
    var jumla = 0;
    Object.keys(k.tarajiwa).forEach(function (j) {
      var ipo = k.halisi[j] || 0, tofauti = ipo - k.tarajiwa[j];
      jumla += tofauti;
      if (k.tarajiwa[j] || ipo) {
        mstari(div, j + ": inatarajiwa " + k.tarajiwa[j].toLocaleString() + " | ipo " + ipo.toLocaleString() + " | tofauti " + tofauti.toLocaleString());
      }
    });
    var p = mstari(div, jumla === 0 ? "✅ Hesabu sawa" : jumla < 0 ? "🔴 UPUNGUFU TZS " + (-jumla).toLocaleString() : "🟠 ZIADA TZS " + jumla.toLocaleString());
    p.style.fontWeight = "bold";
    if (k.maelezo) { mstari(div, "Maelezo: " + k.maelezo); }
    kitufe(div, "Futa (afunge upya)", function () {
      if (!confirm("Futa ripoti ya " + k.muuzaji + " ya " + k.siku + "?")) { return; }
      kufungaZote.splice(kufungaZote.indexOf(k), 1);
      localStorage.setItem("kufungaZote", JSON.stringify(kufungaZote));
      onyeshaFomuF();
      onyeshaRipotiF();
    });
  });
  if (!kufungaZote.length) { mstari(r, "Bado hakuna."); }
}

kitufeF.onclick = function () {
  el("mkuu").style.display = "none";
  ukF.style.display = "block";
  onyeshaFomuF();
  onyeshaRipotiF();
};
el("fRudi").onclick = function () { onyesha("mkuu"); };
/* ===== RIPOTI ZA KUFUNGA: TAREHE, KISHA MUUZAJI ===== */
var ripTarehe = "", ripMuuzaji = "";
var ripotiAwali = onyeshaRipotiF;

onyeshaRipotiF = function () {
  var r = el("fRipoti");
  r.innerHTML = "";
  if (!aliyeingia.mwenye) { return; }

  var h = document.createElement("h3");
  h.textContent = "Ripoti za kufunga (Admin)";
  r.appendChild(h);
  mstari(r, "Chagua tarehe:");
  var tarehe = document.createElement("input");
  tarehe.type = "date";
  tarehe.value = ripTarehe;
  tarehe.onchange = function () { ripTarehe = tarehe.value; ripMuuzaji = ""; onyeshaRipotiF(); };
  r.appendChild(tarehe);
  if (!ripTarehe) { return; }

  var zaSiku = kufungaZote.filter(function (k) { return k.siku === ripTarehe; });
  if (!zaSiku.length) { mstari(r, "Hakuna aliyefunga siku hii."); return; }

  mstari(r, "Gusa muuzaji:");
  zaSiku.forEach(function (k) {
    var b = document.createElement("button");
    b.textContent = (ripMuuzaji === k.muuzaji ? "▼ " : "▶ ") + k.muuzaji;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:10px;margin:2px 0";
    b.onclick = function () { ripMuuzaji = ripMuuzaji === k.muuzaji ? "" : k.muuzaji; onyeshaRipotiF(); };
    r.appendChild(b);
    if (ripMuuzaji !== k.muuzaji) { return; }

    var zote = kufungaZote, muda = document.createElement("div");
    kufungaZote = [k];
    muda.id = "fRipoti";
    r.id = "";
    document.body.appendChild(muda);
    ripotiAwali();
    kufungaZote = zote;
    r.id = "fRipoti";
    muda.remove();
    r.appendChild(muda.children[1]);
  });
};

var funguaF = kitufeF.onclick;
kitufeF.onclick = function () {
  ripTarehe = "";
  ripMuuzaji = "";
  funguaF();
};
/* ===== HATUA 4: KUHESABU STOCK ===== */
var ukS = document.createElement("div");
ukS.style.display = "none";
ukS.innerHTML = '<h2>Kuhesabu Stock</h2><p>Hesabu dawa dukani na uandike idadi. Acha wazi usiyoihesabu. Usiuze wakati wa kuhesabu.</p>' +
  '<input type="search" id="sTafuta" placeholder="🔍 Tafuta dawa" style="width:100%"><div id="sOrodha"></div>' +
  '<button id="sLinganisha">📊 Linganisha</button><div id="sMatokeo"></div>' +
  '<h3>Hesabu zilizopita</h3><input type="date" id="sTarehe"><div id="sHistoria"></div><br><button id="sRudi">Rudi</button>';
document.body.appendChild(ukS);

var kitufeS = document.createElement("button");
kitufeS.textContent = "📋 Hesabu Stock";
el("mkuu").insertBefore(kitufeS, el("mkuu").querySelector('[onclick="toka()"]'));

var onyeshaH4 = onyesha;
onyesha = function (ukurasa) {
  ukS.style.display = "none";
  onyeshaH4(ukurasa);
  if (ukurasa === "mkuu") { kitufeS.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none"; }
};

var rasimu = {};
try { rasimu = JSON.parse(localStorage.getItem("rasimuYaHesabu")) || {}; } catch (e) {}
var mistariS = [];

function ufunguoWa(d) { return d.jina + "|" + d.mwisho + "|" + d.kununua; }

function jengaHesabu() {
  var mahali = el("sOrodha");
  mahali.innerHTML = "";
  el("sMatokeo").innerHTML = "";
  mistariS = dawaZote.slice()
    .sort(function (a, b) { return a.jina.localeCompare(b.jina) || a.mwisho.localeCompare(b.mwisho); })
    .map(function (d) {
      var p = mstari(mahali, d.jina + " (exp " + d.mwisho + "): ");
      var i = document.createElement("input");
      i.type = "number";
      i.min = "0";
      i.style.width = "80px";
      i.value = rasimu[ufunguoWa(d)] || "";
      i.oninput = function () {
        rasimu[ufunguoWa(d)] = i.value;
        localStorage.setItem("rasimuYaHesabu", JSON.stringify(rasimu));
        el("sMatokeo").innerHTML = "";
      };
      p.appendChild(i);
      return { d: d, p: p, i: i };
    });
  if (!mistariS.length) { mstari(mahali, "Hakuna dawa."); }
}

el("sTafuta").oninput = function () {
  var neno = el("sTafuta").value.trim().toLowerCase();
  mistariS.forEach(function (m) { m.p.style.display = m.d.jina.toLowerCase().indexOf(neno) === -1 ? "none" : ""; });
};

el("sLinganisha").onclick = function () {
  var mahali = el("sMatokeo");
  mahali.innerHTML = "";
  var zilizohesabiwa = mistariS.filter(function (m) { return m.i.value !== ""; });
  if (!zilizohesabiwa.length) { alert("Hujaandika idadi yoyote."); return; }
  if (zilizohesabiwa.some(function (m) { var q = Number(m.i.value); return !Number.isInteger(q) || q < 0; })) { alert("Kuna idadi isiyo sahihi."); return; }
  var upungufu = 0, ziada = 0, tofauti = [];
  zilizohesabiwa.forEach(function (m) {
    var mfumo = Number(m.d.idadi), ipo = Number(m.i.value), t = ipo - mfumo;
    if (!t) { return; }
    var thamani = t * Number(m.d.kununua);
    if (t < 0) { upungufu -= thamani; } else { ziada += thamani; }
    tofauti.push({ d: m.d, mfumo: mfumo, ipo: ipo, thamani: thamani });
    mstari(mahali, (t < 0 ? "🔴 " : "🟠 ") + m.d.jina + " (exp " + m.d.mwisho + "): mfumo " + mfumo + ", zipo " + ipo +
      ", tofauti " + t + " = TZS " + thamani.toLocaleString());
  });
  mstari(mahali, "Zilizohesabiwa: " + zilizohesabiwa.length + " kati ya " + mistariS.length + " | Upungufu: TZS " +
    upungufu.toLocaleString() + " | Ziada: TZS " + ziada.toLocaleString()).style.fontWeight = "bold";
  var sababu = document.createElement("input");
  sababu.placeholder = "Maelezo / sababu (lazima kama kuna tofauti)";
  sababu.style.width = "100%";
  mahali.appendChild(sababu);
  kitufe(mahali, "✔ Thibitisha na urekebishe stock", function () {
    if (tofauti.length && !sababu.value.trim()) { alert("Andika sababu."); return; }
    if (!confirm("Rekebisha stock kwa idadi ulizohesabu?")) { return; }
    tofauti.forEach(function (x) {
      x.d.idadi = x.ipo;
      if (x.thamani < 0) {
        hasaraZote.push({ siku: siku(), jina: x.d.jina + " (upungufu wa stock)", idadi: x.mfumo - x.ipo, thamani: -x.thamani });
      }
    });
    tunza();
    localStorage.setItem("hasaraZote", JSON.stringify(hasaraZote));
    kumbukumbu.push({ siku: siku(), saa: new Date().toTimeString().slice(0, 5), nani: aliyeingia.jina,
      maelezo: "Hesabu ya stock: tofauti " + tofauti.length + ", upungufu TZS " + upungufu.toLocaleString(),
      hesabu: { zilizohesabiwa: zilizohesabiwa.length, upungufu: upungufu, ziada: ziada, sababu: sababu.value.trim(),
        vitu: tofauti.map(function (x) { return x.d.jina + ": mfumo " + x.mfumo + ", zipo " + x.ipo; }) } });
    localStorage.setItem("kumbukumbuStock", JSON.stringify(kumbukumbu));
    rasimu = {};
    localStorage.removeItem("rasimuYaHesabu");
    onyeshaDawa();
    onyeshaHasara();
    jengaHesabu();
    mstari(el("sMatokeo"), "✔ Stock imerekebishwa na ripoti imehifadhiwa.");
  });
};

el("sTarehe").onchange = function () {
  var mahali = el("sHistoria"), tarehe = el("sTarehe").value;
  mahali.innerHTML = "";
  if (!tarehe) { return; }
  var zaSiku = kumbukumbu.filter(function (k) { return k.hesabu && k.siku === tarehe; });
  if (!zaSiku.length) { mstari(mahali, "Hakuna hesabu siku hii."); return; }
  zaSiku.forEach(function (k) {
    var b = document.createElement("button");
    b.textContent = "▶ " + k.saa + " | " + k.nani;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:10px";
    var maelezo = document.createElement("div");
    maelezo.style.display = "none";
    mstari(maelezo, "Zilizohesabiwa " + k.hesabu.zilizohesabiwa + " | Upungufu TZS " + k.hesabu.upungufu.toLocaleString() +
      " | Ziada TZS " + k.hesabu.ziada.toLocaleString());
    k.hesabu.vitu.forEach(function (v) { mstari(maelezo, v); });
    if (k.hesabu.sababu) { mstari(maelezo, "Sababu: " + k.hesabu.sababu); }
    b.onclick = function () { maelezo.style.display = maelezo.style.display === "none" ? "" : "none"; };
    mahali.appendChild(b);
    mahali.appendChild(maelezo);
  });
};

kitufeS.onclick = function () {
  if (!aliyeingia.mwenye) { return; }
  el("mkuu").style.display = "none";
  ukS.style.display = "block";
  el("sTafuta").value = el("sTarehe").value = "";
  el("sHistoria").innerHTML = "";
  jengaHesabu();
};
el("sRudi").onclick = function () { onyesha("mkuu"); };
/* ===== RIPOTI YA HESABU: PICHA, PDF, UJUMBE ===== */
function mistariIliyokatwa(mistari) {
  var x = document.createElement("canvas").getContext("2d"), safu = [];
  x.font = "30px sans-serif";
  mistari.forEach(function (s) {
    var m = "";
    s.split(" ").forEach(function (neno) {
      var jaribu = m ? m + " " + neno : neno;
      if (m && x.measureText(jaribu).width > 1080) { safu.push(m); m = neno; } else { m = jaribu; }
    });
    safu.push(m);
  });
  return safu;
}

function chorwa(safu) {
  var c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = 1240;
  c.height = Math.max(1754, safu.length * 46 + 160);
  x.fillStyle = "white";
  x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#111";
  x.font = "30px sans-serif";
  safu.forEach(function (s, i) { x.fillText(s, 80, 110 + i * 46, 1080); });
  return c;
}

/* PDF ya kurasa nyingi: kila ukurasa wa A4 unabeba mistari 34 */
function pdfYaRipoti(mistari) {
  var kurasa = [], n;
  for (n = 0; n < mistari.length; n += 34) { kurasa.push(mistari.slice(n, n + 34)); }
  var vitu = ["<</Type/Catalog/Pages 2 0 R>>", ""], watoto = [];
  kurasa.forEach(function (ukurasa) {
    var c = chorwa(ukurasa);
    var jpg = atob(c.toDataURL("image/jpeg", 0.92).split(",")[1]);
    var p = vitu.length + 1, amri = "q 595 0 0 842 0 0 cm /P Do Q";
    watoto.push(p + " 0 R");
    vitu.push("<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</P " + (p + 1) + " 0 R>>>>/Contents " + (p + 2) + " 0 R>>",
      "<</Type/XObject/Subtype/Image/Width " + c.width + "/Height " + c.height +
        "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + jpg.length + ">>\nstream\n" + jpg + "\nendstream",
      "<</Length " + amri.length + ">>\nstream\n" + amri + "\nendstream");
  });
  vitu[1] = "<</Type/Pages/Kids[" + watoto.join(" ") + "]/Count " + watoto.length + ">>";
  var pdf = "%PDF-1.4\n", nafasi = [];
  vitu.forEach(function (v, i) { nafasi.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + v + "\nendobj\n"; });
  var xr = pdf.length;
  pdf += "xref\n0 " + (vitu.length + 1) + "\n0000000000 65535 f \n";
  nafasi.forEach(function (a) { pdf += ("000000000" + a).slice(-10) + " 00000 n \n"; });
  pdf += "trailer\n<</Size " + (vitu.length + 1) + "/Root 1 0 R>>\nstartxref\n" + xr + "\n%%EOF";
  return new Blob([Uint8Array.from(pdf, function (h) { return h.charCodeAt(0); })], { type: "application/pdf" });
}

function ripotiHesabu(mwili) {
  var mistari = [akaunti.duka.toUpperCase(), "RIPOTI YA KUHESABU STOCK", "Simu: " + akaunti.simu, "----------------"]
    .concat(mwili);
  var safu = mistariIliyokatwa(mistari), andiko = mistari.join("\n"), picha = chorwa(safu).toDataURL("image/png"), pdf = pdfYaRipoti(safu);
  var jina = "hesabu-" + siku();

  var d = document.createElement("div");
  d.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;background:white;overflow:auto;padding:10px;z-index:10";
  function tumaFaili(data, jinaFaili, aina) {
    var faili = new File([data], jinaFaili, { type: aina });
    if (navigator.canShare && navigator.canShare({ files: [faili] })) {
      navigator.share({ files: [faili] }).catch(function () {});
    } else { alert("Simu imeshindwa kutuma moja kwa moja. Pakua kisha uambatanishe."); }
  }
  kitufe(d, "🖼️ Pakua picha", function () { hifadhiFaili(picha, jina + ".png"); });
  kitufe(d, "📄 Pakua PDF", function () { hifadhiFaili(URL.createObjectURL(pdf), jina + ".pdf"); });
  kitufe(d, "📤 Tuma picha", function () {
    var b = atob(picha.split(",")[1]);
    tumaFaili(Uint8Array.from(b, function (h) { return h.charCodeAt(0); }), jina + ".png", "image/png");
  });
  kitufe(d, "📤 Tuma PDF", function () { tumaFaili(pdf, jina + ".pdf", "application/pdf"); });
  kitufe(d, "💬 Ujumbe WhatsApp", function () { window.open("https://wa.me/?text=" + encodeURIComponent(andiko)); });
  kitufe(d, "✉️ Ujumbe SMS", function () { window.location.href = "sms:?body=" + encodeURIComponent(andiko); });
  kitufe(d, "Funga", function () { d.remove(); });
  var img = document.createElement("img");
  img.src = picha;
  img.style.cssText = "width:100%;border:1px solid #999";
  d.appendChild(img);
  document.body.appendChild(d);
}

function mistariYa(sanduku) {
  return Array.from(sanduku.querySelectorAll("p")).map(function (p) { return p.textContent; });
}

function mistariYaRekodi(k) {
  return ["Tarehe: " + k.siku + " " + k.saa, "Aliyehesabu: " + k.nani,
    "Zilizohesabiwa: " + k.hesabu.zilizohesabiwa,
    "Upungufu: TZS " + k.hesabu.upungufu.toLocaleString(), "Ziada: TZS " + k.hesabu.ziada.toLocaleString()]
    .concat(k.hesabu.vitu, k.hesabu.sababu ? ["Sababu: " + k.hesabu.sababu] : [], ["Imethibitishwa."]);
}

/* Baada ya kulinganisha, na baada ya kuthibitisha */
var linganishaAwali = el("sLinganisha").onclick;
el("sLinganisha").onclick = function () {
  linganishaAwali();
  var sanduku = el("sMatokeo"), mistari = mistariYa(sanduku);
  if (!mistari.length) { return; }
  var thibitisha = Array.from(sanduku.querySelectorAll("button")).find(function (b) { return b.textContent.indexOf("Thibitisha") !== -1; });
  kitufe(sanduku, "📑 Pata ripoti", function () {
    ripotiHesabu(["Tarehe: " + siku(), "Aliyehesabu: " + aliyeingia.jina].concat(mistari, ["HAIJATHIBITISHWA bado."]));
  });
  var kazi = thibitisha.onclick;
  thibitisha.onclick = function () {
    var n = kumbukumbu.length;
    kazi();
    if (kumbukumbu.length === n) { return; }
    var k = kumbukumbu[kumbukumbu.length - 1];
    kitufe(el("sMatokeo"), "📑 Pata ripoti", function () { ripotiHesabu(mistariYaRekodi(k)); });
  };
};

/* Kwenye hesabu zilizopita */
var historiaAwali = el("sTarehe").onchange;
el("sTarehe").onchange = function () {
  historiaAwali();
  var zaSiku = kumbukumbu.filter(function (k) { return k.hesabu && k.siku === el("sTarehe").value; });
  Array.from(el("sHistoria").querySelectorAll("div")).forEach(function (div, n) {
    kitufe(div, "📑 Pata ripoti", function () { ripotiHesabu(mistariYaRekodi(zaSiku[n])); });
  });
};
/* ===== UREMBO WA RIPOTI YA HESABU (LOGO NA JEDWALI) ===== */
function mistariIliyokatwa(mistari) { return mistari; }

function somaRipoti(mistari) {
  var yote = mistari.join("\n");
  function pata(re) { var m = yote.match(re); return m ? m[1].trim() : ""; }
  var vitu = [];
  mistari.forEach(function (s) {
    var m = s.match(/^(?:🔴 |🟠 )?(.*?): mfumo (\d+), zipo (\d+)/u);
    if (m) { vitu.push({ jina: m[1], mfumo: Number(m[2]), zipo: Number(m[3]) }); }
  });
  return {
    tarehe: pata(/Tarehe: (.*)/), nani: pata(/Aliyehesabu: (.*)/),
    idadi: pata(/Zilizohesabiwa: ([^|\n]+)/), upungufu: pata(/Upungufu: (TZS [\d.,]+)/), ziada: pata(/Ziada: (TZS [\d.,]+)/),
    sababu: pata(/Sababu: (.*)/), imethibitishwa: yote.indexOf("HAIJATHIBITISHWA") === -1, vitu: vitu
  };
}

function ukurasaWaRipoti(r, vitu, kwanza, mwisho, urefu, namba, jumlaKurasa) {
  var c = document.createElement("canvas"), x = c.getContext("2d"), kijani = "#0b6b3a";
  c.width = 1240;
  c.height = urefu;
  function sanduku(kushoto, juu, upana, kimo, rangi) { x.fillStyle = rangi; x.fillRect(kushoto, juu, upana, kimo); }
  function andika(t, kushoto, juu, ukubwa, nene, rangi, upande, upana) {
    x.font = (nene ? "bold " : "") + ukubwa + "px sans-serif";
    x.fillStyle = rangi || "#111";
    x.textAlign = upande || "left";
    x.fillText(t, kushoto, juu, upana || 1080);
  }

  sanduku(0, 0, 1240, urefu, "white");
  x.strokeStyle = kijani; x.lineWidth = 6; x.strokeRect(25, 25, 1190, urefu - 50);
  sanduku(25, 25, 1190, 215, "#e8f5ee");
  chora_logo(x, 75, 52, 160);
  andika(akaunti.duka.toUpperCase(), 270, 105, 48, true, kijani, "left", 890);
  andika("Duka la Dawa Muhimu", 270, 150, 30, false, "#111", "left", 890);
  andika((akaunti.anwani ? akaunti.anwani + " | " : "") + "Simu: " + akaunti.simu, 270, 195, 28, false, "#333", "left", 890);
  sanduku(25, 240, 1190, 80, kijani);
  andika("RIPOTI YA KUHESABU STOCK", 620, 293, 40, true, "white", "center");
  andika("Tarehe: " + r.tarehe, 80, 375, 30, true, "#111", "left", 540);
  andika("Aliyehesabu: " + r.nani, 1160, 375, 30, true, "#111", "right", 500);

  var y = 410;
  if (kwanza) {
    [["ZILIZOHESABIWA", r.idadi, "#e3f2fd", "#0d47a1"], ["UPUNGUFU", r.upungufu, "#fdecea", "#b71c1c"],
      ["ZIADA", r.ziada, "#fff3e0", "#b45309"]].forEach(function (k, n) {
      var kushoto = 80 + n * 367;
      sanduku(kushoto, y, 346, 140, k[2]);
      sanduku(kushoto, y, 346, 10, k[3]);
      andika(k[0], kushoto + 173, y + 55, 26, true, k[3], "center", 320);
      andika(k[1], kushoto + 173, y + 110, 36, true, "#111", "center", 320);
    });
    y += 180;
  }

  sanduku(80, y, 1080, 60, kijani);
  andika("DAWA", 100, y + 40, 26, true, "white");
  andika("MFUMO", 830, y + 40, 26, true, "white", "right");
  andika("ZILIZOPO", 990, y + 40, 26, true, "white", "right");
  andika("TOFAUTI", 1140, y + 40, 26, true, "white", "right");
  y += 60;
  vitu.forEach(function (v, n) {
    var t = v.zipo - v.mfumo;
    sanduku(80, y, 1080, 56, n % 2 ? "#f4f6f5" : "white");
    sanduku(80, y + 55, 1080, 1, "#ccc");
    andika(v.jina, 100, y + 38, 27, false, "#111", "left", 600);
    andika(String(v.mfumo), 830, y + 38, 28, false, "#111", "right");
    andika(String(v.zipo), 990, y + 38, 28, false, "#111", "right");
    andika((t > 0 ? "+" : "") + t, 1140, y + 38, 28, true, t < 0 ? "#b71c1c" : "#b45309", "right");
    y += 56;
  });
  if (!r.vitu.length) { andika("Hakuna tofauti. Stock iko sawa.", 620, y + 55, 30, true, kijani, "center"); }

  if (mwisho) {
    var j = urefu - 340, maneno = ("Sababu: " + (r.sababu || "................................................")).split(" "), m = "";
    x.font = "28px sans-serif";
    maneno.forEach(function (neno) {
      var jaribu = m ? m + " " + neno : neno;
      if (m && x.measureText(jaribu).width > 1060) { andika(m, 80, j, 28); m = neno; j += 38; } else { m = jaribu; }
      x.font = "28px sans-serif";
    });
    andika(m, 80, j, 28);
    var rangi = r.imethibitishwa ? kijani : "#b71c1c";
    x.strokeStyle = rangi; x.lineWidth = 4; x.strokeRect(370, urefu - 250, 500, 70);
    andika(r.imethibitishwa ? "✔ IMETHIBITISHWA" : "HAIJATHIBITISHWA", 620, urefu - 203, 34, true, rangi, "center", 470);
    andika("Sahihi ya aliyehesabu: ....................", 80, urefu - 120, 26, false, "#111", "left", 520);
    andika("Sahihi ya mmiliki: ....................", 1160, urefu - 120, 26, false, "#111", "right", 500);
  }
  andika("Ukurasa " + namba + " kati ya " + jumlaKurasa, 620, urefu - 55, 22, false, "#666", "center");
  return c;
}

/* Picha: ripoti nzima kwenye picha moja */
function chorwa(mistari) {
  var r = somaRipoti(mistari);
  return ukurasaWaRipoti(r, r.vitu, true, true, Math.max(1754, 650 + r.vitu.length * 56 + 440), 1, 1);
}

/* PDF: kurasa za A4 (dawa 12 ukurasa wa kwanza, 16 kurasa zinazofuata) */
function pdfYaRipoti(mistari) {
  var r = somaRipoti(mistari), kurasa = [r.vitu.slice(0, 12)], n;
  for (n = 12; n < r.vitu.length; n += 16) { kurasa.push(r.vitu.slice(n, n + 16)); }
  var vitu = ["<</Type/Catalog/Pages 2 0 R>>", ""], watoto = [];
  kurasa.forEach(function (orodha, k) {
    var c = ukurasaWaRipoti(r, orodha, k === 0, k === kurasa.length - 1, 1754, k + 1, kurasa.length);
    var jpg = atob(c.toDataURL("image/jpeg", 0.92).split(",")[1]);
    var p = vitu.length + 1, amri = "q 595 0 0 842 0 0 cm /P Do Q";
    watoto.push(p + " 0 R");
    vitu.push("<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</P " + (p + 1) + " 0 R>>>>/Contents " + (p + 2) + " 0 R>>",
      "<</Type/XObject/Subtype/Image/Width " + c.width + "/Height " + c.height +
        "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + jpg.length + ">>\nstream\n" + jpg + "\nendstream",
      "<</Length " + amri.length + ">>\nstream\n" + amri + "\nendstream");
  });
  vitu[1] = "<</Type/Pages/Kids[" + watoto.join(" ") + "]/Count " + watoto.length + ">>";
  var pdf = "%PDF-1.4\n", nafasi = [];
  vitu.forEach(function (v, i) { nafasi.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + v + "\nendobj\n"; });
  var xr = pdf.length;
  pdf += "xref\n0 " + (vitu.length + 1) + "\n0000000000 65535 f \n";
  nafasi.forEach(function (a) { pdf += ("000000000" + a).slice(-10) + " 00000 n \n"; });
  pdf += "trailer\n<</Size " + (vitu.length + 1) + "/Root 1 0 R>>\nstartxref\n" + xr + "\n%%EOF";
  return new Blob([Uint8Array.from(pdf, function (h) { return h.charCodeAt(0); })], { type: "application/pdf" });
}
/* ===== JINA LA DUKA LINAONEKANA BAADA YA KUINGIA TU ===== */
wekaJinaLaDuka = function () {
  document.querySelector("h1").textContent = aliyeingia && akaunti ? akaunti.duka.toUpperCase() : "MFUMO WA DUKA LA DAWA";
};
var onyeshaJina = onyesha;
onyesha = function (ukurasa) {
  onyeshaJina(ukurasa);
  wekaJinaLaDuka();
};
wekaJinaLaDuka();
/* ===== HATUA 5: BACKUP KAMILI (FAILI) ===== */
function kusanyaBackup() {
  var vitu = {};
  Object.keys(localStorage).forEach(function (k) {
    if (k !== "rasimuYaHesabu" && k !== "backupMwisho") { vitu[k] = localStorage.getItem(k); }
  });
  return JSON.stringify({ mfumo: "DLDM-KAMILI", siku: siku(), duka: akaunti.duka, vitu: vitu });
}

function rejeshaBackup(andiko) {
  var data;
  try { data = JSON.parse(andiko); } catch (e) { data = null; }
  if (!data || data.mfumo !== "DLDM-KAMILI" || !data.vitu || !data.vitu.akaunti ||
      !Object.keys(data.vitu).every(function (k) { return typeof data.vitu[k] === "string"; })) {
    alert("Faili hili si backup kamili ya mfumo."); return;
  }
  if (!confirm("Rejesha backup ya " + data.duka + " ya tarehe " + data.siku + "? Taarifa zote zilizopo kwenye simu hii zitabadilishwa.")) { return; }
  var zamani = {};
  Object.keys(localStorage).forEach(function (k) { zamani[k] = localStorage.getItem(k); });
  try {
    localStorage.clear();
    Object.keys(data.vitu).forEach(function (k) { localStorage.setItem(k, data.vitu[k]); });
  } catch (e) {
    localStorage.clear();
    Object.keys(zamani).forEach(function (k) { localStorage.setItem(k, zamani[k]); });
    alert("Imeshindikana (nafasi haitoshi). Taarifa za zamani zimebaki."); return;
  }
  alert("Imerejeshwa. Ingia kwa jina na neno la siri la backup hiyo.");
  location.reload();
}

function chaguaFailiLaBackup(mahali, maandishi) {
  var lebo = document.createElement("p");
  lebo.textContent = maandishi;
  var faili = document.createElement("input");
  faili.type = "file";
  faili.accept = ".txt,text/plain";
  faili.onchange = function () {
    if (!faili.files[0]) { return; }
    var msomaji = new FileReader();
    msomaji.onload = function () { rejeshaBackup(msomaji.result); faili.value = ""; };
    msomaji.readAsText(faili.files[0]);
  };
  mahali.appendChild(lebo);
  mahali.appendChild(faili);
}

/* Ficha backup ya zamani ya kunakili maandishi */
["tengeneza", "rejesha", "sandukuNakala", "ujumbeNakala"].forEach(function (id) { el(id).style.display = "none"; });

var sehemuB = document.createElement("div");
var haliB = document.createElement("p");
function onyeshaHaliB() {
  var mwisho = localStorage.getItem("backupMwisho");
  haliB.textContent = mwisho ? "Backup ya mwisho: " + mwisho : "⚠️ Bado hujatengeneza backup kamili.";
}
sehemuB.appendChild(haliB);

function failiLaBackup() { return new File([kusanyaBackup()], "backup-dldm-" + siku() + ".txt", { type: "text/plain" }); }
function andikaTarehe() { localStorage.setItem("backupMwisho", siku()); onyeshaHaliB(); }

kitufe(sehemuB, "💾 Pakua backup", function () {
  var faili = failiLaBackup();
  hifadhiFaili(URL.createObjectURL(faili), faili.name);
  andikaTarehe();
});
kitufe(sehemuB, "📤 Tuma backup", function () {
  var faili = failiLaBackup();
  if (navigator.canShare && navigator.canShare({ files: [faili] })) {
    navigator.share({ files: [faili] }).then(andikaTarehe).catch(function () {});
  } else { alert("Simu imeshindwa kutuma. Bonyeza Pakua backup."); }
});
chaguaFailiLaBackup(sehemuB, "Kurejesha: chagua faili la backup");
sehemuNakala.insertBefore(sehemuB, el("futaZote"));
onyeshaHaliB();

/* Simu mpya: rejesha kabla ya kufungua akaunti */
chaguaFailiLaBackup(ukA, "Una backup? Ichague hapa badala ya kufungua akaunti mpya:");
/* ===== MPANGIO MPYA: RANGI, VIALAMA NA MENYU ☰ ===== */
var mtindoM = document.createElement("style");
mtindoM.textContent = [
  "body{font-family:sans-serif;background:#f2f7f4;color:#222}",
  "h1{background:#0b6b3a;color:white;margin:-8px -8px 12px;padding:18px 62px 18px 16px;font-size:20px;min-height:24px}",
  "h2{color:#0b6b3a}",
  "input,select,textarea{font-size:16px;padding:10px;border:1px solid #b7cfc0;border-radius:10px;background:white;max-width:100%;box-sizing:border-box}",
  "button{font-size:15px;padding:10px 14px;margin:3px;border:0;border-radius:10px;background:#0b6b3a;color:white}",
  "button[data-aina=rudi]{background:#667085}",
  "button[data-aina=futa]{background:#c62828}",
  "button[data-ik]::before{content:attr(data-ik) ' '}",
  "button[data-aina=ikoni]{display:inline-block;width:96px;min-height:80px;padding:8px 4px;font-size:11px;vertical-align:top;background:white;color:#222;border:1px solid #b7cfc0}",
  "button[data-aina=ikoni]::before{display:block;font-size:30px}",
  "#mkuu>br,#menyuM br,#jopoB br{display:none}",
  ".vigae{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin:10px 0}",
  ".vigae button{margin:0;min-height:92px;padding:10px 4px;font-size:13px;font-weight:bold}",
  ".vigae button::before{display:block;font-size:32px;margin-bottom:4px}",
  "#kitufeMenyu{position:absolute;top:8px;right:8px;font-size:26px;background:transparent;padding:6px 12px}",
  "#pazia{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.45);display:none;z-index:5}",
  "#menyuM{position:fixed;top:0;bottom:0;right:0;width:70%;background:white;padding:16px 10px;display:none;z-index:6;overflow:auto}",
  "#menyuM button{display:block;width:100%;margin:0 0 10px;text-align:left;font-size:17px;padding:14px;background:#e8f5ee;color:#0b6b3a}",
  "#mkuu[data-menyu=wazi] #pazia,#mkuu[data-menyu=wazi] #menyuM{display:block}",
  ".jopoM{display:none}",
  "#mkuu[data-jopo=wauzaji] #jopoW,#mkuu[data-jopo=backup] #jopoB{display:block}",
  "#mkuu[data-jopo=wauzaji]>:not(#jopoW):not(h2),#mkuu[data-jopo=backup]>:not(#jopoB):not(h2){display:none!important}"
].join("\n");
document.head.appendChild(mtindoM);

var VIALAMA = { "Mauzo": "🛒", "Dawa": "💊", "Matumizi": "💸", "Madeni": "📒", "Risiti": "🧾", "Chati": "📊", "Toka": "🚪",
  "Rudi": "⬅️", "Funga": "✖️", "Ghairi": "✖️", "Futa": "🗑️", "Ondoa": "❌", "Lipa": "💵", "Kumbusha": "🔔", "Nakili risiti": "📋" };

function pambaKitufe(b) {
  if (b.dataset.tayari) { return; }
  b.dataset.tayari = "1";
  var t = b.textContent.trim();
  var m = t.match(/^(⬇️|🖼️|📄|📤|💬|✉️|📲|🖨️|💾|🔧|🔒|📋|👤)\s*(.+)$/u);
  if (m) {
    b.dataset.ik = m[1];
    b.textContent = m[2];
    if ("🔧🔒📋👤".indexOf(m[1]) === -1) { b.dataset.aina = "ikoni"; }
  } else if (VIALAMA[t]) {
    b.dataset.ik = VIALAMA[t];
  }
  if (t === "Rudi" || t === "Funga" || t === "Ghairi") { b.dataset.aina = "rudi"; }
  if (t.indexOf("Futa") === 0 || t.indexOf("Ondoa") === 0) { b.dataset.aina = "futa"; }
}
function pambaVyote() { Array.from(document.querySelectorAll("button")).forEach(pambaKitufe); }

var mkuuM = el("mkuu");
var vigae = document.createElement("div");
vigae.className = "vigae";
var rangiM = ["#0b6b3a", "#1565c0", "#b45309", "#6a1b9a", "#00838f", "#ad1457", "#455a64", "#2e7d32", "#5d4037"];
var vitufeVikuu = Array.from(mkuuM.children).filter(function (c) {
  return c.tagName === "BUTTON" && c.textContent !== "Toka" && c.textContent.indexOf("Wasifu") === -1;
});
var kitufeToka = mkuuM.querySelector('[onclick="toka()"]');
var kitufeWasifu = Array.from(mkuuM.children).find(function (c) { return c.tagName === "BUTTON" && c.textContent.indexOf("Wasifu") !== -1; });
mkuuM.insertBefore(vigae, vitufeVikuu[0]);
vitufeVikuu.forEach(function (b, n) { b.style.background = rangiM[n % rangiM.length]; vigae.appendChild(b); });

function funikaM(sehemu, id) {
  var j = document.createElement("div");
  j.id = id;
  j.className = "jopoM";
  kitufe(j, "Rudi", function () { delete mkuuM.dataset.jopo; });
  j.appendChild(sehemu);
  mkuuM.appendChild(j);
}
funikaM(sehemuW, "jopoW");
funikaM(sehemuNakala, "jopoB");

var kitufeMenyu = document.createElement("button");
kitufeMenyu.id = "kitufeMenyu";
kitufeMenyu.textContent = "☰";
var pazia = document.createElement("div");
pazia.id = "pazia";
var menyuM = document.createElement("div");
menyuM.id = "menyuM";
mkuuM.appendChild(kitufeMenyu);
mkuuM.appendChild(pazia);
mkuuM.appendChild(menyuM);
function fungaMenyu() { delete mkuuM.dataset.menyu; }
kitufeMenyu.onclick = function () { mkuuM.dataset.menyu = "wazi"; };
pazia.onclick = fungaMenyu;

if (kitufeWasifu) { menyuM.appendChild(kitufeWasifu); kitufeWasifu.addEventListener("click", fungaMenyu); }
function kipengele(maandishi, jopo) {
  kitufe(menyuM, maandishi, function () { fungaMenyu(); mkuuM.dataset.jopo = jopo; });
  return menyuM.lastElementChild;
}
var mWauzaji = kipengele("👥 Wauzaji", "wauzaji");
var mBackup = kipengele("💾 Backup", "backup");
mWauzaji.dataset.tayari = mBackup.dataset.tayari = "1";
menyuM.appendChild(kitufeToka);
kitufeToka.addEventListener("click", fungaMenyu);

var onyeshaM = onyesha;
onyesha = function (ukurasa) {
  fungaMenyu();
  delete mkuuM.dataset.jopo;
  onyeshaM(ukurasa);
  var mwenye = aliyeingia && aliyeingia.mwenye;
  mWauzaji.style.display = mBackup.style.display = mwenye ? "" : "none";
};

pambaVyote();
new MutationObserver(pambaVyote).observe(document.body, { childList: true, subtree: true });
/* ===== USALAMA: OFFLINE, KIKAPU, KUJITOA, NENO LA SIRI ===== */

/* 1. Offline: hifadhi mafaili yote mara ya kwanza */
if (window.caches) {
  caches.open("dldm-v1").then(function (c) {
    ["./", "index.html", "dawa.js", "onyo.js", "mauzo.js", "ondoa.js", "matumizi.js", "tahadhari.js", "nakala.js", "akaunti.js",
      "madeni.js", "wauzaji.js", "risiti.js", "chati.js", "tuma.js", "maboresho.js", "kikapu.js", "vipya.js"].forEach(function (f) {
      c.add(f).catch(function () {});
    });
  });
}

/* 2. Ukitoka, kikapu na madirisha yaliyo wazi vinafutwa */
var onyeshaU = onyesha;
onyesha = function (ukurasa) {
  onyeshaU(ukurasa);
  if (ukurasa !== "kuingia") { return; }
  kikapu = [];
  onyeshaKikapu();
  ["idadiUza", "dozi", "maelekezo", "mteja", "mtejaSimu", "rJina", "rSimu", "siri"].forEach(function (id) { if (el(id)) { el(id).value = ""; } });
  el("malipo").value = "Taslimu";
  el("ujumbeMauzo").textContent = "";
  Array.from(document.body.children).forEach(function (d) { if (d.tagName === "DIV" && d.style.position === "fixed") { d.remove(); } });
};

/* 3. Kujitoa baada ya dakika 5 bila kugusa */
var MUDA_WA_KUKAA = 5 * 60 * 1000, mgusoWaMwisho = Date.now();
function kaguaMuda() {
  if (aliyeingia && Date.now() - mgusoWaMwisho > MUDA_WA_KUKAA) {
    toka();
    el("ujumbe").textContent = "Umetolewa kwa usalama (dakika 5 bila kutumia). Ingia tena.";
  }
}
["pointerdown", "keydown", "input", "scroll"].forEach(function (tukio) {
  document.addEventListener(tukio, function () { kaguaMuda(); mgusoWaMwisho = Date.now(); }, true);
});
document.addEventListener("visibilitychange", kaguaMuda);
setInterval(kaguaMuda, 15000);

/* 4. Kufunga baada ya kukosea mara nyingi */
function hali(jina) {
  try { return JSON.parse(localStorage.getItem(jina)) || { mara: 0, hadi: 0 }; } catch (e) { return { mara: 0, hadi: 0 }; }
}
function dakikaZaKusubiri(jina) { return Math.ceil((hali(jina).hadi - Date.now()) / 60000); }
function umekosea(jina, kikomo, dakika) {
  var h = hali(jina);
  h.mara++;
  if (h.mara >= kikomo) { h.mara = 0; h.hadi = Date.now() + dakika * 60000; }
  localStorage.setItem(jina, JSON.stringify(h));
}

var ingiaU = ingia;
ingia = function () {
  var d = dakikaZaKusubiri("majaribioKuingia");
  if (d > 0) { el("ujumbe").textContent = "Umekosea mara nyingi. Subiri dakika " + d + "."; return; }
  ingiaU();
  if (!aliyeingia) { umekosea("majaribioKuingia", 5, 5); return; }
  localStorage.removeItem("majaribioKuingia");
  mgusoWaMwisho = Date.now();
  if (aliyeingia.mwenye && akaunti.ilibadilishwa) {
    alert("TAHADHARI: Neno la siri lilibadilishwa kwa 'Umesahau' tarehe " + akaunti.ilibadilishwa + ". Kama si wewe, libadilishe sasa na utengeneze namba mpya ya dharura.");
    delete akaunti.ilibadilishwa;
    tunzaAkaunti();
  }
  if (aliyeingia.mwenye && !akaunti.dharura) { onyeshaDharura(); }
};

/* 5. Namba ya dharura: inahitajika kubadili neno la siri lililosahaulika */
function safishaNamba(s) { return s.toUpperCase().replace(/[^A-Z0-9]/g, ""); }

function onyeshaDharura() {
  var namba = kodiMpya() + kodiMpya().slice(0, 2);
  var d = document.createElement("div");
  d.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;background:white;overflow:auto;padding:20px;z-index:20";
  mstari(d, "🔑 NAMBA YAKO YA DHARURA").style.fontWeight = "bold";
  var p = mstari(d, namba.match(/.{4}/g).join("-"));
  p.style.cssText = "font-size:28px;font-family:monospace;border:2px dashed #c62828;padding:12px;text-align:center";
  mstari(d, "Iandike kwenye karatasi SASA na uiweke nyumbani. Usimpe muuzaji. Haitaonyeshwa tena.");
  mstari(d, "Ukisahau neno la siri na huna namba hii, hutaweza kuingia tena.").style.color = "#c62828";
  kitufe(d, "✔ Nimeiandika", function () {
    if (!confirm("Una uhakika umeiandika? Haitaonyeshwa tena.")) { return; }
    akaunti.dharura = fupisha(namba);
    tunzaAkaunti();
    d.remove();
  });
  kitufe(d, "Baadaye", function () { d.remove(); });
  document.body.appendChild(d);
}

var sDharura = document.createElement("input");
sDharura.type = "text";
sDharura.placeholder = "Namba ya dharura (herufi 12)";
sDharura.setAttribute("autocapitalize", "characters");
var sDharuraBox = document.createElement("div");
sDharuraBox.appendChild(sDharura);
sDharuraBox.appendChild(document.createElement("br"));
fomuSahau.insertBefore(sDharuraBox, el("sSiri"));

var sahauU = sahau.onclick;
sahau.onclick = function () {
  sDharuraBox.style.display = akaunti.dharura ? "" : "none";
  sahauU();
};

el("sHifadhi").onclick = function () {
  var d = dakikaZaKusubiri("majaribioSahau");
  if (d > 0) { alert("Umekosea mara nyingi. Subiri dakika " + d + "."); return; }
  var nenoSawa = fupisha(el("sNeno").value.trim().toLowerCase()) === akaunti.kurejesha;
  var nambaSawa = !akaunti.dharura || fupisha(safishaNamba(sDharura.value)) === akaunti.dharura;
  if (!nenoSawa || !nambaSawa) { umekosea("majaribioSahau", 3, 60); alert("Taarifa si sahihi."); return; }
  akaunti.siri = fupisha(el("sSiri").value);
  akaunti.ilibadilishwa = siku() + " " + new Date().toTimeString().slice(0, 5);
  tunzaAkaunti();
  localStorage.removeItem("majaribioSahau");
  localStorage.removeItem("majaribioKuingia");
  el("sNeno").value = el("sSiri").value = el("sRudia").value = sDharura.value = "";
  fomuSahau.style.display = "none";
  alert("Neno la siri limebadilishwa.");
};

/* Kwenye Wasifu: tengeneza namba mpya ya dharura */
var sehemuDh = document.createElement("div");
kitufe(sehemuDh, "🔑 Namba mpya ya dharura", function () {
  var siri = prompt("Andika neno lako la siri la sasa:");
  if (siri === null) { return; }
  if (fupisha(siri) !== akaunti.siri) { alert("Si sahihi."); return; }
  onyeshaDharura();
});
ukW.insertBefore(sehemuDh, el("wRudi"));
var onyeshaDh = onyesha;
onyesha = function (ukurasa) {
  onyeshaDh(ukurasa);
  sehemuDh.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none";
};
/* ===== NAMBA YA DHARURA YA TARAKIMU NNE ===== */
el("sNeno").placeholder = "Jina lako la mtumiaji";
sDharura.placeholder = "Namba ya dharura (tarakimu 4)";
sDharura.setAttribute("inputmode", "numeric");
sDharura.maxLength = 4;
fomuSahau.insertBefore(sDharuraBox, el("sSiri"));
ukW.insertBefore(sehemuDh, el("wRudi"));

onyeshaDharura = function () {
  var zamani = document.getElementById("dharuraPanel");
  if (zamani) { zamani.remove(); }
  var namba = String(10000 + crypto.getRandomValues(new Uint32Array(1))[0] % 10000).slice(1);
  var d = document.createElement("div");
  d.id = "dharuraPanel";
  d.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;background:white;overflow:auto;padding:20px;z-index:20";
  mstari(d, "🔑 NAMBA YAKO YA DHARURA").style.fontWeight = "bold";
  var p = mstari(d, namba);
  p.style.cssText = "font-size:44px;letter-spacing:10px;font-family:monospace;border:2px dashed #c62828;padding:12px;text-align:center";
  mstari(d, "Iandike kwenye karatasi SASA. Usimpe mtu. Haitaonyeshwa tena.");
  kitufe(d, "✔ Nimeiandika", function () {
    if (!confirm("Una uhakika umeiandika?")) { return; }
    akaunti.dharura4 = fupisha(namba);
    tunzaAkaunti();
    d.remove();
  });
  kitufe(d, "Baadaye", function () { d.remove(); });
  document.body.appendChild(d);
};

sahau.onclick = function () {
  sDharuraBox.style.display = akaunti.dharura4 ? "" : "none";
  sahauU();
};

el("sHifadhi").onclick = function () {
  var d = dakikaZaKusubiri("majaribioSahau");
  if (d > 0) { alert("Umekosea mara nyingi. Subiri dakika " + d + "."); return; }
  if (el("sNeno").value.trim() !== akaunti.jina || (akaunti.dharura4 && fupisha(sDharura.value.trim()) !== akaunti.dharura4)) {
    umekosea("majaribioSahau", 3, 60);
    alert("Jina la mtumiaji au namba ya dharura si sahihi.");
    return;
  }
  akaunti.siri = fupisha(el("sSiri").value);
  akaunti.ilibadilishwa = siku() + " " + new Date().toTimeString().slice(0, 5);
  tunzaAkaunti();
  localStorage.removeItem("majaribioSahau");
  localStorage.removeItem("majaribioKuingia");
  el("sNeno").value = el("sSiri").value = el("sRudia").value = sDharura.value = "";
  fomuSahau.style.display = "none";
  alert("Neno la siri limebadilishwa.");
};
/* ===== NAMBA 5 HADI 8: ID, BATCH, MADENI, DATA ZA MAJARIBIO ===== */

/* 5. Kila rekodi ipate ID ya kipekee na muda */
var manunuziZote = [];
try { manunuziZote = JSON.parse(localStorage.getItem("manunuziZote")) || []; } catch (e) {}
funguo.push("manunuziZote");

var ORODHA_ZA_ID = {
  dawaZote: function () { return dawaZote; }, mauzoZote: function () { return mauzoZote; },
  madeniZote: function () { return madeniZote; }, matumiziZote: function () { return matumiziZote; },
  hasaraZote: function () { return hasaraZote; }, kumbukumbuStock: function () { return kumbukumbu; },
  kufungaZote: function () { return kufungaZote; }, manunuziZote: function () { return manunuziZote; }
};

function wekaID(orodhaYake, mpya) {
  var zilizoonekana = {}, imebadilika = false;
  orodhaYake.forEach(function (r) {
    var nakala = r.id && zilizoonekana[r.id];
    if (!r.id || nakala) {
      r.id = crypto.randomUUID();
      r.muda = mpya || nakala ? new Date().toISOString() : (r.siku ? r.siku + (r.saa ? "T" + r.saa : "") : "");
      imebadilika = true;
    }
    zilizoonekana[r.id] = true;
  });
  return imebadilika;
}

var hifadhiKawaida = Storage.prototype.setItem;
Object.keys(ORODHA_ZA_ID).forEach(function (k) {
  if (wekaID(ORODHA_ZA_ID[k](), false)) { localStorage.setItem(k, JSON.stringify(ORODHA_ZA_ID[k]())); }
});
Storage.prototype.setItem = function (k, v) {
  if (this === window.localStorage && ORODHA_ZA_ID[k]) {
    var hai = ORODHA_ZA_ID[k]();
    if (v === JSON.stringify(hai) && wekaID(hai, true)) { v = JSON.stringify(hai); }
  }
  hifadhiKawaida.call(this, k, v);
};

/* 6. Batch number na msambazaji */
function sandukuJipya(maandishi) {
  var i = document.createElement("input");
  i.type = "text";
  i.placeholder = maandishi;
  return i;
}
var bNamba = sandukuJipya("Batch number (kwenye pakiti)"), bMsambazaji = sandukuJipya("Msambazaji (uliponunua)");
var bSanduku = document.createElement("div");
[bNamba, bMsambazaji].forEach(function (i) { bSanduku.appendChild(i); bSanduku.appendChild(document.createElement("br")); bSanduku.appendChild(document.createElement("br")); });
var kitufeHifadhiDawa = document.querySelector('#dawa button[onclick="hifadhi()"]');
kitufeHifadhiDawa.parentNode.insertBefore(bSanduku, kitufeHifadhiDawa);

function andikaManunuzi(d, idadi) {
  manunuziZote.push({ siku: siku(), jina: d.jina, idadi: Number(idadi), kununua: d.kununua, mwisho: d.mwisho,
    batch: d.batch || "", msambazaji: d.msambazaji || "", nani: aliyeingia.jina });
  localStorage.setItem("manunuziZote", JSON.stringify(manunuziZote));
}

var hifadhiDawaAwali = hifadhi;
hifadhi = function () {
  var n = dawaZote.length, batch = bNamba.value.trim(), msambazaji = bMsambazaji.value.trim();
  hifadhiDawaAwali();
  if (dawaZote.length === n) { bNamba.value = batch; bMsambazaji.value = msambazaji; return; }
  var d = dawaZote[dawaZote.length - 1];
  d.batch = batch;
  d.msambazaji = msambazaji;
  tunza();
  andikaManunuzi(d, d.idadi);
  onyeshaDawa();
};

ongezaStock = function (d, mahali) {
  fomu(mahali, [["Idadi mpya iliyoingia", "number", ""], ["Bei ya kununua (TZS)", "number", d.kununua],
    ["Bei ya kuuza (TZS)", "number", d.kuuza], ["Tarehe ya kuisha ya mzigo huu", "date", ""],
    ["Batch number", "text", ""], ["Msambazaji", "text", d.msambazaji || ""]], "✔ Ongeza", function (v) {
    var q = Number(v[0]);
    if (!Number.isInteger(q) || q <= 0 || !(Number(v[1]) > 0) || !(Number(v[2]) > 0) || !v[3]) { alert("Jaza sehemu zote kwa usahihi."); return; }
    if (v[3] <= siku()) { alert("Mzigo huu umeisha muda. Usiupokee."); return; }
    if (Number(v[2]) < Number(v[1]) && !confirm("Bei ya kuuza ni ndogo kuliko ya kununua. Endelea?")) { return; }
    var mzigo = dawaZote.find(function (x) {
      return dawaMoja(x, d) && x.mwisho === v[3] && Number(x.kununua) === Number(v[1]) && (x.batch || "") === v[4] && (x.msambazaji || "") === v[5];
    });
    if (mzigo) { mzigo.idadi = Number(mzigo.idadi) + q; }
    else {
      mzigo = Object.assign({}, d, { idadi: q, kununua: v[1], mwisho: v[3], batch: v[4], msambazaji: v[5] });
      dawaZote.push(mzigo);
    }
    dawaZote.forEach(function (x) { if (dawaMoja(x, d)) { x.kuuza = v[2]; } });
    tunza();
    andikaManunuzi(mzigo, q);
    andikaKumbukumbu("Stock +" + q + " " + d.jina + " (exp " + v[3] + ", batch " + (v[4] || "-") + ", nunua " + v[1] + ", uza " + v[2] + ")");
    onyeshaDawa();
  });
};

haririDawa = function (d, mahali) {
  fomu(mahali, [["Jina", "text", d.jina], ["Bei ya kununua (batch hii)", "number", d.kununua],
    ["Bei ya kuuza", "number", d.kuuza], ["Kiwango cha tahadhari", "number", d.chini],
    ["Tarehe ya kuisha (batch hii)", "date", d.mwisho], ["Batch number", "text", d.batch || ""],
    ["Msambazaji", "text", d.msambazaji || ""]], "✔ Hifadhi", function (v) {
    if (!v[0] || !(Number(v[1]) > 0) || !(Number(v[2]) > 0) || v[3] === "" || !(Number(v[3]) >= 0) || !v[4]) { alert("Jaza sehemu zote kwa usahihi."); return; }
    if (Number(v[2]) < Number(v[1]) && !confirm("Bei ya kuuza ni ndogo kuliko ya kununua. Endelea?")) { return; }
    var kabla = d.jina + " (nunua " + d.kununua + ", uza " + d.kuuza + ", exp " + d.mwisho + ", batch " + (d.batch || "-") + ")";
    dawaZote.filter(function (x) { return dawaMoja(x, d); }).forEach(function (x) { x.jina = v[0]; x.kuuza = v[2]; x.chini = v[3]; });
    d.kununua = v[1];
    d.mwisho = v[4];
    d.batch = v[5];
    d.msambazaji = v[6];
    tunza();
    andikaKumbukumbu("Hariri: " + kabla + " → " + v[0] + " (nunua " + v[1] + ", uza " + v[2] + ", exp " + v[4] + ", batch " + (v[5] || "-") + ")");
    onyeshaDawa();
  });
};

/* Batch iandikwe kwenye mauzo, na irudi kwenye batch yake */
var uzaBatch = el("uza").onclick;
el("uza").onclick = function () {
  var n = mauzoZote.length, batch = kikapu.map(function (k) { return k.d.batch || ""; });
  uzaBatch();
  if (mauzoZote.length === n) { return; }
  mauzoZote.slice(n).forEach(function (m, i) { m.batch = batch[i]; });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
};

var rekebishaAwali = rekebisha;
rekebisha = function (m, q, sababu, irudi) {
  var i = dawaZote.findIndex(function (d) { return d.jina === m.jina && d.mwisho === m.exp && (d.batch || "") === (m.batch || ""); });
  if (i > 0) { dawaZote.unshift(dawaZote.splice(i, 1)[0]); }
  rekebishaAwali(m, q, sababu, irudi);
};

/* Tafuta manunuzi na waliouziwa kwa batch */
var sehemuMz = document.createElement("div");
var hMz = document.createElement("h3");
hMz.textContent = "📦 Manunuzi na Batch";
var tafutaMz = sandukuTafuta("🔍 Andika batch, msambazaji au jina la dawa", onyeshaManunuzi);
var orodhaMz = document.createElement("div");
sehemuMz.appendChild(hMz);
sehemuMz.appendChild(tafutaMz);
sehemuMz.appendChild(orodhaMz);
el("dawa").appendChild(sehemuMz);

function onyeshaManunuzi() {
  var neno = tafutaMz.value.trim().toLowerCase();
  orodhaMz.innerHTML = "";
  if (!neno) { return; }
  function inalingana(x) { return [x.batch || "", x.msambazaji || "", x.jina].join(" ").toLowerCase().indexOf(neno) !== -1; }
  var zilizonunuliwa = manunuziZote.filter(inalingana);
  zilizonunuliwa.slice(-30).reverse().forEach(function (x) {
    mstari(orodhaMz, "📥 " + x.siku + " | " + x.jina + " x" + x.idadi + " | batch " + (x.batch || "-") + " | " + (x.msambazaji || "-") + " | exp " + x.mwisho);
  });
  var zilizouzwa = mauzoZote.filter(function (m) { return (m.batch || "").toLowerCase() === neno; });
  zilizouzwa.forEach(function (m) {
    mstari(orodhaMz, "📤 " + m.siku + " | " + m.jina + " x" + m.idadi + " | risiti " + m.risiti + " | " + (m.mteja || "mteja hakuandikwa") + " " + (m.mtejaSimu || ""));
  });
  if (!zilizonunuliwa.length && !zilizouzwa.length) { mstari(orodhaMz, "Hakuna."); }
}

/* 7. Admin peke yake abadili siku ya kulipa deni */
var madeniAdmin = onyeshaMadeni;
onyeshaMadeni = function () {
  madeniAdmin();
  if (aliyeingia && aliyeingia.mwenye) { return; }
  Array.from(el("orodhaMadeni").querySelectorAll("button")).forEach(function (b) {
    if (b.textContent === "Badili siku") { b.remove(); }
  });
};

/* 8. Futa data za majaribio kabla ya kuanza rasmi */
kitufe(sehemuNakala, "🧹 Futa data za majaribio", function () {
  if (localStorage.getItem("backupMwisho") !== siku()) { alert("Kwanza tengeneza backup ya leo (Pakua au Tuma backup)."); return; }
  var neno = prompt("Hii inafuta mauzo, madeni, matumizi, hasara, hesabu, kufunga siku na manunuzi. Akaunti na wauzaji vinabaki. Andika FUTA kuendelea:");
  if (neno !== "FUTA") { return; }
  var naDawa = confirm("Ufute na ORODHA YA DAWA pia?\nOK = futa dawa. Cancel = dawa zibaki.");
  var zaKufuta = ["mauzoZote", "madeniZote", "matumiziZote", "hasaraZote", "kumbukumbuStock", "kufungaZote", "manunuziZote"];
  if (naDawa) { zaKufuta.push("dawaZote"); }
  zaKufuta.forEach(function (k) { localStorage.setItem(k, "[]"); });
  localStorage.removeItem("rasimuYaHesabu");
  alert("Data za majaribio zimefutwa.");
  location.reload();
});
/* ===== MUONEKANO BORA: LOGIN HADI NDANI ===== */
var logoC = document.createElement("canvas");
logoC.width = logoC.height = 200;
chora_logo(logoC.getContext("2d"), 0, 0, 200);
var logoURL = logoC.toDataURL("image/png");

var sura = document.createElement("style");
sura.textContent = [
  "body{background:#eef4f0;max-width:620px;margin:0 auto;padding:0 12px 90px;font-family:system-ui,sans-serif}",
  "h1{position:sticky;top:0;z-index:3;margin:0 -12px 14px;padding:16px 60px 16px 64px;font-size:19px;line-height:1.3;background:#0b6b3a url(" + logoURL + ") no-repeat 14px center/40px;box-shadow:0 3px 10px rgba(0,0,0,.18)}",
  "#kitufeMenyu{position:fixed;top:6px;right:max(6px,calc(50% - 304px));z-index:4}",
  "h2{font-size:21px;margin:6px 0 14px}",
  "h3{font-size:16px;color:#0b6b3a;border-left:5px solid #0b6b3a;padding-left:8px;margin:20px 0 10px}",
  "input,select,textarea{margin:4px 0;min-height:46px}",
  "input:focus,select:focus,textarea:focus{outline:2px solid #0b6b3a}",
  "input:not([type=checkbox]):not([type=file]),select{width:100%}",
  "input.siri-pana{width:calc(100% - 118px)!important}",
  "button{min-height:44px;font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.18)}",
  "button:active{transform:scale(.97)}",
  "button:disabled{opacity:.45}",

  "#kuingia,.kadiKubwa{background:white;border-radius:18px;padding:20px 16px;box-shadow:0 4px 18px rgba(0,0,0,.08);margin-top:24px}",
  "#kuingia br,.kadiKubwa br{display:none}",
  "#kuingia>p:first-of-type{text-align:center;font-size:17px;color:#555}",
  "#kuingia::before{content:'';display:block;width:92px;height:92px;margin:0 auto;background:url(" + logoURL + ") center/contain no-repeat}",
  "#kuingia>button[onclick='ingia()'],#kuingia button#sHifadhi,#aHifadhi{width:100%;margin:12px 0 4px;font-size:17px}",
  "#kuingia .kiungo{background:none;color:#0b6b3a;box-shadow:none;width:100%;text-decoration:underline}",
  "#ujumbe,#aUjumbe{color:#c62828;text-align:center}",

  ".karibu{background:linear-gradient(135deg,#0b6b3a,#1b8f55);color:white;border-radius:16px;padding:14px 16px;margin-bottom:12px}",
  ".karibu p{margin:3px 0}",
  ".takwimu{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:10px}",
  ".takwimu div{background:rgba(255,255,255,.16);border-radius:10px;padding:8px 4px;text-align:center;font-size:11px}",
  ".takwimu b{display:block;font-size:15px}",
  "#mkuu>h2{display:none}",
  ".vigae button{border-radius:16px;box-shadow:0 3px 8px rgba(0,0,0,.18)}",

  ".kadiOrodha p,#orodhaMadeni>p,#orodhaGharama>p,#orodhaKikapu>p,#rkOrodha p,#wOrodha>p,#majinaYote>p,#orodhaHasara>p,.tahadhari>p,#fRipoti>div,#ripoti>p,#sOrodha>p{background:white;border-radius:12px;padding:10px 12px;margin:8px 0;box-shadow:0 1px 5px rgba(0,0,0,.08);line-height:1.5}",
  "#fRipoti>div{border:0!important}",
  "#sOrodha>p input{width:96px!important;margin-left:8px}",
  ".matokeo button{background:white;color:#222;border:1px solid #cfe0d5}",
  "#jumla{font-size:20px;font-weight:bold;color:#0b6b3a}",
  "#wekaKikapu{width:100%;margin:8px 0;background:#b45309}",
  "#uza,#sLinganisha,#wekaGharama,#wOngeza,#pHifadhi,button[onclick='hifadhi()']{width:100%;margin:10px 0;font-size:17px}",
  "#leo{background:#0b6b3a;color:white;border-radius:12px;padding:12px;margin-top:14px;font-weight:bold}",
  "#leo:empty{display:none}",
  "#wPicha{display:block;margin:0 auto}",
  "#wMaelezo{text-align:center}",

  ".tabo{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:12px}",
  ".tabo button{margin:0;padding:8px 2px;font-size:12px;background:white;color:#0b6b3a}",
  ".tabo button.hai{background:#0b6b3a;color:white}",

  "#rudiMauzo,#rudiGharama,#rudiMadeni,#rudiRisiti,#rudiChati,#fRudi,#sRudi,#rkRudi,#wRudi,#dawa>button[onclick]{position:fixed;left:0;right:0;bottom:0;margin:0 auto;width:100%;max-width:620px;min-height:52px;z-index:4;border-radius:16px 16px 0 0;font-size:16px;box-shadow:0 -3px 12px rgba(0,0,0,.2)}",
  "input[type=checkbox]{width:22px;height:22px;min-height:0;vertical-align:middle}",
  "#dawa br{display:none}",
  "#fomuDawa label{display:block;margin:6px 0}"
].join("\n");
document.head.appendChild(sura);

sahau.className = "kiungo";
ukA.className = "kadiKubwa";
Array.from(document.querySelectorAll("button")).forEach(function (b) {
  if (b.textContent.indexOf("👁") === 0 && b.previousElementSibling) { b.previousElementSibling.classList.add("siri-pana"); }
});
orodha.className = "kadiOrodha";
sehemuTahadhari.className = "tahadhari";
tahadhariDeni.className = "tahadhari";
matokeo.className = matokeoKundi.className = "matokeo";

/* Ukurasa mkuu: salamu na muhtasari wa leo */
var karibu = document.createElement("div");
karibu.className = "karibu";
el("mkuu").insertBefore(karibu, vigae);
el("mkuu").insertBefore(tahadhariDeni, vigae.nextSibling);

function jazaKaribu() {
  karibu.innerHTML = "";
  mstari(karibu, "Habari, " + aliyeingia.jina + " 👋").style.fontSize = "19px";
  mstari(karibu, new Date().toLocaleDateString("sw-TZ", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  if (!aliyeingia.mwenye) { return; }
  var leo = mauzoZote.filter(function (m) { return m.siku === siku(); });
  var risiti = {}, mauzo = 0;
  leo.forEach(function (m) { risiti[m.risiti] = 1; mauzo += m.jumla; });
  var madeni = madeniZote.reduce(function (a, d) { return a + Math.max(0, d.deni); }, 0);
  var t = document.createElement("div");
  t.className = "takwimu";
  [["Mauzo leo", mauzo.toLocaleString()], ["Risiti leo", Object.keys(risiti).length], ["Madeni yote", madeni.toLocaleString()]].forEach(function (x) {
    var d = document.createElement("div"), b = document.createElement("b");
    d.textContent = x[0];
    b.textContent = x[1];
    d.appendChild(b);
    t.appendChild(d);
  });
  karibu.appendChild(t);
}

/* Ukurasa wa Dawa: sehemu nne */
var ukDawa = el("dawa");
ukDawa.querySelector("h2").textContent = "Dawa";
var rudiDawa = ukDawa.querySelector('button[onclick="onyesha(\'mkuu\')"]');
var vichwaD = ["📋 Orodha", "➕ Ongeza", "📦 Batch", "⚠️ Onyo"];
var kurasaD = vichwaD.map(function () { return document.createElement("div"); });
var zoteD = Array.from(ukDawa.childNodes).filter(function (n) { return n !== rudiDawa && n.tagName !== "H2"; });
zoteD.forEach(function (n) {
  var i = 1;
  if (n === tafutaDawa || n === orodha) { i = 0; }
  else if (n === sehemuMz) { i = 2; }
  else if (n === eneo || n === sehemuHasara) { i = 3; }
  kurasaD[i].appendChild(n);
});
var taboD = document.createElement("div");
taboD.className = "tabo";
function funguaTabo(i) {
  kurasaD.forEach(function (k, n) { k.style.display = n === i ? "" : "none"; });
  Array.from(taboD.children).forEach(function (b, n) { b.className = n === i ? "hai" : ""; });
}
vichwaD.forEach(function (jina, i) { kitufe(taboD, jina, function () { funguaTabo(i); }); });
ukDawa.appendChild(taboD);
kurasaD.forEach(function (k) { ukDawa.appendChild(k); });
ukDawa.appendChild(rudiDawa);
funguaTabo(0);

var onyeshaSura = onyesha;
onyesha = function (ukurasa) {
  onyeshaSura(ukurasa);
  window.scrollTo(0, 0);
  if (ukurasa === "dawa") { funguaTabo(0); }
  if (ukurasa === "mkuu" && aliyeingia) { jazaKaribu(); }
};

var ingiaN = ingia;
ingia = function () {
  ingiaN();
  if (aliyeingia && aliyeingia.mwenye && !akaunti.dharura4) { onyeshaDharura(); }
};
/* ===== MPANGILIO WA ORODHA NA KURASA ZOTE ===== */
var sura2 = document.createElement("style");
sura2.textContent = [
  "br{display:none}",
  "p.kadi{background:white;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 2px 8px rgba(0,0,0,.09);line-height:1.4}",
  ".kichwaK{display:block;font-weight:700;font-size:16px}",
  ".maelezoK{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
  ".maelezoK span{background:#eef4f0;color:#333;border-radius:8px;padding:4px 8px;font-size:13px}",
  ".vitendo{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}",
  ".vitendo>button{flex:1 1 0;margin:0;padding:8px 4px;font-size:13px;min-height:42px}",
  "#lipaFomu{flex-basis:100%}",
  "#lipaFomu button{width:100%;margin:4px 0}",

  "#wRipoti>p,#sMatokeo>p,#orodhaRisiti>p,#leo+p{background:white;border-radius:12px;padding:10px 12px;margin:8px 0;box-shadow:0 1px 5px rgba(0,0,0,.08)}",
  "#dawa h3+input+div>p,#sHistoria>div,#rkKumbukumbu>p,.kadiOrodha>p{background:white;border-radius:12px;padding:10px 12px;margin:8px 0;box-shadow:0 1px 5px rgba(0,0,0,.08);font-size:14px}",
  "#sHistoria p{margin:6px 0}",
  "#fRipoti>div p{margin:6px 0}",
  "#orodhaRisiti>p,p[style*='dashed']{background:white!important;border:0!important;border-top:5px solid #0b6b3a!important;border-radius:12px;padding:12px!important;box-shadow:0 2px 8px rgba(0,0,0,.09);font-size:14px}",
  "#orodhaRisiti>button{width:calc(50% - 8px);margin:0 4px 14px}",

  "#sOrodha>p{display:flex;align-items:center;justify-content:space-between;gap:10px}",
  "#sOrodha>p input{flex:0 0 90px;width:90px!important;margin:0;text-align:center}",
  "#sMatokeo>button,#sHistoria button,#fFomu>button,#fRipoti>div>button,#rkFomu>button,#fomuDawa>button{width:100%;margin:5px 0}",
  "#fRipoti button{width:100%;margin:5px 0}",
  "#wOndoaPicha,#pHifadhi,#hifadhiAnwani,#wekaOnyo,#ondoaZilizoisha{width:100%;margin:6px 0}",
  "#jopoB button[data-aina=ikoni]{width:calc(50% - 8px);margin:4px}",
  ".pana{width:100%;margin:6px 0}",
  ".risitiM button{width:100%;margin:5px 0}",
  ".chatiW>p{background:white;border-radius:12px;padding:10px 12px;margin:12px 0 4px;box-shadow:0 1px 5px rgba(0,0,0,.08);font-size:14px}",
  "#futaZote,#futaMajaribio{width:100%;margin:8px 0;background:#c62828}",
  ".jopoM>button{position:fixed;left:0;right:0;bottom:0;margin:0 auto;width:100%;max-width:620px;min-height:52px;z-index:4;border-radius:16px 16px 0 0}",

  ".chatiK{background:white;border-radius:14px;padding:10px 12px;box-shadow:0 2px 8px rgba(0,0,0,.09)}",
  ".chatiM{display:grid;grid-template-columns:48px 1fr 76px;align-items:center;gap:8px;margin:7px 0;font-size:13px}",
  ".chatiM i{display:block;height:14px;border-radius:7px;background:#e8eeea;overflow:hidden}",
  ".chatiM i b{display:block;height:100%;border-radius:7px}",
  ".chatiM em{font-style:normal;text-align:right;font-weight:700}"
].join("\n");
document.head.appendChild(sura2);

/* Orodha zenye vitufe ziwe kadi: kichwa, maelezo, kisha vitufe kwa mstari */
var ORODHA_KADI = ".kadiOrodha div>p,#orodhaMadeni>p,#rkOrodha p,#wOrodha>p,#majinaYote>p,#orodhaKikapu>p,#orodhaGharama>p,.tahadhari>p";
function pangaKadi() {
  Array.from(document.querySelectorAll(ORODHA_KADI)).forEach(function (p) {
    var vitufe = Array.from(p.children).filter(function (c) { return c.tagName === "BUTTON"; });
    if (p.dataset.kadi || !vitufe.length) { return; }
    p.dataset.kadi = "1";
    var andiko = Array.from(p.childNodes).filter(function (n) { return n.nodeType === 3; })
      .map(function (n) { return n.textContent; }).join("").trim();
    var sehemu = andiko.split(" | ");
    var na = 0;
    if (sehemu.length > 1 && /^\d{4}-/.test(sehemu[0])) { na = p.closest("#rkOrodha") ? 2 : 1; }
    var kichwa = sehemu.splice(na, 1)[0];
    if (kichwa.indexOf("SUGU") !== -1 && sehemu.length) { kichwa += " · " + sehemu.shift(); }
    p.textContent = "";
    p.className = "kadi";
    var k = document.createElement("span");
    k.className = "kichwaK";
    k.textContent = kichwa;
    p.appendChild(k);
    if (sehemu.length) {
      var m = document.createElement("span");
      m.className = "maelezoK";
      sehemu.forEach(function (s) {
        var c = document.createElement("span");
        c.textContent = s;
        m.appendChild(c);
      });
      p.appendChild(m);
    }
    var v = document.createElement("span");
    v.className = "vitendo";
    vitufe.forEach(function (b) { v.appendChild(b); });
    p.appendChild(v);
  });
}
new MutationObserver(pangaKadi).observe(document.body, { childList: true, subtree: true });
pangaKadi();

/* Chati fupi na nadhifu */
chora = function (mahali, kichwa, data) {
  var h = document.createElement("h3");
  h.textContent = kichwa;
  mahali.appendChild(h);
  var kadi = document.createElement("div");
  kadi.className = "chatiK";
  data = data.filter(function (d) { return d.kiasi !== 0; });
  if (!data.length) {
    kadi.textContent = "Hakuna kitu kwa kipindi hiki.";
    mahali.appendChild(kadi);
    return;
  }
  var kubwa = Math.max.apply(null, data.map(function (d) { return Math.abs(d.kiasi); }).concat(1));
  data.forEach(function (d) {
    var mstariC = document.createElement("div"), jina = document.createElement("span"),
      njia = document.createElement("i"), mwamba = document.createElement("b"), kiasi = document.createElement("em");
    mstariC.className = "chatiM";
    var t = String(d.jina).split("-");
    jina.textContent = t.length === 3 ? t[2] + "/" + t[1] : t.length === 2 ? t[1] + "/" + t[0].slice(2) : d.jina;
    mwamba.style.width = (Math.abs(d.kiasi) / kubwa * 100) + "%";
    mwamba.style.background = d.kiasi < 0 ? "#c62828" : d.rangi;
    kiasi.textContent = d.kiasi.toLocaleString();
    njia.appendChild(mwamba);
    mstariC.appendChild(jina);
    mstariC.appendChild(njia);
    mstariC.appendChild(kiasi);
    kadi.appendChild(mstariC);
  });
  mahali.appendChild(kadi);
};

/* Hatua za mauzo ziwe na vichwa */
function kichwaH(maandishi, kablaYa) {
  var h = document.createElement("h3");
  h.textContent = maandishi;
  kablaYa.parentNode.insertBefore(h, kablaYa);
}
kichwaH("1. Chagua dawa", tafutaUza);
kichwaH("2. Maelezo na malipo", sehemuDozi);
kichwaH("3. Kikapu", el("orodhaKikapu"));
sehemuDozi.querySelector("p").textContent = "Kwenye risiti (si lazima):";

Array.from(sehemuNakala.querySelectorAll("button")).forEach(function (b) {
  if (b.textContent.indexOf("majaribio") !== -1) { b.id = "futaMajaribio"; }
});

Array.from(sehemuDh.querySelectorAll("button")).forEach(function (b) { b.classList.add("pana"); });
fichaMteja.classList.add("pana");
risitiMpya.classList.add("risitiM");
mwenendo.classList.add("chatiW");
/* ===== TAHADHARI ZINAZOELEWEKA, "HAKUNA MATOKEO", PIE CHART ZA KULINGANISHA ===== */
var sura3 = document.createElement("style");
sura3.textContent = [
  ".linganisha{background:white;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 2px 8px rgba(0,0,0,.09)}",
  ".linganisha select,.linganisha button{width:100%;margin:5px 0}",
  ".duaraK{width:190px;height:190px;border-radius:50%;margin:12px auto}",
  ".linganisha p{margin:6px 0;font-size:14px}",
  ".hakuna{color:#c62828;font-weight:700}"
].join("\n");
document.head.appendChild(sura3);

/* 1. Tahadhari */
function tareheFupi(t) { return String(t).split("-").reverse().join("/"); }
function sikuZilizobaki(t) { return Math.round((new Date(t) - new Date(siku())) / 86400000); }

onyeshaTahadhari = function () {
  var mpaka = baadaYaSiku(siku(), 90), idadiYake = 0, zilizohesabiwa = [];
  sehemuTahadhari.innerHTML = "<h3>Tahadhari</h3>";
  function weka(andiko, rangi) { mstari(sehemuTahadhari, andiko).style.color = rangi; idadiYake++; }
  dawaZote.forEach(function (d) {
    if (Number(d.idadi) > 0 && d.mwisho < siku()) {
      weka("🔴 " + d.jina + " imeisha muda wa matumizi (ime-expire) tarehe " + tareheFupi(d.mwisho) + ". Usiiuze. Zipo " + d.idadi + ".", "#c62828");
    } else if (Number(d.idadi) > 0 && d.mwisho <= mpaka) {
      var n = sikuZilizobaki(d.mwisho);
      weka("🟠 " + d.jina + " inakaribia kuisha muda wa matumizi (ku-expire) tarehe " + tareheFupi(d.mwisho) +
        (n > 0 ? ". Zimebaki siku " + n + "." : ". Ni LEO."), "#a85400");
    }
    if (zilizohesabiwa.some(function (x) { return dawaMoja(x, d); })) { return; }
    zilizohesabiwa.push(d);
    var jumla = dawaZote.reduce(function (a, x) { return a + (dawaMoja(x, d) && x.mwisho >= siku() ? Number(x.idadi) : 0); }, 0);
    if (jumla <= Number(d.chini)) {
      weka("📦 " + d.jina + (jumla > 0 ? " inakaribia kwisha dukani. Zimebaki " + jumla + "." : " imekwisha dukani.") + " Agiza nyingine.", "#1565c0");
    }
  });
  if (!idadiYake) { mstari(sehemuTahadhari, "✔ Hakuna tahadhari."); }
};

/* 2. Kutafuta: onyesha wazi kama hakuna kinacholingana */
function ujumbeHakuna(neno) {
  return "❌ Hakuna dawa inayolingana na \"" + neno + "\". Hakikisha tahajia.";
}

var orodhaAwali = onyeshaDawa;
onyeshaDawa = function () {
  var neno = tafutaDawa.value.trim();
  if (!neno) { orodhaAwali(); return; }
  orodhaAwali();
  var zipo = dawaZote.some(function (d) { return d.jina.toLowerCase().indexOf(neno.toLowerCase()) === 0; });
  Array.from(orodha.children).forEach(function (c) {
    if (c.tagName !== "DIV") { c.remove(); return; }
    var k = c.querySelector(".kichwaK") || c.querySelector("p");
    var andiko = k ? k.textContent : c.textContent;
    if (andiko.trim().toLowerCase().indexOf(neno.toLowerCase()) !== 0) { c.remove(); }
  });
  if (!zipo) { mstari(orodha, ujumbeHakuna(neno)).className = "hakuna"; }
};

var hakunaS = document.createElement("p");
hakunaS.className = "hakuna";
el("sOrodha").parentNode.insertBefore(hakunaS, el("sOrodha"));
el("sTafuta").addEventListener("input", function () {
  var neno = el("sTafuta").value.trim();
  var zipo = mistariS.some(function (m) { return m.p.style.display !== "none"; });
  hakunaS.textContent = neno && !zipo ? ujumbeHakuna(neno) : "";
});

tafutaMz.addEventListener("input", function () {
  var p = orodhaMz.querySelector("p");
  if (p && p.textContent === "Hakuna.") {
    p.textContent = "❌ Hakuna kinacholingana na \"" + tafutaMz.value.trim() + "\".";
    p.className = "hakuna";
  }
});

/* 3 na 4. Kulinganisha kwa pie chart (admin, kwa kubonyeza) */
var RANGI_P = ["#1565c0", "#2e7d32", "#ef6c00", "#6a1b9a", "#c62828", "#90a4ae"];

function chaguaKipindi(sanduku) {
  var s = document.createElement("select");
  [["Wiki moja", 6], ["Mwezi mmoja", 29], ["Miezi sita", 182], ["Mwaka mzima", 364]].forEach(function (k) {
    var o = document.createElement("option");
    o.textContent = k[0];
    o.value = k[1];
    s.appendChild(o);
  });
  s.value = "29";
  sanduku.appendChild(s);
  return s;
}

function pieYake(mahali, kichwa, vitu, maelezo) {
  var h = document.createElement("h3");
  h.textContent = kichwa;
  mahali.appendChild(h);
  vitu = vitu.filter(function (v) { return v.thamani > 0; }).sort(function (a, b) { return b.thamani - a.thamani; });
  if (!vitu.length) { mstari(mahali, "Hakuna data kwa kipindi hiki."); return; }
  var jumla = vitu.reduce(function (a, v) { return a + v.thamani; }, 0);
  var vipande = vitu.slice(0, 5);
  if (vitu.length > 5) {
    vipande.push({ jina: "Nyingine", thamani: vitu.slice(5).reduce(function (a, v) { return a + v.thamani; }, 0) });
  }
  var mwanzo = 0;
  var c = document.createElement("div");
  c.className = "duaraK";
  c.style.background = "conic-gradient(" + vipande.map(function (v, i) {
    var mwisho = mwanzo + v.thamani / jumla * 100;
    var s = RANGI_P[i] + " " + mwanzo + "% " + mwisho + "%";
    mwanzo = mwisho;
    return s;
  }).join(",") + ")";
  mahali.appendChild(c);
  vipande.forEach(function (v, i) {
    mstari(mahali, "■ " + v.jina + ": " + maelezo(v.thamani) + " (" + Math.round(v.thamani / jumla * 100) + "%)").style.color = RANGI_P[i];
  });
  var wa1 = vitu.filter(function (v) { return v.thamani === vitu[0].thamani; }).map(function (v) { return v.jina; });
  var p = mstari(mahali, wa1.length > 1 ? "⚖️ Zimelingana juu: " + wa1.join(", ") : "🏆 Namba 1: " + wa1[0]);
  p.style.fontWeight = "bold";
}

function mauzoYaKipindi(sikuNyuma) {
  var tangu = baadaYaSiku(siku(), -sikuNyuma);
  return mauzoZote.filter(function (m) { return m.siku >= tangu && m.siku <= siku(); });
}

function kusanya(mauzo, ufunguo, chaguoMsingi) {
  var j = Object.create(null);
  mauzo.forEach(function (m, n) {
    var k = m[ufunguo] || chaguoMsingi;
    var x = j[k] || (j[k] = { jina: k, pesa: 0, faida: 0, idadi: 0, risiti: Object.create(null) });
    x.pesa += m.jumla;
    x.faida += m.faida;
    x.idadi += m.idadi;
    x.risiti[m.risiti || "bila-" + n] = 1;
  });
  return Object.keys(j).map(function (k) { return j[k]; });
}

function thamani(vitu, kipimo) {
  return vitu.map(function (x) { return { jina: x.jina, thamani: kipimo(x) }; });
}
function pesa(n) { return "TZS " + n.toLocaleString(); }

function sanduKulinganisha(jinaKitufe, chora2) {
  var nje = document.createElement("div"), ndani = document.createElement("div"), matokeo2 = document.createElement("div");
  var b = document.createElement("button");
  b.textContent = jinaKitufe;
  nje.appendChild(b);
  nje.appendChild(ndani);
  ndani.className = "linganisha";
  mstari(ndani, "Chagua kipindi:");
  var s = chaguaKipindi(ndani);
  ndani.appendChild(matokeo2);
  function jaza() {
    matokeo2.innerHTML = "";
    chora2(matokeo2, mauzoYaKipindi(Number(s.value)));
  }
  function funga() { ndani.style.display = "none"; b.textContent = jinaKitufe; }
  b.onclick = function () {
    if (!aliyeingia || !aliyeingia.mwenye) { return; }
    if (ndani.style.display === "none") { jaza(); ndani.style.display = ""; b.textContent = "✖️ Ficha chati"; }
    else { funga(); }
  };
  b.className = "pana";
  s.onchange = jaza;
  funga();
  return { nje: nje, funga: funga };
}

var lingW = sanduKulinganisha("🥧 Linganisha wauzaji", function (mahali, mauzo) {
  var v = kusanya(mauzo, "muuzaji", "Mauzo ya zamani");
  pieYake(mahali, "Nani anaingiza pesa nyingi (pamoja na deni)", thamani(v, function (x) { return x.pesa; }), pesa);
});
sehemuW.appendChild(lingW.nje);

var lingD = sanduKulinganisha("🥧 Linganisha dawa", function (mahali, mauzo) {
  var v = kusanya(mauzo, "jina", "Haijulikani");
  pieYake(mahali, "1. Dawa zinazoleta faida kubwa", thamani(v, function (x) { return x.faida; }), pesa);
  pieYake(mahali, "2. Dawa zenye wateja wengi", thamani(v, function (x) { return Object.keys(x.risiti).length; }),
    function (n) { return "wateja " + n; });
  pieYake(mahali, "3. Dawa zinazotoka kwa wingi (idadi)", thamani(v, function (x) { return x.idadi; }),
    function (n) { return "idadi " + n.toLocaleString(); });
});
el("leo").parentNode.insertBefore(lingD.nje, el("leo"));

var onyeshaLinganisha = onyesha;
onyesha = function (ukurasa) {
  onyeshaLinganisha(ukurasa);
  lingW.funga();
  lingD.funga();
  lingD.nje.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none";
};
var mauzoLinganisha = kitufeMauzo.onclick;
kitufeMauzo.onclick = function () {
  mauzoLinganisha();
  lingD.funga();
  lingD.nje.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none";
};
/* ===== KUSIMAMISHA NA KUONDOA MUUZAJI ===== */
var sura4 = document.createElement("style");
sura4.textContent = [
  "body.imefungwa #mkuu>:not(h2):not(.vigae):not(#ilaniF):not(#kitufeMenyu):not(#pazia):not(#menyuM){display:none!important}",
  "body.imefungwa .vigae>button{opacity:.5}",
  "body.imefungwa #menyuM .siriM{display:none!important}",
  "body.imefungwa .ukW>:not(h2):not(#wPicha):not(#wMaelezo):not(#wRudi){display:none!important}",
  "#ilaniF{display:none;background:#fdecea;color:#b71c1c;border-radius:14px;padding:14px;margin-bottom:12px;font-weight:700}",
  "body.imefungwa #ilaniF{display:block}"
].join("\n");
document.head.appendChild(sura4);

var ilaniF = document.createElement("div");
ilaniF.id = "ilaniF";
el("mkuu").insertBefore(ilaniF, el("mkuu").firstChild);
ukW.classList.add("ukW");
mWauzaji.classList.add("siriM");
mBackup.classList.add("siriM");

function haliYaAliyeingia() {
  if (!aliyeingia || aliyeingia.mwenye) { return ""; }
  var w = wauzaji.find(function (x) { return x.jina === aliyeingia.jina; });
  return w ? w.hali || "" : "ondolewa";
}

/* Orodha ya wauzaji kwa makundi matatu */
var wauzajiAwali = onyeshaWauzaji;
onyeshaWauzaji = function () {
  wauzajiAwali();
  var orodha = el("wOrodha");
  orodha.innerHTML = "";
  function badili(w, hali, swali) {
    if (!confirm(swali)) { return; }
    w.hali = hali;
    tunzaWauzaji();
    onyeshaWauzaji();
  }
  [["", "✅ Wanaofanya kazi"], ["simamishwa", "⏸️ Waliosimamishwa"], ["ondolewa", "🚫 Walioondolewa"]].forEach(function (k) {
    var kundi = wauzaji.filter(function (w) { return (w.hali || "") === k[0]; });
    if (!kundi.length) { return; }
    var h = document.createElement("h3");
    h.textContent = k[1];
    orodha.appendChild(h);
    kundi.forEach(function (w) {
      var p = mstari(orodha, w.jina + " ");
      if (k[0]) {
        kitufe(p, "Mrudishe", function () { badili(w, "", "Mrudishe " + w.jina + " kazini?"); });
      } else {
        kitufe(p, "Simamisha", function () { badili(w, "simamishwa", "Msimamishe " + w.jina + " kwa muda?"); });
        p.lastElementChild.style.background = "#b45309";
      }
      if (k[0] !== "ondolewa") {
        kitufe(p, "Ondoa", function () { badili(w, "ondolewa", "Mwondoe " + w.jina + " kazini kabisa?"); });
      }
    });
  });
};

/* Akiwa amefungwa: anaona ukurasa mkuu tu */
var onyeshaFunga = onyesha;
onyesha = function (ukurasa) {
  var hali = haliYaAliyeingia();
  if (hali && ukurasa !== "kuingia") { ukurasa = "mkuu"; }
  onyeshaFunga(ukurasa);
  hali = haliYaAliyeingia();
  document.body.classList.toggle("imefungwa", !!hali);
  if (hali) {
    ilaniF.textContent = "🔒 " + aliyeingia.jina + ", " +
      (hali === "simamishwa" ? "akaunti yako imesimamishwa." : "umeondolewa kwenye duka hili.") +
      " Wasiliana na mwenye duka.";
    Array.from(vigae.children).forEach(function (b) { b.style.display = ""; });
  }
};

/* Vitufe vyote vya ukurasa mkuu vinagoma, isipokuwa menyu, Wasifu na Toka */
document.addEventListener("click", function (e) {
  if (!haliYaAliyeingia()) { return; }
  var b = e.target.closest("button");
  if (!b || !el("mkuu").contains(b)) { return; }
  if (b === kitufeMenyu || b === kitufeWasifu || b === kitufeToka) { return; }
  e.preventDefault();
  e.stopImmediatePropagation();
  alert("Huwezi kufungua. Akaunti yako imefungwa.");
}, true);
/* ===== BACK, ULINZI WA KUFUTA, KUFUNGA KIOTOMATIKI, BACKUP, WHATSAPP ===== */

/* 1. Kitufe cha Back cha simu */
function ukoNdani() {
  if (!aliyeingia) { return false; }
  return el("mkuu").style.display === "none" && el("kuingia").style.display === "none" ||
    !!el("mkuu").dataset.jopo || !!el("mkuu").dataset.menyu;
}
document.addEventListener("click", function () {
  setTimeout(function () {
    var imewekwa = history.state && history.state.ndani;
    if (ukoNdani() && !imewekwa) { history.pushState({ ndani: 1 }, ""); }
    else if (!ukoNdani() && imewekwa) { history.back(); }
  }, 0);
}, true);
window.addEventListener("popstate", function () {
  if (ukoNdani()) { onyesha("mkuu"); }
});

/* 2. Futa taarifa zote: backup ya leo + neno la siri la admin */
function ulizaNenoLaAdmin(kazi) {
  var nyuma = document.createElement("div");
  nyuma.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:50;display:flex;align-items:center;justify-content:center;padding:20px";
  var d = document.createElement("div");
  d.style.cssText = "background:white;border-radius:14px;padding:16px;width:100%;max-width:340px";
  mstari(d, "⚠️ Unataka kufuta TAARIFA ZOTE. Andika neno la siri la admin.");
  var s = document.createElement("input");
  s.type = "password";
  s.id = "sFutaZote";
  s.style.width = "100%";
  d.appendChild(s);
  kitufe(d, "Endelea", function () {
    var n = dakikaZaKusubiri("majaribioKuingia");
    if (n > 0) { alert("Umekosea mara nyingi. Subiri dakika " + n + "."); return; }
    if (fupisha(s.value) !== akaunti.siri) { umekosea("majaribioKuingia", 5, 5); alert("Neno la siri si sahihi."); return; }
    nyuma.remove();
    kazi();
  });
  kitufe(d, "Acha", function () { nyuma.remove(); });
  nyuma.appendChild(d);
  document.body.appendChild(nyuma);
}
el("futaZote").addEventListener("click", function (e) {
  e.stopImmediatePropagation();
  if (!aliyeingia || !aliyeingia.mwenye) { return; }
  if (localStorage.getItem("backupMwisho") !== siku()) { alert("Kwanza tengeneza backup ya leo (Pakua au Tuma backup)."); return; }
  ulizaNenoLaAdmin(function () { futaZoteHalisi.call(el("futaZote")); });
}, true);
var futaZoteHalisi = el("futaZote").onclick;
el("futaZote").onclick = null;

/* 3. Kufunga siku: kiotomatiki kwa siku zilizosahaulika */
function fungaZilizosahaulika() {
  var mwanzo = baadaYaSiku(siku(), -30), zipo = {}, mpya = 0;
  function andika(tarehe, nani) {
    if (nani && tarehe < siku() && tarehe >= mwanzo) { zipo[tarehe + "|" + nani] = [tarehe, nani]; }
  }
  mauzoZote.forEach(function (m) { andika(m.siku, m.muuzaji); });
  kumbukumbu.forEach(function (k) { if (k.malipoDeni) { andika(k.siku, k.nani); } });
  Object.keys(zipo).sort().forEach(function (x) {
    var tarehe = zipo[x][0], nani = zipo[x][1];
    if (kufungaZote.some(function (k) { return k.siku === tarehe && k.muuzaji === nani; })) { return; }
    kufungaZote.push({ siku: tarehe, saa: "23:59", muuzaji: nani, chenji: 0, matumizi: 0,
      tarajiwa: pesaInayotarajiwa(tarehe, nani), halisi: {}, maelezo: "", otomatiki: true });
    mpya++;
  });
  if (mpya) { localStorage.setItem("kufungaZote", JSON.stringify(kufungaZote)); }
}

var ripotiKawaida = ripotiAwali;
ripotiAwali = function () {
  var k = kufungaZote[0];
  ripotiKawaida();
  if (!k || !k.otomatiki) { return; }
  var div = el("fRipoti").children[1];
  div.innerHTML = "";
  mstari(div, k.siku + " | " + k.muuzaji);
  mstari(div, "⚙️ Imefungwa yenyewe (alisahau kufunga). Pesa hazikuhesabiwa.").style.fontWeight = "bold";
  Object.keys(k.tarajiwa).forEach(function (j) {
    if (k.tarajiwa[j]) { mstari(div, j + ": inatarajiwa " + k.tarajiwa[j].toLocaleString()); }
  });
  kitufe(div, "Weka pesa alizokuwa nazo", function () {
    var halisi = {};
    for (var i = 0; i < njiaZaPesa.length; i++) {
      var j = njiaZaPesa[i];
      if (!k.tarajiwa[j]) { continue; }
      var jibu = prompt(j + " aliyokuwa nayo (bila chenji):");
      if (jibu === null || jibu.trim() === "" || !(Number(jibu) >= 0)) { return; }
      halisi[j] = Number(jibu);
    }
    k.halisi = halisi;
    delete k.otomatiki;
    k.maelezo = "Pesa ziliwekwa na admin " + siku();
    localStorage.setItem("kufungaZote", JSON.stringify(kufungaZote));
    onyeshaRipotiF();
  });
};

/* Aliyefunga siku hauzi wala kupokea deni hadi kesho */
document.addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b || !aliyeingia) { return; }
  var ya = b.id === "wekaKikapu" || b.id === "uza" || b.textContent === "Pokea" && b.closest("#orodhaMadeni");
  if (ya && yamefungwa()) {
    e.preventDefault();
    e.stopImmediatePropagation();
    alert("Umeshafunga siku ya leo. Admin afute ufungaji (Funga Siku) ndipo uendelee.");
  }
}, true);

/* 4. Ukumbusho wa backup */
var kumbushaB = document.createElement("div");
kumbushaB.style.cssText = "background:#fdecea;color:#b71c1c;border-radius:14px;padding:12px;margin:10px 0;font-weight:700";
el("mkuu").insertBefore(kumbushaB, sehemuTahadhari);
function onyeshaKumbushaBackup() {
  var mwisho = localStorage.getItem("backupMwisho");
  var inahitajika = aliyeingia && aliyeingia.mwenye && (!mwisho || mwisho <= baadaYaSiku(siku(), -7));
  kumbushaB.style.display = inahitajika ? "" : "none";
  kumbushaB.innerHTML = "";
  if (!inahitajika) { return; }
  mstari(kumbushaB, mwisho ? "⚠️ Backup ya mwisho ni ya " + mwisho + ". Tengeneza nyingine." : "⚠️ Bado hujatengeneza backup.");
  kitufe(kumbushaB, "Tengeneza sasa", function () { el("mkuu").dataset.jopo = "backup"; });
  kumbushaB.lastElementChild.style.width = "100%";
}

var onyeshaKamili = onyesha;
onyesha = function (ukurasa) {
  if (ukurasa === "mkuu" && aliyeingia) { fungaZilizosahaulika(); }
  onyeshaKamili(ukurasa);
  onyeshaKumbushaBackup();
};

/* 5. Kumbusha deni kwa WhatsApp */
var ukumbushoWaKunakili = nakiliUkumbusho;
nakiliUkumbusho = function (d) {
  var namba = String(d.simu).replace(/\D/g, "");
  if (namba.length === 10 && namba.charAt(0) === "0") { namba = "255" + namba.slice(1); }
  else if (namba.length === 9) { namba = "255" + namba; }
  if (!/^255\d{9}$/.test(namba)) { ukumbushoWaKunakili(d); return; }
  var ujumbe = "Habari " + d.mteja + ", unakumbushwa deni la TZS " + d.deni.toLocaleString() +
    " la tarehe " + d.siku + " kutoka " + akaunti.duka + ". Simu: " + akaunti.simu + ". Asante.";
  window.open("https://wa.me/" + namba + "?text=" + encodeURIComponent(ujumbe), "_blank");
};
/* ===== DawaTunza: APP, NA KUMBUSHA DENI (WHATSAPP AU SMS) ===== */
var JINA_APP = "DawaTunza";
document.title = JINA_APP;

[["link", { rel: "manifest", href: "manifest.json" }], ["link", { rel: "icon", href: "ikoni.svg" }],
  ["meta", { name: "theme-color", content: "#0b6b3a" }]].forEach(function (x) {
  var e = document.createElement(x[0]);
  Object.keys(x[1]).forEach(function (k) { e.setAttribute(k, x[1][k]); });
  document.head.appendChild(e);
});

var jinaDukaAwali = wekaJinaLaDuka;
wekaJinaLaDuka = function () {
  jinaDukaAwali();
  if (!(aliyeingia && akaunti)) { document.querySelector("h1").textContent = JINA_APP; }
};
wekaJinaLaDuka();

/* Kitufe cha kuweka app kwenye simu */
var wekaApp = null;
var kitufeApp = document.createElement("button");
kitufeApp.textContent = "📲 Weka DawaTunza kwenye simu";
kitufeApp.style.cssText = "display:none;width:100%;margin:12px 0;background:#b45309";
el("kuingia").appendChild(kitufeApp);
window.addEventListener("beforeinstallprompt", function (e) {
  e.preventDefault();
  wekaApp = e;
  kitufeApp.style.display = "";
});
kitufeApp.onclick = function () {
  if (!wekaApp) { return; }
  wekaApp.prompt();
  wekaApp = null;
  kitufeApp.style.display = "none";
};
window.addEventListener("appinstalled", function () { kitufeApp.style.display = "none"; });

/* Kumbusha deni: chagua WhatsApp au SMS */
nakiliUkumbusho = function (d) {
  var namba = String(d.simu).replace(/\D/g, "");
  if (namba.length === 10 && namba.charAt(0) === "0") { namba = "255" + namba.slice(1); }
  else if (namba.length === 9) { namba = "255" + namba; }
  if (!/^255\d{9}$/.test(namba)) { ukumbushoWaKunakili(d); return; }
  var ujumbe = "Habari " + d.mteja + ", unakumbushwa deni la TZS " + d.deni.toLocaleString() +
    " la tarehe " + d.siku + " kutoka " + akaunti.duka + ". Simu: " + akaunti.simu + ". Asante.";

  var nyuma = document.createElement("div");
  nyuma.id = "chaguaNjia";
  nyuma.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:50;display:flex;align-items:flex-end;justify-content:center";
  var sanduku = document.createElement("div");
  sanduku.style.cssText = "background:white;border-radius:18px 18px 0 0;padding:16px;width:100%;max-width:620px";
  mstari(sanduku, "Mkumbushe " + d.mteja + " (" + d.simu + ") kwa:").style.fontWeight = "bold";
  function chaguo(jina, rangi, kazi) {
    kitufe(sanduku, jina, function () { nyuma.remove(); if (kazi) { kazi(); } });
    sanduku.lastElementChild.dataset.tayari = "1";
    sanduku.lastElementChild.style.cssText = "display:block;width:100%;margin:8px 0;min-height:48px;background:" + rangi;
  }
  chaguo("💬 WhatsApp", "#128c4a", function () {
    window.open("https://wa.me/" + namba + "?text=" + encodeURIComponent(ujumbe), "_blank");
  });
  chaguo("✉️ SMS (simu ya kawaida)", "#1565c0", function () {
    window.location.href = "sms:+" + namba + "?body=" + encodeURIComponent(ujumbe);
  });
  chaguo("Acha", "#667085");
  nyuma.appendChild(sanduku);
  document.body.appendChild(nyuma);
};

/* 6. Toa pie chart ya dawa kwenye Chati (ipo kwenye Linganisha) */
var mwenendoAwali = onyeshaMwenendo;
onyeshaMwenendo = function () {
  mwenendoAwali();
  var h = Array.from(mwenendo.children).find(function (c) { return c.textContent === "Dawa 5 zinazoingiza zaidi"; });
  if (!h) { return; }
  while (h.nextSibling && h.nextSibling.tagName !== "H3") { h.nextSibling.remove(); }
  h.remove();
};
/* ===== RUDISHA PIE YA DAWA KWENYE CHATI; FUNGUA MOJA KWA MOJA ===== */
onyeshaMwenendo = mwenendoAwali;
document.documentElement.classList.add("tayari");
/* ===== RIPOTI YA MWEZI, WATEJA, ORODHA RASMI, MAREKEBISHO MADOGO ===== */

/* 1. Kufungua akaunti: toa "neno la kurejesha" lisilotumika, sahihisha maelezo */
el("aKurejesha").value = "x" + Math.random().toString(36).slice(2);
el("aKurejesha").style.display = "none";
el("aSiri").placeholder = "Neno la siri (8+)";
el("wSiri").placeholder = "Neno lake la siri (8+)";

/* 2. Ripoti ya mwezi (admin, ndani ya Chati) */
var rm = document.createElement("div");
rm.className = "linganisha";
rm.innerHTML = '<h3>📑 Ripoti ya mwezi</h3><input type="month" id="rmMwezi" style="width:100%">' +
  '<button id="rmOnyesha" class="pana">Onyesha ripoti</button><div id="rmMatokeo"></div>';
ukC.insertBefore(rm, el("chatiSiku"));
el("rmMwezi").value = siku().slice(0, 7);

function safuZaRipoti(mwezi) {
  var safu = [];
  function ndani(x) { return String(x.siku).indexOf(mwezi) === 0; }
  function jumla(orodha, kipimo) { return orodha.reduce(function (a, x) { return a + (Number(kipimo(x)) || 0); }, 0); }
  function makundi(orodha, ufunguo, kipimo) {
    var j = Object.create(null);
    orodha.forEach(function (x) { var k = x[ufunguo] || "Nyingine"; j[k] = (j[k] || 0) + (Number(kipimo(x)) || 0); });
    return Object.keys(j).map(function (k) { return [k, j[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
  }
  var mauzo = mauzoZote.filter(ndani), gharama = matumiziZote.filter(ndani), hasara = hasaraZote.filter(ndani);
  var mz = jumla(mauzo, function (m) { return m.jumla; }), faida = jumla(mauzo, function (m) { return m.faida; });
  var g = jumla(gharama, function (m) { return m.kiasi; }), h = jumla(hasara, function (m) { return m.thamani; });
  safu.push(["MUHTASARI", ""], ["Mauzo yote (pamoja na deni)", mz], ["Faida ya mauzo", faida], ["Matumizi", g],
    ["Hasara ya dawa zilizoisha muda", h], [faida - g - h < 0 ? "HASARA HALISI" : "FAIDA HALISI", faida - g - h],
    ["Madeni yasiyolipwa (hadi leo)", jumla(madeniZote, function (d) { return d.deni; })]);
  function sehemu(kichwa2, vitu) {
    if (!vitu.length) { return; }
    safu.push([kichwa2, ""]);
    vitu.forEach(function (v) { safu.push(v); });
  }
  sehemu("MAUZO KWA NJIA YA MALIPO", makundi(mauzo, "malipo", function (m) { return m.jumla; }));
  sehemu("MAUZO KWA MUUZAJI", makundi(mauzo, "muuzaji", function (m) { return m.jumla; }));
  sehemu("MATUMIZI KWA AINA", makundi(gharama, "aina", function (m) { return m.kiasi; }));
  sehemu("DAWA 10 ZILIZOINGIZA ZAIDI", makundi(mauzo, "jina", function (m) { return m.jumla; }).slice(0, 10));
  return safu;
}

function kurasaZaRipoti(safu, kichwa2) {
  var kurasa = [], c, x, y;
  function ukurasaMpya() {
    c = document.createElement("canvas");
    c.width = 1240;
    c.height = 1754;
    x = c.getContext("2d");
    x.fillStyle = "white";
    x.fillRect(0, 0, 1240, 1754);
    x.fillStyle = "#0b6b3a";
    x.fillRect(0, 0, 1240, 220);
    x.drawImage(logoC, 60, 40, 140, 140);
    x.fillStyle = "white";
    x.font = "bold 46px sans-serif";
    x.fillText(akaunti.duka.toUpperCase(), 230, 105, 950);
    x.font = "32px sans-serif";
    x.fillText(kichwa2, 230, 160, 950);
    y = 300;
    kurasa.push(c);
  }
  ukurasaMpya();
  safu.forEach(function (s) {
    if (y > 1640) { ukurasaMpya(); }
    if (s[1] === "") {
      y += 20;
      x.fillStyle = "#0b6b3a";
      x.font = "bold 32px sans-serif";
      x.fillText(s[0], 80, y);
      x.fillRect(80, y + 12, 1080, 3);
    } else {
      x.fillStyle = "#111";
      x.font = "30px sans-serif";
      x.fillText(s[0], 80, y, 700);
      x.textAlign = "right";
      x.fillText("TZS " + s[1].toLocaleString(), 1160, y, 340);
      x.textAlign = "left";
    }
    y += 52;
  });
  return kurasa;
}

function pdfYaKurasa(kurasa) {
  var vitu = ["<</Type/Catalog/Pages 2 0 R>>", ""], watoto = [];
  kurasa.forEach(function (c) {
    var jpg = atob(c.toDataURL("image/jpeg", 0.92).split(",")[1]);
    var p = vitu.length + 1, amri = "q 595 0 0 842 0 0 cm /P Do Q";
    watoto.push(p + " 0 R");
    vitu.push("<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</P " + (p + 1) + " 0 R>>>>/Contents " + (p + 2) + " 0 R>>",
      "<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " +
        jpg.length + ">>\nstream\n" + jpg + "\nendstream",
      "<</Length " + amri.length + ">>\nstream\n" + amri + "\nendstream");
  });
  vitu[1] = "<</Type/Pages/Kids[" + watoto.join(" ") + "]/Count " + watoto.length + ">>";
  var pdf = "%PDF-1.4\n", nafasi = [];
  vitu.forEach(function (v, i) { nafasi.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + v + "\nendobj\n"; });
  var xr = pdf.length;
  pdf += "xref\n0 " + (vitu.length + 1) + "\n0000000000 65535 f \n";
  nafasi.forEach(function (a) { pdf += ("000000000" + a).slice(-10) + " 00000 n \n"; });
  pdf += "trailer\n<</Size " + (vitu.length + 1) + "/Root 1 0 R>>\nstartxref\n" + xr + "\n%%EOF";
  return new Blob([Uint8Array.from(pdf, function (k) { return k.charCodeAt(0); })], { type: "application/pdf" });
}

function excelYaRipoti(safu, kichwa2) {
  function seli(v) {
    var s = String(v);
    if (typeof v === "string" && /^[=+\-@]/.test(s)) { s = "'" + s; }
    return '"' + s.replace(/"/g, '""') + '"';
  }
  var mistari = [[akaunti.duka, ""], [kichwa2, ""], ["Maelezo", "TZS"]].concat(safu);
  return new Blob(["\ufeff" + mistari.map(function (s) { return seli(s[0]) + "," + seli(s[1]); }).join("\r\n")],
    { type: "text/csv" });
}

el("rmOnyesha").onclick = function () {
  if (!aliyeingia || !aliyeingia.mwenye) { return; }
  var mwezi = el("rmMwezi").value || siku().slice(0, 7);
  var safu = safuZaRipoti(mwezi), kichwa2 = "Ripoti ya mwezi " + mwezi, jina = "ripoti-" + mwezi;
  var mahali = el("rmMatokeo");
  mahali.innerHTML = "";
  safu.forEach(function (s) {
    var p = mstari(mahali, s[1] === "" ? s[0] : s[0] + ": TZS " + s[1].toLocaleString());
    if (s[1] === "") { p.style.fontWeight = "bold"; p.style.color = "#0b6b3a"; }
  });
  var pdf = pdfYaKurasa(kurasaZaRipoti(safu, kichwa2)), excel = excelYaRipoti(safu, kichwa2);
  function chaguo(maandishi, kazi) {
    kitufe(mahali, maandishi, kazi);
    mahali.lastElementChild.dataset.tayari = "1";
    mahali.lastElementChild.className = "pana";
  }
  chaguo("📄 Pakua PDF", function () { hifadhiFaili(URL.createObjectURL(pdf), jina + ".pdf"); });
  chaguo("📊 Pakua Excel", function () { hifadhiFaili(URL.createObjectURL(excel), jina + ".csv"); });
  chaguo("📤 Tuma PDF", function () {
    var faili = new File([pdf], jina + ".pdf", { type: "application/pdf" });
    if (navigator.canShare && navigator.canShare({ files: [faili] })) {
      navigator.share({ files: [faili] }).catch(function () {});
    } else { alert("Simu imeshindwa kutuma moja kwa moja. Pakua kisha uambatanishe."); }
  });
};
el("rmMwezi").onchange = function () { el("rmMatokeo").innerHTML = ""; };
var chatiRipoti = kitufeChati.onclick;
kitufeChati.onclick = function () { el("rmMatokeo").innerHTML = ""; chatiRipoti(); };

/* 3. Wateja (admin, ndani ya menyu) */
var wateja = [];
try { wateja = JSON.parse(localStorage.getItem("wateja")) || []; } catch (e) {}
funguo.push("wateja");

function kusanyaWateja() {
  var mpya = false;
  function weka(jina, simu) {
    jina = String(jina || "").trim();
    simu = String(simu || "").trim();
    if (!jina) { return; }
    var w = wateja.find(function (x) {
      return x.jina.toLowerCase() === jina.toLowerCase() && (!simu || !x.simu || x.simu === simu);
    });
    if (!w) { wateja.push({ jina: jina, simu: simu }); mpya = true; }
    else if (simu && !w.simu) { w.simu = simu; mpya = true; }
  }
  madeniZote.forEach(function (d) { weka(d.mteja, d.simu); });
  mauzoZote.forEach(function (m) { weka(m.mteja, m.mtejaSimu); });
  if (mpya) { localStorage.setItem("wateja", JSON.stringify(wateja)); }
}

var sT = document.createElement("div");
sT.innerHTML = '<h3>Wateja</h3><input type="text" id="tfMteja" placeholder="🔍 Tafuta jina au namba" style="width:100%"><div id="orodhaWateja"></div>';
funikaM(sT, "jopoT");
var sura5 = document.createElement("style");
sura5.textContent = "#jopoT,#jopoW,#jopoB{display:none}#mkuu[data-jopo=wateja] #jopoT{display:block}" +
  "#mkuu[data-jopo=wateja]>:not(#jopoT):not(h2){display:none!important}" +
  "a.piga{flex:1 1 0;text-align:center;text-decoration:none;color:white;border-radius:10px;padding:12px 4px;font-size:13px;font-weight:700}";
document.head.appendChild(sura5);

function onyeshaWateja() {
  kusanyaWateja();
  var mahali = el("orodhaWateja"), neno = el("tfMteja").value.trim().toLowerCase();
  mahali.innerHTML = "";
  var zipo = wateja.filter(function (w) { return (w.jina + " " + w.simu).toLowerCase().indexOf(neno) !== -1; })
    .sort(function (a, b) { return a.jina.localeCompare(b.jina); });
  if (!zipo.length) {
    mstari(mahali, neno ? "❌ Hakuna mteja anayelingana." : "Bado hakuna wateja. Wanaongezwa ukiandika jina lao kwenye mauzo au deni.");
    return;
  }
  zipo.forEach(function (w) {
    var p = document.createElement("p"), k = document.createElement("span"), m = document.createElement("span");
    p.className = "kadi";
    k.className = "kichwaK";
    k.textContent = w.jina;
    p.appendChild(k);
    var deni = madeniZote.reduce(function (a, d) {
      return a + (String(d.mteja).toLowerCase() === w.jina.toLowerCase() && (!w.simu || d.simu === w.simu) ? Number(d.deni) : 0);
    }, 0);
    m.className = "maelezoK";
    [w.simu || "Hana namba", "Deni: TZS " + deni.toLocaleString()].forEach(function (s) {
      var c = document.createElement("span");
      c.textContent = s;
      m.appendChild(c);
    });
    p.appendChild(m);
    var namba = w.simu.replace(/\D/g, "").replace(/^0/, "255");
    if (/^255\d{9}$/.test(namba)) {
      var v = document.createElement("span");
      v.className = "vitendo";
      [["📞 Piga", "tel:+" + namba, "#0b6b3a"], ["✉️ SMS", "sms:+" + namba, "#1565c0"],
        ["💬 WhatsApp", "https://wa.me/" + namba, "#128c4a"]].forEach(function (x) {
        var a = document.createElement("a");
        a.className = "piga";
        a.textContent = x[0];
        a.href = x[1];
        a.style.background = x[2];
        if (x[1].indexOf("https") === 0) { a.target = "_blank"; a.rel = "noopener"; }
        v.appendChild(a);
      });
      p.appendChild(v);
    }
    mahali.appendChild(p);
  });
}
el("tfMteja").oninput = onyeshaWateja;

var mWateja = kipengele("📇 Wateja", "wateja");
mWateja.dataset.tayari = "1";
mWateja.classList.add("siriM");
menyuM.insertBefore(mWateja, kitufeToka);
mWateja.addEventListener("click", function () {
  if (!aliyeingia || !aliyeingia.mwenye) { delete mkuuM.dataset.jopo; return; }
  el("tfMteja").value = "";
  onyeshaWateja();
});

var onyeshaWT = onyesha;
onyesha = function (ukurasa) {
  onyeshaWT(ukurasa);
  mWateja.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none";
  if (ukurasa === "mkuu" && aliyeingia) { kusanyaWateja(); }
};

/* 4. Kiungo cha orodha rasmi ya dawa za DLDM (Baraza la Famasi) */
var orodhaRasmi = document.createElement("a");
orodhaRasmi.textContent = "📄 Fungua orodha rasmi ya dawa za DLDM (2015)";
orodhaRasmi.href = "https://www.pc.go.tz/files/ADDO%20Medicines%20list%20(GN.No%20632015).pdf";
orodhaRasmi.target = "_blank";
orodhaRasmi.rel = "noopener";
orodhaRasmi.style.cssText = "display:block;margin:12px 0;font-weight:700;color:#0b6b3a";
el("dawa").insertBefore(orodhaRasmi, el("dawa").firstChild);
/* ===== MUDA KWENYE UJUMBE WA KUKUMBUSHA DENI ===== */
var ukumbushoBilaSaa = nakiliUkumbusho;
nakiliUkumbusho = function (d) {
  var mauzo = mauzoZote.find(function (m) {
    return m.malipo === "Deni" && m.siku === d.siku && m.saa &&
      (!m.mteja || String(m.mteja).toLowerCase() === String(d.mteja).toLowerCase()) &&
      String(d.dawa).slice(-String(m.jina).length) === String(m.jina) && Number(m.idadi) === Number(d.idadi);
  });
  var nakala = Object.assign({}, d);
  if (mauzo) { nakala.siku = d.siku + " saa " + mauzo.saa; }
  ukumbushoBilaSaa(nakala);
};
/* ===== RIPOTI KWENYE MENYU, ORODHA YA DAWA NDANI YA APP, TOLEO ===== */

/* Ripoti ya mwezi ionekane moja kwa moja kwenye menyu ☰ */
var mRipoti = document.createElement("button");
mRipoti.textContent = "📑 Ripoti ya mwezi";
mRipoti.dataset.tayari = "1";
mRipoti.className = mWateja.className;
menyuM.insertBefore(mRipoti, mWateja);
mRipoti.addEventListener("click", function () {
  if (!aliyeingia || !aliyeingia.mwenye) { return; }
  kitufeChati.click();
  el("rmOnyesha").click();
});

/* Orodha ya DLDM imo ndani ya app (GN.No.63 ya 2015), inafanya kazi bila intaneti */
var BILA_CHETI = ("Acetylsalicylic acid and its salts (oral, 300mg and 500mg)|Acetylsalicylic acid/paracetamol/caffeine combinations|" +
  "Aluminium Hydroxide|Arachis Oil preparations (for sore mouth)|Ayuverdic ointments|Benzocaine preparation (except for children)|" +
  "Camphor Preparations|Carmellose preparations|Chlorinate Lime (EUSOL) solution|Clove oil|Dental floss|Dequalinium Prepartions|" +
  "Diclofenac ointment, cream or gel|Eucalyptus / Eucalyptus oil preparations / products|Eugenol|First Aid Ointment|Gentian violet solution|" +
  "Ibuprofen and its salts (200mg or less per solid form or per 5ml liquid)|Ibuprofen/Ephedrine combinations|Iodine solution|Lozenges|" +
  "Magnesium trisilicate|Menthol|Menthol Products|Mentholatum preparations|Methyl salicylate products|Mouth washes|" +
  "Oral Rehydration Salts (ORS)|Paracetamol (immediate release tablets, capsules or liquid)|" +
  "Products containing cough suppressants, antihistamines or decongestants (except narcotic analgesics)|Simethicone|" +
  "Undecylenic acid preparations|Vitamins and tonics|Whitfield's ointment").split("|");
var NA_CHETI = ("Aminophylline injection|Amoxicillin capsules / oral suspension|Annusol suppositories|Bendrofluazide|" +
  "Benzyl Penicillin powder for injection|Bisacodyl tablets|Cetrizine hydrochloride syrup / tablets|Chloramphenicol eye drops / ointment|" +
  "Co-trimoxazole suspension|Dextrose 5%|Diclofenac sodium tablets|Doxycycline capsules / tablets|Ergometrine injection|" +
  "Normal Saline injection|Nystatin oral suspension / pessaries / skin ointment / tablets|Oxytetracycline hydrochloride eye ointment|" +
  "Phenoxy methyl Penicillin suspension / tablets|Phenytoin|Piperazine and its salts in oral dosage forms|" +
  "Procaine Penicillin Fortified|Promethazine injection|Propranolol|Quinine injection / tablets|Silver sulfadiazine cream|" +
  "Water for injection|Artemether Lumefantrine (ALU)").split("|");

var DAWA_ZOTE = {
  "Maumivu na homa": "Paracetamol,Aspirin,Ibuprofen,Diclofenac,Naproxen,Indomethacin,Ketoprofen,Piroxicam,Meloxicam,Celecoxib,Mefenamic acid,Aceclofenac,Ketorolac,Tramadol,Codeine,Morphine,Pethidine,Fentanyl",
  "Antibiotics": "Amoxicillin,Amoxicillin-Clavulanate,Ampicillin,Ampicillin-Cloxacillin,Cloxacillin,Flucloxacillin,Benzyl Penicillin,Benzathine Penicillin,Phenoxymethyl Penicillin,Procaine Penicillin,Cephalexin,Cefadroxil,Cefuroxime,Cefixime,Ceftriaxone,Cefotaxime,Ceftazidime,Meropenem,Erythromycin,Azithromycin,Clarithromycin,Doxycycline,Tetracycline,Oxytetracycline,Ciprofloxacin,Levofloxacin,Norfloxacin,Ofloxacin,Moxifloxacin,Co-trimoxazole,Metronidazole,Tinidazole,Secnidazole,Nitrofurantoin,Gentamicin,Amikacin,Streptomycin,Chloramphenicol,Clindamycin,Vancomycin,Linezolid",
  "Fangasi": "Clotrimazole,Miconazole,Ketoconazole,Fluconazole,Itraconazole,Griseofulvin,Nystatin,Terbinafine,Amphotericin B,Whitfield's ointment",
  "Malaria": "Artemether-Lumefantrine,Dihydroartemisinin-Piperaquine,Artesunate,Artesunate-Amodiaquine,Quinine,Sulfadoxine-Pyrimethamine,Primaquine,Chloroquine,Mefloquine,Atovaquone-Proguanil",
  "Minyoo na vimelea": "Albendazole,Mebendazole,Praziquantel,Ivermectin,Levamisole,Niclosamide,Piperazine,Benzyl benzoate,Permethrin",
  "Virusi, TB na ukoma": "Acyclovir,Valacyclovir,Oseltamivir,Tenofovir,Lamivudine,Dolutegravir,Efavirenz,Zidovudine,Nevirapine,Rifampicin,Isoniazid,Pyrazinamide,Ethambutol,Dapsone,Clofazimine",
  "Mzio, kikohozi, mafua na pumu": "Cetirizine,Loratadine,Chlorpheniramine,Promethazine,Diphenhydramine,Dextromethorphan,Guaifenesin,Bromhexine,Ambroxol,Pseudoephedrine,Xylometazoline,Oxymetazoline,Salbutamol,Aminophylline,Theophylline,Beclomethasone,Budesonide,Ipratropium,Montelukast",
  "Tumbo na mmeng'enyo": "ORS,Zinc sulphate,Magnesium trisilicate,Aluminium hydroxide,Simethicone,Omeprazole,Esomeprazole,Pantoprazole,Ranitidine,Famotidine,Metoclopramide,Domperidone,Ondansetron,Hyoscine butylbromide,Loperamide,Bisacodyl,Lactulose,Liquid paraffin,Glycerine suppositories",
  "Shinikizo na moyo": "Amlodipine,Nifedipine,Atenolol,Propranolol,Bisoprolol,Carvedilol,Captopril,Enalapril,Lisinopril,Losartan,Methyldopa,Hydralazine,Bendrofluazide,Hydrochlorothiazide,Furosemide,Spironolactone,Digoxin,Glyceryl trinitrate,Isosorbide dinitrate,Atorvastatin,Simvastatin,Clopidogrel,Warfarin,Heparin",
  "Kisukari na homoni": "Metformin,Glibenclamide,Gliclazide,Glimepiride,Insulin,Levothyroxine,Carbimazole,Prednisolone,Dexamethasone,Hydrocortisone,Betamethasone",
  "Akili na mishipa ya fahamu": "Diazepam,Lorazepam,Phenobarbitone,Phenytoin,Carbamazepine,Sodium valproate,Amitriptyline,Fluoxetine,Haloperidol,Chlorpromazine,Risperidone,Olanzapine,Benzhexol,Levodopa-Carbidopa,Ketamine",
  "Uzazi na wanawake": "Combined oral contraceptive,Progestogen only pill,Levonorgestrel (dharura),Medroxyprogesterone injection,Norethisterone,Oxytocin,Ergometrine,Misoprostol,Mifepristone,Magnesium sulphate,Clomiphene,Sildenafil,Tadalafil",
  "Vitamini na madini": "Multivitamins,Vitamin A,Vitamin B complex,Vitamin B12,Vitamin C,Vitamin D,Vitamin K,Folic acid,Ferrous sulphate,Ferrous fumarate,Calcium,Potassium chloride",
  "Ngozi, macho, masikio na mdomo": "Gentian violet,Povidone iodine,Chlorhexidine,Hydrogen peroxide,Silver sulfadiazine,Calamine lotion,Zinc oxide,Salicylic acid,Benzoyl peroxide,Mupirocin,Fusidic acid,Neomycin-Bacitracin,Tetracycline eye ointment,Ciprofloxacin eye drops,Timolol eye drops,Clove oil",
  "Sindano na maji ya dripu": "Normal Saline,Dextrose 5%,Ringer's Lactate,Water for injection,Adrenaline,Atropine,Lignocaine,Tranexamic acid"
};

var jopoOrodha = document.createElement("div");
jopoOrodha.style.display = "none";
jopoOrodha.innerHTML = '<input type="text" id="odTafuta" placeholder="🔍 Tafuta dawa" style="width:100%">' +
  '<select id="odKundi" style="width:100%"><option value="">Chagua kundi</option><option value="DLDM">Orodha rasmi ya DLDM (2015)</option></select>' +
  '<div id="odMatokeo"></div>';
el("dawa").insertBefore(jopoOrodha, orodhaRasmi.nextSibling);
Object.keys(DAWA_ZOTE).forEach(function (k) { el("odKundi").add(new Option(k, k)); });

function kichwaOrodha(mahali, maandishi) {
  var p = mstari(mahali, maandishi);
  p.style.fontWeight = "bold";
  p.style.color = "#0b6b3a";
}

function mstariWaDawa(mahali, jina) {
  var sawa = function (m) { return m.toLowerCase() === jina.toLowerCase(); };
  var ina = majina.some(sawa);
  var p = mstari(mahali, (ina ? "⚠️ " : "• ") + jina + " ");
  if (!aliyeingia || !aliyeingia.mwenye) { return; }
  var b = document.createElement("button");
  b.textContent = ina ? "Ondoa onyo" : "Weka onyo";
  b.dataset.tayari = "1";
  b.onclick = function () {
    if (ina) { majina = majina.filter(function (m) { return !sawa(m); }); }
    else { majina.push(jina); }
    tunzaMajina();
    onyeshaMajina();
    kagua();
    onyeshaDawaZote();
  };
  p.appendChild(b);
}

function onyeshaDawaZote() {
  var neno = el("odTafuta").value.trim().toLowerCase(), kundi = el("odKundi").value;
  var mahali = el("odMatokeo"), idadi = 0;
  mahali.innerHTML = "";
  function lina(d) { return d.toLowerCase().indexOf(neno) !== -1; }
  if (!neno && !kundi) {
    mstari(mahali, "Andika jina la dawa au chagua kundi.");
    return;
  }
  if (!kundi || kundi === "DLDM") {
    [["RASMI DLDM: bila cheti", BILA_CHETI], ["RASMI DLDM: cheti cha daktari", NA_CHETI]].forEach(function (x) {
      var zipo = x[1].filter(lina);
      if (!zipo.length) { return; }
      idadi += zipo.length;
      kichwaOrodha(mahali, x[0]);
      zipo.forEach(function (d) { mstari(mahali, "✅ " + d); });
    });
  }
  Object.keys(DAWA_ZOTE).forEach(function (k) {
    if (kundi && kundi !== k) { return; }
    var zipo = DAWA_ZOTE[k].split(",").filter(lina);
    if (!zipo.length) { return; }
    idadi += zipo.length;
    kichwaOrodha(mahali, k.toUpperCase());
    zipo.forEach(function (d) { mstariWaDawa(mahali, d); });
  });
  if (!idadi) { mstari(mahali, "❌ Haimo. Unaweza kuiwekea onyo kwa kuandika jina lake chini."); }
}
el("odTafuta").oninput = onyeshaDawaZote;
el("odKundi").onchange = onyeshaDawaZote;

orodhaRasmi.textContent = "📚 Orodha ya dawa";
orodhaRasmi.href = "#";
orodhaRasmi.removeAttribute("target");
orodhaRasmi.onclick = function (e) {
  e.preventDefault();
  var wazi = jopoOrodha.style.display === "none";
  jopoOrodha.style.display = wazi ? "" : "none";
  if (wazi) { el("odTafuta").value = ""; el("odKundi").value = ""; onyeshaDawaZote(); }
};

/* Alama ya toleo, ujue kama simu imepata code mpya */
var mToleo = document.createElement("p");
mToleo.textContent = "Toleo: 4";
mToleo.style.cssText = "text-align:center;font-size:12px;color:#777;margin:6px 0";
menyuM.appendChild(mToleo);

var onyeshaT3 = onyesha;
onyesha = function (ukurasa) {
  onyeshaT3(ukurasa);
  mRipoti.style.display = aliyeingia && aliyeingia.mwenye ? "" : "none";
};
/* ===== KUTOKA ORODHA HADI STOCK ===== */
var mstariBilaStock = mstariWaDawa;
mstariWaDawa = function (mahali, jina) {
  mstariBilaStock(mahali, jina);
  if (!aliyeingia || !aliyeingia.mwenye) { return; }
  var b = document.createElement("button");
  b.textContent = "➕ Stock";
  b.dataset.tayari = "1";
  b.onclick = function () {
    var ipo = dawaZote.some(function (d) { return d.jina.toLowerCase().indexOf(jina.toLowerCase()) === 0; });
    jopoOrodha.style.display = "none";
    if (ipo && confirm(jina + " ipo kwenye stock.\nOK = ongeza idadi kwa iliyopo\nCancel = sajili mpya (aina au kipimo kingine)")) {
      funguaTabo(0);
      tafutaDawa.value = jina;
      tafutaDawa.dispatchEvent(new Event("input"));
      tafutaDawa.scrollIntoView();
      return;
    }
    funguaTabo(1);
    sandukuJina.value = jina;
    kagua();
    sandukuJina.scrollIntoView({ block: "center" });
  };
  mahali.lastElementChild.appendChild(b);
};
/* ===== TOA ORODHA RASMI YA 2015 ===== */
BILA_CHETI = [];
NA_CHETI = [];
el("odKundi").querySelector('option[value="DLDM"]').remove();
/* ===== ONYO JEKUNDU: IDADI IMEZIDI STOCK ===== */
var onyoIdadi = document.createElement("p");
onyoIdadi.style.cssText = "color:#c62828;font-weight:700;margin:4px 0";
el("idadiUza").insertAdjacentElement("afterend", onyoIdadi);

function kaguaIdadi() {
  var d = chaguliwa(), q = Number(el("idadiUza").value);
  onyoIdadi.textContent = "";
  if (!d || !(q > 0)) { return; }
  var kikapuni = kikapu.reduce(function (a, k) { return a + (k.d === d ? k.idadi : 0); }, 0);
  var zipo = Number(d.idadi) - kikapuni;
  if (q <= zipo) { return; }
  var mizigoMingine = dawaZote.reduce(function (a, x) {
    return a + (x !== d && dawaMoja(x, d) && x.mwisho >= siku() ? Number(x.idadi) : 0);
  }, 0);
  onyoIdadi.textContent = "⛔ Idadi haitoshi! " + d.jina + " iliyopo ni " + zipo +
    (kikapuni ? " (nyingine " + kikapuni + " tayari iko kwenye kikapu)" : "") + "." +
    (mizigoMingine ? " Mzigo mwingine wa dawa hii una " + mizigoMingine + "; uchague na uweke kivyake." : "");
}
el("idadiUza").addEventListener("input", kaguaIdadi);
el("chaguaDawa").addEventListener("change", kaguaIdadi);
var hesabuBilaOnyo = hesabu;
hesabu = function () { hesabuBilaOnyo(); kaguaIdadi(); };
