var majina = [];
try { majina = JSON.parse(localStorage.getItem("majinaOnyo")) || []; } catch (e) {}

var eneo = document.createElement("div");
eneo.innerHTML = '<h3>Admin: Onyo kwa jina la dawa</h3>' +
  '<input type="text" id="jinaOnyo" placeholder="Andika jina hapa"> ' +
  '<button id="wekaOnyo">Weka Onyo</button><div id="majinaYote"></div>';
document.getElementById("dawa").appendChild(eneo);

var sandukuJina = document.querySelector('#dawa input[placeholder="Jina la dawa"]');
var kundiImezuiwa = imezuiwa;

imezuiwa = function () {
  var andiko = sandukuJina.value.toLowerCase();
  var limo = majina.some(function (m) { return andiko.indexOf(m.toLowerCase()) !== -1; });
  return limo || kundiImezuiwa();
};

sandukuJina.oninput = function () { kagua(); };

function tunzaMajina() {
  try { localStorage.setItem("majinaOnyo", JSON.stringify(majina)); } catch (e) {}
}

function onyeshaMajina() {
  var mahali = document.getElementById("majinaYote");
  mahali.innerHTML = "";
  majina.forEach(function (m, n) {
    var p = document.createElement("p");
    p.textContent = m + " ";
    var ondoa = document.createElement("button");
    ondoa.textContent = "Ondoa";
    ondoa.onclick = function () {
      if (confirm("Ondoa onyo la " + m + "?")) {
        majina.splice(n, 1); tunzaMajina(); onyeshaMajina(); kagua();
      }
    };
    p.appendChild(ondoa);
    mahali.appendChild(p);
  });
}

document.getElementById("wekaOnyo").onclick = function () {
  var jina = document.getElementById("jinaOnyo").value.trim();
  if (jina === "") { alert("Andika jina la dawa."); return; }
  majina.push(jina);
  tunzaMajina();
  document.getElementById("jinaOnyo").value = "";
  onyeshaMajina();
  kagua();
};

onyeshaMajina();