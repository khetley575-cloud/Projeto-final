// QUIZ INTERATIVO
const botoesQuiz = document.querySelectorAll(".opcoes-quiz button");
const resultado = document.getElementById("resultado");

botoesQuiz.forEach((botao) => {
  botao.addEventListener("click", () => {
    const opcao = botao.textContent.trim();
    const estaEscuro = document.body.classList.contains("dark");

    if (opcao === "Linux") {
      resultado.textContent = "✅ Parabéns! Você acertou — o Linux é amplamente conhecido pelo seu código aberto.";
      resultado.style.color = estaEscuro ? "#4ade80" : "#16a34a";
    } else {
      resultado.textContent = `❌ "${opcao}" não é a resposta correta. Tente novamente!`;
      resultado.style.color = estaEscuro ? "#f87171" : "#dc2626";
    }
  });
});

// LETRAS / SÍMBOLOS SE MEXENDO NO MODO ESCURO
const containerLetras = document.getElementById("bg-letras-escuro");
const tokensSO = ["0", "1", "OS", "CPU", "RAM", "I/O", "PID", "SYS", "K", "S", "O", "X", "Z"];

function criarLetrasModoEscuro(quantidade = 28) {
  if (!containerLetras || containerLetras.childElementCount > 0) return;

  const fragmento = document.createDocumentFragment();

  for (let i = 0; i < quantidade; i++) {
    const span = document.createElement("span");
    span.className = "letra-flutuante";
    span.textContent = tokensSO[i % tokensSO.length];

    const left = (i * 19 + ((i * 37) % 29)) % 96;
    const top = (i * 23 + ((i * 41) % 31)) % 94;
    const tamanho = 14 + (i % 4) * 5;
    const duracao = 11 + (i % 7) * 2.5;
    const atraso = -(i % 8) * 1.4;
    const dx = (i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 4);
    const dy = -16 - (i % 4) * 6;
    const dyFim = -30 - (i % 5) * 7;

    span.style.left = `${left}%`;
    span.style.top = `${top}%`;
    span.style.fontSize = `${tamanho}px`;
    span.style.setProperty("--duracao", `${duracao}s`);
    span.style.setProperty("--atraso", `${atraso}s`);
    span.style.setProperty("--dx", `${dx}px`);
    span.style.setProperty("--dy", `${dy}px`);
    span.style.setProperty("--dy-fim", `${dyFim}px`);

    fragmento.appendChild(span);
  }

  containerLetras.appendChild(fragmento);
}

// ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", () => {
  const estaEscuro = document.body.classList.toggle("dark");
  botaoTema.setAttribute("aria-pressed", String(estaEscuro));

  if (estaEscuro) {
    criarLetrasModoEscuro();
    botaoTema.textContent = "☀️ Modo claro";
  } else {
    botaoTema.textContent = "🌙 Modo escuro";
  }
});
