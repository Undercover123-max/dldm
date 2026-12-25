var funguo = ["dawaZote", "mauzoZote", "matumiziZote", "hasaraZote", "makundiMapya", "majinaOnyo"];

var sehemuNakala = document.createElement("div");
sehemuNakala.innerHTML = '<h3>Backup</h3><button id="tengeneza">Tengeneza Backup</button> ' +
  '<button id="rejesha">Rejesha</button><br><br>' +
  '<textarea id="sandukuNakala" rows="5" style="width:100%"></textarea>' +
  '<p id="ujumbeNakala"></p><button id="futaZote">Futa taarifa zote</button>';
el("mkuu").appendChild(sehemuNakala);

el("tengeneza").onclick = function () {
  var data = { mfumo: "DLDM", siku: siku() };
  funguo.forEach(function (k) { data[k] = JSON.parse(localStorage.getItem(k) || "[]"); });
  el("sandukuNakala").value = JSON.stringify(data);
  el("sandukuNakala").select();
  var imenakiliwa = document.execCommand("copy");
  el("ujumbeNakala").textContent = imenakiliwa ? "✔ Backup imenakiliwa. Ibandike kwenye Gmail." : "Nakili maandishi yote ya kisanduku.";
};

el("rejesha").onclick = function () {
  var data;
  try { data = JSON.parse(el("sandukuNakala").value); } catch (e) { data = null; }
  if (!data || data.mfumo !== "DLDM" || !funguo.every(function (k) { return Array.isArray(data[k]); })) {
    el("ujumbeNakala").textContent = "Backup si sahihi au haijakamilika.";
    return;
  }
  if (!confirm("Rejesha backup ya tarehe " + data.siku + "? Taarifa za sasa zitabadilishwa.")) { return; }
  funguo.forEach(function (k) { localStorage.setItem(k, JSON.stringify(data[k])); });
  location.reload();
};

el("futaZote").onclick = function () {
  if (!confirm("Futa TAARIFA ZOTE?")) { return; }
  if (!confirm("Una uhakika? Haziwezi kurudi bila backup.")) { return; }
  funguo.forEach(function (k) { localStorage.removeItem(k); });
  location.reload();
};
