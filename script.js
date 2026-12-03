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

// CHUVA DE NÚMEROS / CARACTERES NO MODO ESCURO
const canvas = document.getElementById("bg-chuva-digital");
const ctx = canvas ? canvas.getContext("2d") : null;
const caracteres = "0101010123456789ABCDEF<>/{}[]$#@";
const tamanhoFonte = 15;

let colunas = 0;
let gotas = [];
let animacaoId = null;

function configurarCanvas() {
  if (!canvas || !ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  colunas = Math.floor(canvas.width / tamanhoFonte);
  gotas = Array.from({ length: colunas }, () => Math.random() * -40);
}

function desenharChuva() {
  if (!canvas || !ctx || !document.body.classList.contains("dark")) return;

  // Rastro suave para os números irem sumindo ao descer
  ctx.fillStyle = "rgba(5, 10, 7, 0.14)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `700 ${tamanhoFonte}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

  for (let i = 0; i < gotas.length; i++) {
    const texto = caracteres[Math.floor(Math.random() * caracteres.length)];
    const x = i * tamanhoFonte;
    const y = gotas[i] * tamanhoFonte;

    // Cabeça mais clara/brilhante e corpo em verde digital
    ctx.fillStyle = i % 7 === 0 ? "rgba(187, 247, 208, 0.85)" : "rgba(74, 222, 128, 0.52)";
    ctx.fillText(texto, x, y);

    if (y > canvas.height && Math.random() > 0.972) {
      gotas[i] = 0;
    }

    gotas[i] += 0.65 + (i % 4) * 0.18;
  }

  animacaoId = requestAnimationFrame(desenharChuva);
}

function iniciarChuva() {
  if (!canvas || !ctx || animacaoId !== null) return;
  configurarCanvas();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  desenharChuva();
}

function pararChuva() {
  if (animacaoId !== null) {
    cancelAnimationFrame(animacaoId);
    animacaoId = null;
  }
  if (canvas && ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

window.addEventListener("resize", () => {
  if (document.body.classList.contains("dark")) {
    configurarCanvas();
  }
});

// ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", () => {
  const estaEscuro = document.body.classList.toggle("dark");
  botaoTema.setAttribute("aria-pressed", String(estaEscuro));

  if (estaEscuro) {
    botaoTema.textContent = "☀️ Modo claro";
    iniciarChuva();
  } else {
    botaoTema.textContent = "🌙 Modo escuro";
    pararChuva();
  }
});
