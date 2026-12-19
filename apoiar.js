// botões "Copiar" da página Apoiar
document.querySelectorAll('.ap-cp').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var valor = btn.dataset.v;
    var feito = function (txt) {
      btn.textContent = txt;
      setTimeout(function () { btn.textContent = 'Copiar'; }, 2200);
    };
    if (!navigator.clipboard) return feito('Copie à mão');
    navigator.clipboard.writeText(valor).then(
      function () { feito('Copiado ✓'); },
      function () { feito('Copie à mão'); }
    );
  });
});
