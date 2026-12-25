var mauzoZote = [];
try { mauzoZote = JSON.parse(localStorage.getItem("mauzoZote")) || []; } catch (e) {}

var uk = document.createElement("div");
uk.style.display = "none";
uk.innerHTML = '<h2>Mauzo</h2><select id="chaguaDawa" style="max-width:100%"></select>' +
  '<p id="maelezo"></p><input type="number" id="idadiUza" placeholder="Idadi ya kuuza">' +
  '<p id="jumla"></p><button id="uza">Uza</button> <button id="rudiMauzo">Rudi</button>' +
  '<p id="ujumbeMauzo"></p><div id="leo"></div>';
document.body.appendChild(uk);

function el(id) { return document.getElementById(id); }
function siku() { return new Date().toLocaleDateString("en-CA"); }

var onyeshaZamani = onyesha;
onyesha = function (ukurasa) {
  onyeshaZamani(ukurasa);
  uk.style.display = "none";
};

document.querySelector("#mkuu button").onclick = function () {
  el("mkuu").style.display = "none";
  uk.style.display = "block";
  el("ujumbeMauzo").textContent = "";
  jazaOrodha();
  onyeshaLeo();
};

function jazaOrodha() {
  var s = el("chaguaDawa");
  s.innerHTML = "";
  s.add(new Option("Chagua dawa", ""));
  dawaZote.forEach(function (d, n) { s.add(new Option(d.jina + " (" + d.idadi + ")", n)); });
  el("idadiUza").value = "";
  hesabu();
}

function chaguliwa() {
  var v = el("chaguaDawa").value;
  return v === "" ? null : dawaZote[v];
}

function hesabu() {
  var d = chaguliwa();
  var q = Number(el("idadiUza").value);
  el("maelezo").textContent = d ? "Bei: TZS " + d.kuuza + " | Zipo: " + d.idadi : "";
  el("jumla").textContent = d && q > 0 ? "JUMLA: TZS " + (q * d.kuuza).toLocaleString() : "";
}

function hatari(d) {
  var kwaJina = majina.some(function (m) { return d.jina.toLowerCase().indexOf(m.toLowerCase()) !== -1; });
  var kwaKundi = Array.from(el("kundi").options).some(function (o) {
    return o.value === d.kundi && o.dataset.zuio === "1";
  });
  return kwaJina || kwaKundi;
}

el("chaguaDawa").onchange = hesabu;
el("idadiUza").oninput = hesabu;
el("rudiMauzo").onclick = function () { onyesha("mkuu"); };

el("uza").onclick = function () {
  var d = chaguliwa();
  var q = Number(el("idadiUza").value);
  var ujumbe = el("ujumbeMauzo");
  if (!d || !Number.isInteger(q) || q <= 0) { ujumbe.textContent = "Chagua dawa na idadi sahihi."; return; }
  if (d.mwisho < siku()) { ujumbe.textContent = "⛔ Dawa hii imeisha muda. Usiuze!"; return; }
  if (q > Number(d.idadi)) { ujumbe.textContent = "Stock haitoshi."; return; }
  if (hatari(d) && !confirm("ONYO: Dawa hii hairuhusiwi DLDM. Endelea?")) { return; }
  d.idadi = Number(d.idadi) - q;
  mauzoZote.push({ siku: siku(), jina: d.jina, idadi: q, jumla: q * d.kuuza, faida: q * (d.kuuza - d.kununua) });
  try { localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote)); } catch (e) {}
  tunza();
  onyeshaDawa();
  ujumbe.textContent = "✔ Imeuzwa." + (d.idadi <= Number(d.chini) ? " ⚠️ Stock iko chini!" : "");
  jazaOrodha();
  onyeshaLeo();
};

function onyeshaLeo() {
  var leo = mauzoZote.filter(function (m) { return m.siku === siku(); });
  var jumla = 0, faida = 0;
  leo.forEach(function (m) { jumla += m.jumla; faida += m.faida; });
  el("leo").textContent = "Mauzo ya leo: TZS " + jumla.toLocaleString() + " | Faida ghafi: TZS " + faida.toLocaleString();
}