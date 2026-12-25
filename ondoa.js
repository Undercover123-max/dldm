var hasaraZote = [];
try { hasaraZote = JSON.parse(localStorage.getItem("hasaraZote")) || []; } catch (e) {}

var sehemuHasara = document.createElement("div");
sehemuHasara.innerHTML = '<h3>Dawa zilizoisha muda</h3>' +
  '<button id="ondoaZilizoisha">Ondoa zilizoisha muda</button><div id="orodhaHasara"></div>';
document.getElementById("dawa").appendChild(sehemuHasara);

function onyeshaHasara() {
  var mahali = el("orodhaHasara");
  var jumla = 0;
  mahali.innerHTML = "";
  hasaraZote.forEach(function (h) {
    jumla += h.thamani;
    var p = document.createElement("p");
    p.textContent = h.siku + " | " + h.jina + " | Idadi: " + h.idadi + " | Hasara TZS " + h.thamani.toLocaleString();
    mahali.appendChild(p);
  });
  var mwisho = document.createElement("p");
  mwisho.textContent = "Jumla ya hasara: TZS " + jumla.toLocaleString();
  mahali.appendChild(mwisho);
}

el("ondoaZilizoisha").onclick = function () {
  var zilizoisha = dawaZote.filter(function (d) { return d.mwisho < siku(); });
  if (zilizoisha.length === 0) { alert("Hakuna dawa iliyoisha muda."); return; }
  var majinaYake = zilizoisha.map(function (d) { return d.jina + " (" + d.idadi + ")"; }).join(", ");
  if (!confirm("Ondoa: " + majinaYake + "?")) { return; }
  zilizoisha.forEach(function (d) {
    if (Number(d.idadi) > 0) {
      hasaraZote.push({ siku: siku(), jina: d.jina, idadi: Number(d.idadi), thamani: d.idadi * d.kununua });
    }
    dawaZote.splice(dawaZote.indexOf(d), 1);
  });
  try { localStorage.setItem("hasaraZote", JSON.stringify(hasaraZote)); } catch (e) {}
  tunza();
  onyeshaDawa();
  onyeshaHasara();
};

onyeshaHasara();