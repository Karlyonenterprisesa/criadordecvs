(function () {
  function guia() {
    if (document.getElementById("guia")) return;
    var d = document.createElement("div"); d.id = "guia"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Como usar");
    d.innerHTML = '<div><h2>Como usar</h2><ol><li>Toque em cada secção e preencha os seus dados.</li><li>Em Pré-visualizar, escolha CV ou Carta, o modelo e a cor.</li><li>No Perfil e na Carta, use “Melhorar com IA” e reveja o resultado.</li><li>Toque em Guardar PDF. Guarde também o projecto para o continuar depois.</li></ol><button type="button">Começar</button></div>';
    d.querySelector("button").onclick = function () { d.remove(); try { localStorage.setItem("guia_visto", "1"); } catch (e) {} };
    document.body.appendChild(d); d.querySelector("button").focus();
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-guia]")) guia(); });
  var visto; try { visto = localStorage.getItem("guia_visto"); } catch (e) {}
  if (!visto) guia();

  function botao(t) {
    if (t.dataset.ia) return; t.dataset.ia = "1";
    var b = document.createElement("button"), u = document.createElement("button"), s = document.createElement("p"), antes;
    b.type = u.type = "button"; b.className = u.className = "btn btn-sm"; b.textContent = "Melhorar com IA"; u.textContent = "Desfazer"; u.hidden = true; s.setAttribute("aria-live", "polite");
    function por(v) { t.value = v; t.dispatchEvent(new Event("input", { bubbles: true })); }
    b.onclick = function () {
      b.disabled = true; s.textContent = "A melhorar… o texto é enviado para um serviço externo de IA.";
      var enviado = t.value, p = document.getElementById("f_profissao");
      var prof = p ? p.value : "";
      try { prof = prof || state.personal.profissao; } catch (e) {}
      fetch("/api/ia", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ texto: enviado, profissao: prof, tipo: t.id === "cl_corpo" ? "carta" : "perfil" }) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error); return d; }); })
        .then(function (d) {
          if (!t.isConnected || t.value !== enviado) { s.textContent = "O texto mudou entretanto. Tente de novo."; return; }
          antes = enviado; por(d.texto); u.hidden = false; s.textContent = "Reveja o texto antes de usar.";
        })
        .catch(function (e) { s.textContent = e.message || "Não foi possível usar a IA."; })
        .then(function () { b.disabled = false; });
    };
    u.onclick = function () { por(antes); u.hidden = true; s.textContent = ""; };
    t.after(b, u, s);
  }
  function procurar() { document.querySelectorAll("#f_profile, #cl_corpo").forEach(botao); }
  new MutationObserver(procurar).observe(document.body, { childList: true, subtree: true });
  procurar();
})();
