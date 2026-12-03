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

// ONDAS DE CPU / FLUXO NO MODO ESCURO
const containerOndas = document.getElementById("bg-ondas-cpu");

function criarOndasCPU() {
  if (!containerOndas || containerOndas.childElementCount > 0) return;

  const configuracoes = [
    { classe: "onda-1", duracao: "13s", atraso: "0s" },
    { classe: "onda-2", duracao: "16s", atraso: "-4s" },
    { classe: "onda-3", duracao: "18s", atraso: "-8s" }
  ];

  const fragmento = document.createDocumentFragment();

  configuracoes.forEach((cfg) => {
    const onda = document.createElement("div");
    onda.className = `onda-cpu ${cfg.classe}`;
    onda.style.setProperty("--duracao", cfg.duracao);
    onda.style.setProperty("--atraso", cfg.atraso);
    fragmento.appendChild(onda);
  });

  containerOndas.appendChild(fragmento);
}

// ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", () => {
  const estaEscuro = document.body.classList.toggle("dark");
  botaoTema.setAttribute("aria-pressed", String(estaEscuro));

  if (estaEscuro) {
    criarOndasCPU();
    botaoTema.textContent = "☀️ Modo claro";
  } else {
    botaoTema.textContent = "🌙 Modo escuro";
  }
});
