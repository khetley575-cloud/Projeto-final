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

// ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", () => {
  const estaEscuro = document.body.classList.toggle("dark");
  botaoTema.setAttribute("aria-pressed", String(estaEscuro));

  if (estaEscuro) {
    botaoTema.textContent = "☀️ Modo claro";
  } else {
    botaoTema.textContent = "🌙 Modo escuro";
  }
});
// FUNDO ANIMADO (chuva de código)
(function () {
  const canvas = document.getElementById("fundo-matrix");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const caracteres = "01ABCDEF{}[]<>/\\=+*#$%&".split("");
  const tamanho = 16;
  const velocidade = 0.5; // maior = mais rápido
  let colunas, gotas;

  function configurar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    colunas = Math.floor(canvas.width / tamanho);
    gotas = Array.from({ length: colunas }, () => Math.random() * -60);
    ctx.fillStyle = "rgb(5, 11, 20)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  let ultimo = 0;
  function desenhar(agora) {
    requestAnimationFrame(desenhar);
    if (agora - ultimo < 40) return; // ~25 quadros por segundo
    ultimo = agora;

    ctx.fillStyle = "rgba(5, 11, 20, 0.10)"; // rastro
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#22c55e";
    ctx.font = tamanho + "px monospace";

    for (let i = 0; i < colunas; i++) {
      const c = caracteres[Math.floor(Math.random() * caracteres.length)];
      ctx.fillText(c, i * tamanho, gotas[i] * tamanho);
      if (gotas[i] * tamanho > canvas.height && Math.random() > 0.975) gotas[i] = 0;
      gotas[i] += velocidade;
    }
  }

  configurar();
  window.addEventListener("resize", configurar);

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(desenhar);
  }
})();
