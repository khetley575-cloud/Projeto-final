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

// LETRAS / SÍMBOLOS BEM VISÍVEIS E EM CAMADAS NO MODO ESCURO
const containerLetras = document.getElementById("bg-letras-escuro");
const tokensSO = ["0", "1", "OS", "CPU", "RAM", "I/O", "PID", "SYS", "K", "S", "O", "X", "Z"];

function criarLetrasModoEscuro(quantidade = 36) {
  if (!containerLetras || containerLetras.childElementCount > 0) return;

  const fragmento = document.createDocumentFragment();

  for (let i = 0; i < quantidade; i++) {
    const span = document.createElement("span");
    span.className = "letra-flutuante";
    span.textContent = tokensSO[i % tokensSO.length];

    // Distribuição espalhada pela viewport com camadas de profundidade
    const left = (i * 17 + ((i * 31) % 27)) % 95;
    const top = (i * 21 + ((i * 29) % 25)) % 92;
    const camadaDestaque = i % 3 === 0;
    const tamanho = camadaDestaque ? 22 + (i % 3) * 6 : 15 + (i % 3) * 4;
    const opacidade = camadaDestaque ? 0.56 : 0.28;
    const brilho = camadaDestaque ? 0.65 : 0.25;
    const duracao = 9 + (i % 6) * 2;
    const atraso = -(i % 7) * 1.3;
    const dx = (i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 6);
    const dy = -22 - (i % 4) * 8;
    const dyFim = -42 - (i % 5) * 9;

    span.style.left = `${left}%`;
    span.style.top = `${top}%`;
    span.style.fontSize = `${tamanho}px`;
    span.style.setProperty("--opacidade", String(opacidade));
    span.style.setProperty("--brilho", String(brilho));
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
