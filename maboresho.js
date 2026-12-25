if (navigator.storage && navigator.storage.persist) { navigator.storage.persist(); }

var sehemuDozi = document.createElement("div");
sehemuDozi.innerHTML = '<p>Kwenye risiti (si lazima):</p>' +
  '<input type="text" id="dozi" placeholder="Dozi: vidonge 2 mara 3, siku 5" style="width:100%"><br><br>' +
  '<select id="chaguoM"><option value="">Chagua maelekezo</option><option>Tumia dakika 30 kabla ya chakula</option>' +
  '<option>Tumia baada ya chakula</option><option>Tumia wakati wa kulala</option><option>Maliza dozi yote</option></select><br><br>' +
  '<input type="text" id="maelekezo" placeholder="Maelezo mengine" style="width:100%"><br><br>';
el("uza").parentNode.insertBefore(sehemuDozi, el("uza"));

el("chaguoM").onchange = function () {
  var c = el("chaguoM").value;
  if (c) { el("maelekezo").value = (el("maelekezo").value ? el("maelekezo").value + ". " : "") + c; }
  el("chaguoM").value = "";
};

var risitiAsili = andikoLaRisiti;
andikoLaRisiti = function (m, namba) {
  var ziada = (m.dozi ? "\nDozi: " + m.dozi : "") + (m.maelekezo ? "\nMaelekezo: " + m.maelekezo : "");
  return risitiAsili(m, namba).replace("\nAsante, karibu tena.", function () { return ziada + "\nAsante, karibu tena."; });
};

var uzaDoziKabla = el("uza").onclick;
el("uza").onclick = function () {
  var n = mauzoZote.length;
  var dozi = el("dozi").value.trim();
  var maelekezo = el("maelekezo").value.trim();
  uzaDoziKabla();
  if (mauzoZote.length === n) { return; }
  var m = mauzoZote[mauzoZote.length - 1];
  m.dozi = dozi;
  m.maelekezo = maelekezo;
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  var p = risitiMpya.querySelector("p");
  if (p) { p.textContent = andikoLaRisiti(m, mauzoZote.length); }
  el("dozi").value = "";
  el("maelekezo").value = "";
};

var wasifu = document.createElement("div");
wasifu.innerHTML = '<h3>Taarifa zangu</h3><div id="pDukaBox">Jina la duka:<br><input type="text" id="pDuka"><br><br></div>' +
  'Jina la mtumiaji:<br><input type="text" id="pJina" autocapitalize="none"><br><br>' +
  'Namba ya simu:<br><input type="tel" id="pSimu"><br><br>' +
  '<input type="password" id="pMpya" placeholder="Neno jipya la siri (si lazima)"><br><br>' +
  '<input type="password" id="pSasa" placeholder="Neno la siri la SASA"><br><br>' +
  '<button id="pHifadhi">Hifadhi Mabadiliko</button>';
el("mkuu").appendChild(wasifu);

function mimi() {
  if (aliyeingia.mwenye) { return akaunti; }
  return wauzaji.find(function (w) { return w.jina === aliyeingia.jina; });
}

function jazaWasifu() {
  var u = mimi();
  el("pDukaBox").style.display = aliyeingia.mwenye ? "" : "none";
  el("pDuka").value = akaunti.duka;
  el("pJina").value = u.jina;
  el("pSimu").value = u.simu || "";
  el("pMpya").value = "";
  el("pSasa").value = "";
}

el("pHifadhi").onclick = function () {
  var u = mimi();
  var jina = el("pJina").value.trim();
  var simu = el("pSimu").value.trim();
  var mpya = el("pMpya").value;
  var duka = el("pDuka").value.trim();
  if (fupisha(el("pSasa").value) !== u.siri) { alert("Neno la siri la sasa si sahihi."); return; }
  if (!jina || (aliyeingia.mwenye && (!duka || !simu))) { alert("Jaza sehemu zinazohitajika."); return; }
  if (mpya && mpya.length < 6) { alert("Neno jipya liwe angalau herufi 6."); return; }
  var wengine = wauzaji.concat([akaunti]).filter(function (x) { return x !== u; });
  if (wengine.some(function (x) { return x.jina === jina; })) { alert("Jina hili tayari lipo."); return; }
  var zamani = u.jina;
  u.jina = jina;
  u.simu = simu;
  if (mpya) { u.siri = fupisha(mpya); }
  mauzoZote.forEach(function (m) { if (m.muuzaji === zamani) { m.muuzaji = jina; } });
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  aliyeingia.jina = jina;
  if (aliyeingia.mwenye) {
    akaunti.duka = duka;
    tunzaAkaunti();
    wekaJinaLaDuka();
  } else {
    tunzaWauzaji();
  }
  alert("Mabadiliko yamehifadhiwa.");
  onyesha("mkuu");
};

var onyeshaPAwali = onyesha;
onyesha = function (ukurasa) {
  onyeshaPAwali(ukurasa);
  if (ukurasa === "mkuu") { jazaWasifu(); }
};
var fk = document.createElement("script"); fk.src = "kikapu.js"; document.body.appendChild(fk);
