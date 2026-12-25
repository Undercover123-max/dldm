var sehemuTahadhari = document.createElement("div");
el("mkuu").appendChild(sehemuTahadhari);

function onyeshaTahadhari() {
  var mpaka = new Date();
  mpaka.setDate(mpaka.getDate() + 90);
  var miezi3 = mpaka.toLocaleDateString("en-CA");
  sehemuTahadhari.innerHTML = "<h3>Tahadhari</h3>";
  var idadiYake = 0;

  function weka(andiko, rangi) {
    var p = mstari(sehemuTahadhari, andiko);
    p.style.color = rangi;
    idadiYake++;
  }

  dawaZote.forEach(function (d) {
    if (d.mwisho < siku()) {
      weka("🔴 IMEISHA MUDA: " + d.jina + " (" + d.mwisho + ")", "red");
    } else if (d.mwisho <= miezi3) {
      weka("🟠 Inakaribia kuisha: " + d.jina + " (" + d.mwisho + ")", "#c46200");
    }
    if (Number(d.idadi) <= Number(d.chini)) {
      weka("📦 Stock iko chini: " + d.jina + " (zimebaki " + d.idadi + ")", "blue");
    }
  });

  if (idadiYake === 0) { mstari(sehemuTahadhari, "✔ Hakuna tahadhari."); }
}

var onyeshaAwali = onyesha;
onyesha = function (ukurasa) {
  onyeshaAwali(ukurasa);
  if (ukurasa === "mkuu") { onyeshaTahadhari(); }
};