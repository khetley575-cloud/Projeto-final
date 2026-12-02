function responder(opcao) {
  const resultado = document.getElementById("resultado");

  if (opcao === "Linux") {
    resultado.textContent = "✅ Parabéns! Você acertou!";
    resultado.style.color = "#22c55e"; // Verde com bom contraste no claro e no escuro
  } else {
    resultado.textContent = "❌ Não foi dessa vez. Tente novamente!";
    resultado.style.color = "#ef4444"; // Vermelho com bom contraste no claro e no escuro
  }
}
