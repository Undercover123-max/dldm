onyeshaChati = function () {
  var siku7 = [], miezi = [], leo = new Date();
  for (var i = 6; i >= 0; i--) {
    var d = new Date();
    d.setDate(d.getDate() - i);
    siku7.push(d.toLocaleDateString("en-CA"));
  }
  for (var j = 5; j >= 0; j--) {
    miezi.push(new Date(leo.getFullYear(), leo.getMonth() - j, 1).toLocaleDateString("en-CA").slice(0, 7));
  }
  function data(vipindi, hesabu, rangi) {
    return vipindi.map(function (k) { return { jina: k, kiasi: hesabu(k), rangi: rangi }; });
  }
  function mauzo(k) { return jumlisha(mauzoZote, k, "jumla"); }
  function faida(k) { return Math.max(0, faidaHalisi(k)); }
  function hasara(k) { return Math.max(0, -faidaHalisi(k)); }
  var a = el("chatiSiku"), b = el("chatiMiezi");
  a.innerHTML = "";
  b.innerHTML = "";
  chora(a, "Mauzo: siku 7", data(siku7, mauzo, "#1565c0"));
  chora(a, "Faida: siku 7", data(siku7, faida, "green"));
  chora(a, "Hasara: siku 7", data(siku7, hasara, "red"));
  chora(b, "Mauzo: miezi 6", data(miezi, mauzo, "#1565c0"));
  chora(b, "Faida: miezi 6", data(miezi, faida, "green"));
  chora(b, "Hasara: miezi 6", data(miezi, hasara, "red"));
};

function paneliYaKutuma(andiko, simu) {
  var p = document.createElement("div");
  p.style.cssText = "position:fixed;left:0;right:0;bottom:0;background:#eee;border-top:3px solid #333;padding:14px;font-size:18px";
  p.innerHTML = '<p>Namba ya mteja:</p><input type="tel" id="tNamba" placeholder="0712345678">' +
    '<p><a id="tWa" target="_blank">📲 Tuma kwa WhatsApp</a></p><p><a id="tSms">✉️ Tuma kwa SMS</a></p>' +
    '<button id="tFunga">Funga</button>';
  document.body.appendChild(p);
  function panga() {
    var n = el("tNamba").value.replace(/\D/g, "");
    if (n.charAt(0) === "0") { n = "255" + n.slice(1); }
    var ujumbe = encodeURIComponent(andiko);
    if (n.length === 12) {
      el("tWa").href = "https://wa.me/" + n + "?text=" + ujumbe;
      el("tSms").href = "sms:+" + n + "?body=" + ujumbe;
    } else {
      el("tWa").removeAttribute("href");
      el("tSms").removeAttribute("href");
    }
  }
  el("tNamba").value = simu || "";
  el("tNamba").oninput = panga;
  el("tFunga").onclick = function () { p.remove(); };
  panga();
}

nakiliAndiko = function (andiko) {
  nakiliTu(andiko);
  paneliYaKutuma(andiko, "");
};

nakiliUkumbusho = function (d) {
  var andiko = "Habari " + d.mteja + ", unakumbushwa deni la TZS " + d.deni.toLocaleString() +
    " la tarehe " + d.siku + " kutoka " + akaunti.duka + ". Simu: " + akaunti.simu + ". Asante.";
  paneliYaKutuma(andiko, d.simu);
};
if ("serviceWorker" in navigator) { navigator.serviceWorker.register("sw.js"); }
var faili = document.createElement("script"); faili.src = "maboresho.js"; document.body.appendChild(faili);
