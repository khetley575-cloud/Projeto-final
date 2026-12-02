// QUIZ INTERATIVO
function responder(opcao) {
  const resultado = document.getElementById("resultado");

  if (opcao === "Linux") {
    resultado.textContent = "✅ Parabéns! Você acertou — o Linux é amplamente conhecido pelo seu código aberto.";
    resultado.style.color = "#16a34a";
  } else {
    resultado.textContent = "❌ Não foi dessa vez. Tente novamente!";
    resultado.style.color = "#dc2626";
  }
}

// ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    botaoTema.textContent = "☀️ Modo claro";
  } else {
    botaoTema.textContent = "🌙 Modo escuro";
  }
});
