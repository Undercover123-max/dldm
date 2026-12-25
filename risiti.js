function andikoLaRisiti(m, namba) {
  return akaunti.duka + "\nSimu: " + akaunti.simu +
    "\nRisiti Na. " + namba +
    "\nTarehe: " + m.siku + " " + (m.saa || "") +
    "\n----------------" +
    "\n" + m.jina + " x" + m.idadi + " @ " + (m.jumla / m.idadi).toLocaleString() +
    "\nJUMLA: TZS " + m.jumla.toLocaleString() +
    "\nMalipo: " + (m.malipo || "Taslimu") + (m.mteja ? " (" + m.mteja + ")" : "") +
    "\nMuuzaji: " + (m.muuzaji || "-") +
    "\nAsante, karibu tena.";
}

function nakiliAndiko(andiko) {
  var t = document.createElement("textarea");
  t.value = andiko;
  document.body.appendChild(t);
  t.select();
  document.execCommand("copy");
  t.remove();
  alert("Risiti imenakiliwa. Bandika kwenye SMS au WhatsApp.");
}

function wekaRisiti(mahali, m, namba) {
  var p = mstari(mahali, andikoLaRisiti(m, namba));
  p.style.whiteSpace = "pre-line";
  p.style.border = "1px dashed gray";
  p.style.padding = "8px";
  return p;
}

var risitiMpya = document.createElement("div");
el("leo").parentNode.insertBefore(risitiMpya, el("leo"));

var uzaRisitiKabla = el("uza").onclick;
el("uza").onclick = function () {
  var n = mauzoZote.length;
  var mteja = el("mteja").value.trim();
  risitiMpya.innerHTML = "";
  uzaRisitiKabla();
  if (mauzoZote.length === n) { return; }
  var m = mauzoZote[mauzoZote.length - 1];
  m.saa = new Date().toTimeString().slice(0, 5);
  if (m.malipo === "Deni") { m.mteja = mteja; }
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  var p = wekaRisiti(risitiMpya, m, mauzoZote.length);
  var chini = document.createElement("div");
  risitiMpya.appendChild(chini);
  kitufe(chini, "Nakili risiti", function () { nakiliAndiko(p.textContent); });
  kitufe(chini, "Ruka", function () { risitiMpya.innerHTML = ""; });
};

var ukR = document.createElement("div");
ukR.style.display = "none";
ukR.innerHTML = '<h2>Risiti</h2><input type="text" id="tafuta" placeholder="Namba, dawa, tarehe au mteja">' +
  '<div id="orodhaRisiti"></div><button id="rudiRisiti">Rudi</button>';
document.body.appendChild(ukR);

function onyeshaRisiti() {
  var neno = el("tafuta").value.trim().toLowerCase();
  var mahali = el("orodhaRisiti");
  mahali.innerHTML = "";
  var zilizopatikana = 0;
  for (var i = mauzoZote.length - 1; i >= 0 && zilizopatikana < 20; i--) {
    var m = mauzoZote[i];
    var yote = [i + 1, m.jina, m.siku, m.mteja || ""].join(" ").toLowerCase();
    var sawa = /^\d+$/.test(neno) ? String(i + 1) === neno : yote.indexOf(neno) !== -1;
    if (!sawa) { continue; }
    zilizopatikana++;
    var p = wekaRisiti(mahali, m, i + 1);
    kitufe(mahali, "Nakili risiti", nakiliAndiko.bind(null, p.textContent));
  }
  if (zilizopatikana === 0) { mstari(mahali, "Hakuna risiti."); }
}

var kitufeRisiti = document.createElement("button");
kitufeRisiti.textContent = "Risiti";
var tokaBtn = el("mkuu").querySelector('[onclick="toka()"]');
el("mkuu").insertBefore(kitufeRisiti, tokaBtn);
el("mkuu").insertBefore(document.createElement("br"), tokaBtn);
el("mkuu").insertBefore(document.createElement("br"), tokaBtn);

kitufeRisiti.onclick = function () {
  el("mkuu").style.display = "none";
  ukR.style.display = "block";
  el("tafuta").value = "";
  onyeshaRisiti();
};

el("tafuta").oninput = onyeshaRisiti;
el("rudiRisiti").onclick = function () { onyesha("mkuu"); };

var onyeshaRAwali = onyesha;
onyesha = function (ukurasa) {
  ukR.style.display = "none";
  risitiMpya.innerHTML = "";
  onyeshaRAwali(ukurasa);
};