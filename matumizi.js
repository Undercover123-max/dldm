var matumiziZote = [];
try { matumiziZote = JSON.parse(localStorage.getItem("matumiziZote")) || []; } catch (e) {}

var ukM = document.createElement("div");
ukM.style.display = "none";
ukM.innerHTML = '<h2>Matumizi</h2><select id="ainaGharama"><option>Kodi</option><option>Umeme</option>' +
  '<option>Maji</option><option>Mshahara</option><option>Usafiri</option><option>Leseni na ushuru</option>' +
  '<option>Nyingine</option></select><br><br><input type="number" id="kiasiGharama" placeholder="Kiasi (TZS)"><br><br>' +
  '<input type="text" id="maelezoGharama" placeholder="Maelezo (si lazima)"><br><br>' +
  '<button id="wekaGharama">Hifadhi Matumizi</button> <button id="rudiGharama">Rudi</button>' +
  '<div id="ripoti"></div><div id="orodhaGharama"></div>';
document.body.appendChild(ukM);

var onyeshaKabla = onyesha;
onyesha = function (ukurasa) {
  onyeshaKabla(ukurasa);
  ukM.style.display = "none";
};

document.querySelectorAll("#mkuu button")[2].onclick = function () {
  el("mkuu").style.display = "none";
  ukM.style.display = "block";
  onyeshaGharama();
};

function tunzaGharama() {
  try { localStorage.setItem("matumiziZote", JSON.stringify(matumiziZote)); } catch (e) {}
}

function jumlisha(orodha, mwanzo, sehemu) {
  return orodha.reduce(function (s, x) {
    return x.siku.indexOf(mwanzo) === 0 ? s + Number(x[sehemu]) : s;
  }, 0);
}

function mstari(mahali, andiko) {
  var p = document.createElement("p");
  p.textContent = andiko;
  mahali.appendChild(p);
  return p;
}

function ripotiYa(jina, mwanzo) {
  var ghafi = jumlisha(mauzoZote, mwanzo, "faida");
  var gharama = jumlisha(matumiziZote, mwanzo, "kiasi");
  var zilizoisha = jumlisha(hasaraZote, mwanzo, "thamani");
  var halisi = ghafi - gharama - zilizoisha;
  var r = el("ripoti");
  mstari(r, jina + ": Faida ghafi " + ghafi.toLocaleString() + " | Matumizi " + gharama.toLocaleString() +
    " | Zilizoisha " + zilizoisha.toLocaleString());
  var p = mstari(r, (halisi < 0 ? "HASARA: TZS " : "FAIDA HALISI: TZS ") + Math.abs(halisi).toLocaleString());
  p.style.color = halisi < 0 ? "red" : "green";
  p.style.fontWeight = "bold";
}

function onyeshaGharama() {
  el("ripoti").innerHTML = "";
  ripotiYa("LEO", siku());
  ripotiYa("MWEZI HUU", siku().slice(0, 7));
  var mahali = el("orodhaGharama");
  mahali.innerHTML = "<h3>Matumizi yaliyoandikwa</h3>";
  matumiziZote.forEach(function (m, n) {
    var p = mstari(mahali, m.siku + " | " + m.aina + " | TZS " + m.kiasi + " " + m.maelezo + " ");
    var futa = document.createElement("button");
    futa.textContent = "Futa";
    futa.onclick = function () {
      if (confirm("Futa matumizi haya?")) { matumiziZote.splice(n, 1); tunzaGharama(); onyeshaGharama(); }
    };
    p.appendChild(futa);
  });
}

el("wekaGharama").onclick = function () {
  var kiasi = Number(el("kiasiGharama").value);
  if (!(kiasi > 0)) { alert("Andika kiasi sahihi."); return; }
  matumiziZote.push({ siku: siku(), aina: el("ainaGharama").value, kiasi: kiasi, maelezo: el("maelezoGharama").value.trim() });
  tunzaGharama();
  el("kiasiGharama").value = "";
  el("maelezoGharama").value = "";
  onyeshaGharama();
};

el("rudiGharama").onclick = function () { onyesha("mkuu"); };