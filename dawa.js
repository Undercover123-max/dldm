var dawaZote = [];
try { dawaZote = JSON.parse(localStorage.getItem("dawaZote")) || []; } catch (e) {}

var orodha = document.createElement("div");
document.getElementById("dawa").appendChild(orodha);

function sanduku(mwanzo) {
  return document.querySelector('#dawa input[placeholder^="' + mwanzo + '"]');
}

function hifadhi() {
  var taarifa = document.getElementById("taarifa");
  var aina = document.querySelectorAll("#dawa select")[1];
  var d = {
    jina: sanduku("Jina la dawa").value.trim(),
    kundi: document.getElementById("kundi").value,
    aina: aina.selectedIndex > 0 ? aina.value : "",
    kipimo: sanduku("Kipimo").value.trim(),
    kununua: sanduku("Bei ya kununua").value,
    kuuza: sanduku("Bei ya kuuza").value,
    idadi: sanduku("Idadi").value,
    chini: sanduku("Kiwango").value,
    mwisho: document.querySelector('#dawa input[type="date"]').value
  };
  for (var k in d) {
    if (d[k] === "") { taarifa.textContent = "Jaza sehemu zote."; return; }
  }
  if (imezuiwa() && !document.getElementById("kubali").checked) {
    taarifa.textContent = "Thibitisha onyo kwanza."; return;
  }
  dawaZote.push(d);
  if (!tunza()) { taarifa.textContent = "Imeshindikana kuhifadhi."; return; }
  document.querySelectorAll("#dawa input").forEach(function (i) {
    if (i.type === "checkbox") { i.checked = false; } else { i.value = ""; }
  });
  document.getElementById("kundi").selectedIndex = 0;
  aina.selectedIndex = 0;
  kagua();
  taarifa.textContent = "✔ Dawa imehifadhiwa.";
  onyeshaDawa();
}

function tunza() {
  try { localStorage.setItem("dawaZote", JSON.stringify(dawaZote)); return true; }
  catch (e) { return false; }
}

function onyeshaDawa() {
  orodha.innerHTML = "<h3>Dawa zilizohifadhiwa</h3>";
  dawaZote.forEach(function (d, n) {
    var p = document.createElement("p");
    p.textContent = d.jina + " | " + d.aina + " | Idadi: " + d.idadi + " | TZS " + d.kuuza + " ";
    var futa = document.createElement("button");
    futa.textContent = "Futa";
    futa.onclick = function () {
      if (confirm("Futa " + d.jina + "?")) { dawaZote.splice(n, 1); tunza(); onyeshaDawa(); }
    };
    p.appendChild(futa);
    orodha.appendChild(p);
  });
}

onyeshaDawa();