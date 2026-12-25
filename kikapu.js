var kikapu = [];

var sehemuKikapu = document.createElement("div");
sehemuKikapu.innerHTML = '<button id="wekaKikapu">➕ Weka kwenye kikapu</button><div id="orodhaKikapu"></div><br>';
el("uza").parentNode.insertBefore(sehemuKikapu, malipoBox);
el("uza").textContent = "Maliza Mauzo";

function onyeshaKikapu() {
  var mahali = el("orodhaKikapu");
  var jumla = 0;
  mahali.innerHTML = "";
  kikapu.forEach(function (k, n) {
    var bei = k.idadi * k.d.kuuza;
    jumla += bei;
    var p = mstari(mahali, k.d.jina + " x" + k.idadi + " = TZS " + bei.toLocaleString() + " ");
    kitufe(p, "Ondoa", function () { kikapu.splice(n, 1); onyeshaKikapu(); });
  });
  if (kikapu.length) { mstari(mahali, "JUMLA YOTE: TZS " + jumla.toLocaleString()).style.fontWeight = "bold"; }
}

el("wekaKikapu").onclick = function () {
  var d = chaguliwa();
  var q = Number(el("idadiUza").value);
  var ujumbe = el("ujumbeMauzo");
  if (!d || !Number.isInteger(q) || q <= 0) { ujumbe.textContent = "Chagua dawa na idadi sahihi."; return; }
  if (d.mwisho < siku()) { ujumbe.textContent = "⛔ Dawa hii imeisha muda. Usiuze!"; return; }
  var tayari = 0;
  kikapu.forEach(function (k) { if (k.d === d) { tayari += k.idadi; } });
  if (q + tayari > Number(d.idadi)) { ujumbe.textContent = "Stock haitoshi."; return; }
  if (hatari(d) && !confirm("ONYO: Dawa hii hairuhusiwi DLDM. Endelea?")) { return; }
  kikapu.push({ d: d, idadi: q, dozi: el("dozi").value.trim(), maelekezo: el("maelekezo").value.trim() });
  el("chaguaDawa").value = "";
  el("idadiUza").value = "";
  el("dozi").value = "";
  el("maelekezo").value = "";
  ujumbe.textContent = "";
  risitiMpya.innerHTML = "";
  hesabu();
  onyeshaKikapu();
};

function nambaYaRisiti(i) { return mauzoZote[i].risiti || i + 1; }

andikoLaRisiti = function (m, namba) {
  var vitu = m.risiti ? mauzoZote.filter(function (x) { return x.risiti === m.risiti; }) : [m];
  var jumla = 0;
  var mistari = vitu.map(function (x) {
    jumla += x.jumla;
    return x.jina + " x" + x.idadi + " @ " + (x.jumla / x.idadi).toLocaleString() + " = " + x.jumla.toLocaleString() +
      (x.dozi ? "\n  Dozi: " + x.dozi : "") + (x.maelekezo ? "\n  Maelekezo: " + x.maelekezo : "");
  });
  return akaunti.duka + "\nSimu: " + akaunti.simu +
    "\nRisiti Na. " + namba +
    "\nTarehe: " + m.siku + " " + (m.saa || "") +
    "\n----------------\n" + mistari.join("\n") +
    "\n----------------" +
    "\nJUMLA: TZS " + jumla.toLocaleString() +
    "\nMalipo: " + (m.malipo || "Taslimu") + (m.mteja ? " (" + m.mteja + ")" : "") +
    "\nMuuzaji: " + (m.muuzaji || "-") +
    "\nAsante, karibu tena.";
};

el("uza").onclick = function () {
  var ujumbe = el("ujumbeMauzo");
  var njia = el("malipo").value;
  var mteja = el("mteja").value.trim();
  var simu = el("mtejaSimu").value.trim();
  if (!kikapu.length) { ujumbe.textContent = "Kikapu ni tupu. Weka dawa kwanza."; return; }
  if (njia === "Deni" && (!mteja || !simu)) { ujumbe.textContent = "Andika jina na simu ya mteja."; return; }
  var namba = mauzoZote.length + 1;
  var saa = new Date().toTimeString().slice(0, 5);
  var jumla = 0;
  kikapu.forEach(function (k) {
    var d = k.d;
    d.idadi = Number(d.idadi) - k.idadi;
    jumla += k.idadi * d.kuuza;
    mauzoZote.push({ risiti: namba, siku: siku(), saa: saa, jina: d.jina, idadi: k.idadi,
      jumla: k.idadi * d.kuuza, faida: k.idadi * (d.kuuza - d.kununua), malipo: njia,
      mteja: njia === "Deni" ? mteja : "", muuzaji: aliyeingia.jina,
      dozi: k.dozi, maelekezo: k.maelekezo });
  });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  tunza();
  onyeshaDawa();
  if (njia === "Deni") {
    var mwisho = kikapu[kikapu.length - 1];
    var mengine = kikapu.slice(0, -1).map(function (k) { return k.d.jina + " x" + k.idadi + ", "; }).join("");
    madeniZote.push({ siku: siku(), mteja: mteja, simu: simu, dawa: mengine + mwisho.d.jina,
      idadi: mwisho.idadi, deni: jumla });
    tunzaMadeni();
  }
  kikapu = [];
  onyeshaKikapu();
  el("malipo").value = "Taslimu";
  el("mteja").value = "";
  el("mtejaSimu").value = "";
  el("mtejaBox").style.display = "none";
  jazaOrodha();
  onyeshaLeo();
  ujumbe.textContent = "✔ Imeuzwa.";
  risitiMpya.innerHTML = "";
  var p = wekaRisiti(risitiMpya, mauzoZote[mauzoZote.length - 1], namba);
  var chini = document.createElement("div");
  risitiMpya.appendChild(chini);
  kitufe(chini, "Nakili risiti", function () { nakiliAndiko(p.textContent); });
  kitufe(chini, "Ruka", function () { risitiMpya.innerHTML = ""; });
};

onyeshaRisiti = function () {
  var neno = el("tafuta").value.trim().toLowerCase();
  var mahali = el("orodhaRisiti");
  var zilizoonyeshwa = {};
  var idadiYake = 0;
  mahali.innerHTML = "";
  for (var i = mauzoZote.length - 1; i >= 0 && idadiYake < 20; i--) {
    var m = mauzoZote[i];
    var namba = nambaYaRisiti(i);
    var yote = [namba, m.jina, m.siku, m.mteja || ""].join(" ").toLowerCase();
    var sawa = /^\d+$/.test(neno) ? String(namba) === neno : yote.indexOf(neno) !== -1;
    if (!sawa || zilizoonyeshwa[namba]) { continue; }
    zilizoonyeshwa[namba] = true;
    idadiYake++;
    var p = wekaRisiti(mahali, m, namba);
    kitufe(mahali, "Nakili risiti", nakiliAndiko.bind(null, p.textContent));
  }
  if (!idadiYake) { mstari(mahali, "Hakuna risiti."); }
};
el("tafuta").oninput = onyeshaRisiti;
var fv = document.createElement("script"); fv.src = "vipya.js"; document.body.appendChild(fv);
