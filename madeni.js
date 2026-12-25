var madeniZote = [];
try { madeniZote = JSON.parse(localStorage.getItem("madeniZote")) || []; } catch (e) {}
funguo.push("madeniZote");

var malipoBox = document.createElement("div");
malipoBox.innerHTML = '<p>Njia ya malipo:</p><select id="malipo"><option>Taslimu</option><option>M-Pesa</option>' +
  '<option>Mixx by Yas (Tigo Pesa)</option><option>Airtel Money</option><option>HaloPesa</option><option>Deni</option></select>' +
  '<div id="mtejaBox" style="display:none"><br><input type="text" id="mteja" placeholder="Jina la mteja"><br><br>' +
  '<input type="tel" id="mtejaSimu" placeholder="Simu ya mteja (+255...)"></div><br>';
el("uza").parentNode.insertBefore(malipoBox, el("uza"));

el("malipo").onchange = function () {
  el("mtejaBox").style.display = el("malipo").value === "Deni" ? "block" : "none";
};

function tunzaMadeni() {
  localStorage.setItem("madeniZote", JSON.stringify(madeniZote));
}

var uzaAsili = el("uza").onclick;
el("uza").onclick = function () {
  var njia = el("malipo").value;
  var mteja = el("mteja").value.trim();
  var simu = el("mtejaSimu").value.trim();
  if (njia === "Deni" && (!mteja || !simu)) { el("ujumbeMauzo").textContent = "Andika jina na simu ya mteja."; return; }
  var kabla = mauzoZote.length;
  uzaAsili();
  if (mauzoZote.length === kabla) { return; }
  var m = mauzoZote[mauzoZote.length - 1];
  m.malipo = njia;
  localStorage.setItem("mauzoZote", JSON.stringify(mauzoZote));
  if (njia === "Deni") {
    madeniZote.push({ siku: m.siku, mteja: mteja, simu: simu, dawa: m.jina, idadi: m.idadi, deni: m.jumla });
    tunzaMadeni();
  }
  el("malipo").value = "Taslimu";
  el("mteja").value = "";
  el("mtejaSimu").value = "";
  el("mtejaBox").style.display = "none";
};

var ukD = document.createElement("div");
ukD.style.display = "none";
ukD.innerHTML = '<h2>Madeni</h2><div id="orodhaMadeni"></div><button id="rudiMadeni">Rudi</button>';
document.body.appendChild(ukD);

var onyeshaMadeniAwali = onyesha;
onyesha = function (ukurasa) {
  ukD.style.display = "none";
  onyeshaMadeniAwali(ukurasa);
};

var kitufeMadeni = document.createElement("button");
kitufeMadeni.textContent = "Madeni";
var kitufeToka = el("mkuu").querySelector('[onclick="toka()"]');
el("mkuu").insertBefore(kitufeMadeni, kitufeToka);
el("mkuu").insertBefore(document.createElement("br"), kitufeToka);
el("mkuu").insertBefore(document.createElement("br"), kitufeToka);

kitufeMadeni.onclick = function () {
  el("mkuu").style.display = "none";
  ukD.style.display = "block";
  onyeshaMadeni();
};

function kitufe(mahali, jina, kazi) {
  var b = document.createElement("button");
  b.textContent = jina;
  b.onclick = kazi;
  mahali.appendChild(b);
}

function nakiliUkumbusho(d) {
  var t = document.createElement("textarea");
  t.value = "Habari " + d.mteja + ", unakumbushwa deni la TZS " + d.deni.toLocaleString() +
    " la tarehe " + d.siku + " kutoka " + akaunti.duka + ". Simu: " + akaunti.simu + ". Asante.";
  document.body.appendChild(t);
  t.select();
  document.execCommand("copy");
  t.remove();
  alert("Ujumbe umenakiliwa. Bandika kwenye SMS au WhatsApp ya " + d.simu);
}

function onyeshaMadeni() {
  var mahali = el("orodhaMadeni");
  var jumla = 0;
  mahali.innerHTML = "";
  madeniZote.forEach(function (d) {
    if (d.deni <= 0) { return; }
    jumla += d.deni;
    var p = mstari(mahali, d.siku + " | " + d.mteja + " (" + d.simu + ") | " + d.dawa + " x" + d.idadi +
      " | Deni: TZS " + d.deni.toLocaleString() + " ");
    kitufe(p, "Lipa", function () {
      var kiasi = Number(prompt("Amelipa TZS ngapi?"));
      if (!(kiasi > 0) || kiasi > d.deni) { alert("Kiasi si sahihi."); return; }
      d.deni -= kiasi;
      tunzaMadeni();
      onyeshaMadeni();
    });
    kitufe(p, "Kumbusha", function () { nakiliUkumbusho(d); });
  });
  mstari(mahali, "Jumla ya madeni: TZS " + jumla.toLocaleString());
}

el("rudiMadeni").onclick = function () { onyesha("mkuu"); };

var rejeshaAsili = el("rejesha").onclick;
el("rejesha").onclick = function () {
  try {
    var data = JSON.parse(el("sandukuNakala").value);
    if (data && data.mfumo === "DLDM" && !data.madeniZote) {
      data.madeniZote = [];
      el("sandukuNakala").value = JSON.stringify(data);
    }
  } catch (e) {}
  rejeshaAsili();
};