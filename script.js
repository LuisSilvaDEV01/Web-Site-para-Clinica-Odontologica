document.addEventListener("DOMContentLoaded", function () {
  var formulario = document.getElementById("form-agendamento");

  if (!formulario) {
    return;
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var mensagem = document.getElementById("mensagem-sucesso");
    if (mensagem) {
      mensagem.style.display = "block";
    }

    formulario.reset();
  });
});
