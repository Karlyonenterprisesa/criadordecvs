(function () {
  function guia() {
    if (document.getElementById("guia")) return;
    var d = document.createElement("div"); d.id = "guia"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Como usar");
    var app = window.AdivPWA && window.AdivPWA.instalada();
    d.innerHTML = '<div><img class="g-logo" src="/img/logo-adivision.webp" alt="Adivision Tech"><h2>Como utilizar</h2><ol>'
      + '<li><b>Preencha os seus dados:</b> toque em cada secção (dados pessoais, perfil, formação, experiência, habilidades e idiomas).</li>'
      + '<li><b>Escolha o modelo:</b> em Pré-visualizar, escolha CV ou Carta, um modelo (Executivo, Tradicional ou Simples) e a cor.</li>'
      + '<li><b>Guarde em PDF:</b> confirme os dados e toque em Guardar PDF.</li>'
      + '<li><b>Continue depois:</b> guarde também o projecto, como cópia de segurança.</li>'
      + '</ol>' + (app ? '' : '<button type="button" data-inst>Instalar aplicação</button>') + '<button type="button" data-ok>Começar</button></div>';
    var i = d.querySelector("[data-inst]"), ok = d.querySelector("[data-ok]");
    if (i) i.onclick = function () { if (window.AdivPWA) window.AdivPWA.install(); };
    ok.onclick = function () { d.remove(); try { localStorage.setItem("guia_visto_v2", "1"); } catch (e) {} };
    document.body.appendChild(d); ok.focus();
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-guia]")) guia(); });
  var visto; try { visto = localStorage.getItem("guia_visto_v2"); } catch (e) {}
  if (!visto) guia();
})();
