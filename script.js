// =========================================================================
// DADOS DO JOGO: 8 RODADAS DE HISTÓRIA (IDADE MÉDIA: FATO VS. FICÇÃO)
// =========================================================================
const RODADAS = [
  {
    // Rodada 1 (Fácil)
    alvos: [
      {
        texto: "A invenção dos óculos aconteceu durante a Idade Média.",
        verdadeiro: true,
        explicacao: "Acertou! Os primeiros óculos para leitura foram inventados na Itália, por volta do século XIII."
      },
      {
        texto: "Cavaleiros medievais lutavam contra dragões de fogo.",
        verdadeiro: false,
        explicacao: "Mito! Dragões são criaturas de lendas e histórias de fantasia, nunca existiram de verdade."
      }
    ]
  },
  {
    // Rodada 2 (Fácil)
    alvos: [
      {
        texto: "Magos lançavam feitiços nos exércitos durante as batalhas.",
        verdadeiro: false,
        explicacao: "Ficção! Magia e feitiços são invenções de filmes e livros de fantasia medieval."
      },
      {
        texto: "Moinhos de vento e água eram muito usados para moer grãos.",
        verdadeiro: true,
        explicacao: "Isso mesmo! Os moinhos foram tecnologias muito importantes para produzir farinha na época."
      }
    ]
  },
  {
    // Rodada 3 (Médio - 3 alvos)
    alvos: [
      {
        texto: "As armaduras pesavam tanto que o cavaleiro não conseguia levantar se caísse.",
        verdadeiro: false,
        explicacao: "Mito! As armaduras eram bem articuladas e distribuíam o peso; um cavaleiro conseguia correr e montar a cavalo."
      },
      {
        texto: "Monges copiavam e preservavam livros antigos à mão nos mosteiros.",
        verdadeiro: true,
        explicacao: "Perfeito! Os monges copistas salvaram milhares de obras antigas antes da invenção da imprensa."
      },
      {
        texto: "Reis medievais usavam pistolas e canhões portáteis nas cruzadas.",
        verdadeiro: false,
        explicacao: "Erro! Armas de fogo portáteis só surgiram muito depois do período das cruzadas."
      }
    ]
  },
  {
    // Rodada 4 (Médio - 3 alvos)
    alvos: [
      {
        texto: "Ninguém tomava banho na Idade Média e todas as cidades eram imundas.",
        verdadeiro: false,
        explicacao: "Mito! Existiam casas de banho públicas nas cidades, embora o saneamento básico fosse bem diferente de hoje."
      },
      {
        texto: "As grandes catedrais góticas tinham vitrais coloridos e arcos altos.",
        verdadeiro: true,
        explicacao: "Exato! A arquitetura gótica foi um grande avanço da engenharia medieval."
      },
      {
        texto: "Todos os camponeses tinham espadas mágicas guardadas em casa.",
        verdadeiro: false,
        explicacao: "Ficção! Camponeses usavam ferramentas de trabalho e não tinham acesso a armas caras."
      }
    ]
  },
  {
    // Rodada 5 (Médio - 3 alvos)
    alvos: [
      {
        texto: "A maioria das pessoas na Idade Média acreditava que a Terra era plana.",
        verdadeiro: false,
        explicacao: "Mito! Estudiosos e navegadores medievais já sabiam que a Terra era redonda."
      },
      {
        texto: "O escambo (troca direta de produtos) era muito comum no comércio local.",
        verdadeiro: true,
        explicacao: "Correto! Como moedas eram raras para os camponeses, trocar alimentos e produtos era o mais comum."
      },
      {
        texto: "Os castelos tinham elevadores movidos a vapor nas torres.",
        verdadeiro: false,
        explicacao: "Ficção! Motores a vapor só foram inventados séculos depois, na Revolução Industrial."
      }
    ]
  },
  {
    // Rodada 6 (Difícil - 4 alvos)
    alvos: [
      {
        texto: "As primeiras universidades da Europa surgiram na Idade Média.",
        verdadeiro: true,
        explicacao: "Muito bem! Universidades como as de Bolonha, Paris e Oxford nasceram no período medieval."
      },
      {
        texto: "Todos os castelos tinham fossos cheios de crocodilos gigantes.",
        verdadeiro: false,
        explicacao: "Mito! Os fossos serviam para dificultar ataques, mas não tinham crocodilos trazidos de outros continentes."
      },
      {
        texto: "Os vikings usavam capacetes com chifres gigantes nas batalhas.",
        verdadeiro: false,
        explicacao: "Mito! Não há provas de capacetes com chifres em batalhas; isso foi inventado no teatro séculos depois."
      },
      {
        texto: "As pessoas morriam sempre aos 20 anos de idade.",
        verdadeiro: false,
        explicacao: "Mito! A mortalidade infantil era alta, mas quem passava da infância podia viver até os 50 ou 60 anos."
      }
    ]
  },
  {
    // Rodada 7 (Difícil - 4 alvos)
    alvos: [
      {
        texto: "Especiarias como pimenta e canela eram muito valorizadas para conservar e temperar comida.",
        verdadeiro: true,
        explicacao: "Acertou! As especiarias vinham do Oriente e valiam quase tanto quanto ouro na Europa."
      },
      {
        texto: "A Idade Média foi mil anos sem nenhuma invenção ou arte.",
        verdadeiro: false,
        explicacao: "Mito! Houve avanços na agricultura, na música, na arquitetura e na criação das universidades."
      },
      {
        texto: "Os torneios medievais sempre terminavam com todos os participantes derrotados.",
        verdadeiro: false,
        explicacao: "Ficção! Os torneios eram competições esportivas com regras e armas sem ponta para evitar ferimentos graves."
      },
      {
        texto: "Os relógios mecânicos já existiam em torres de igrejas no século XIV.",
        verdadeiro: true,
        explicacao: "Ponto bônus! Os grandes relógios mecânicos ajudavam a organizar o tempo nas cidades medievais."
      }
    ]
  },
  {
    // Rodada 8 (Desafio Final - 4 alvos)
    alvos: [
      {
        texto: "A medicina medieval usava ervas e observação, e criou os primeiros hospitais públicos.",
        verdadeiro: true,
        explicacao: "Excelente! Apesar de limitações da época, surgiram hospitais organizados e estudos de plantas medicinais."
      },
      {
        texto: "Os alquimistas conseguiram transformar ferro em ouro puro de verdade.",
        verdadeiro: false,
        explicacao: "Mito! Eles tentaram muito e ajudaram a criar a Química, mas nunca conseguiram fabricar ouro."
      },
      {
        texto: "Todo rei medieval governava sozinho sem precisar negociar com nobres.",
        verdadeiro: false,
        explicacao: "Erro! O poder era dividido nos feudos, e o rei dependia do apoio militar e financeiro dos nobres."
      },
      {
        texto: "A bússola e o astrolábio passaram a ser usados na Europa medieval para navegação.",
        verdadeiro: true,
        explicacao: "Vitória! Esses instrumentos chegaram à Europa pelo contato com outros povos e ajudaram nas navegações."
      }
    ]
  }
];

// =========================================================================
// VARIÁVEIS DE ESTADO DO JOGO
// =========================================================================
let rodadaAtual = 0;
let pontos = 0;
const PONTOS_POR_ACERTO = 100;
const PENALIDADE_ERRO = 50;
const PONTUACAO_MAXIMA = 800; // 8 rodadas x 100 pontos

let tempoInicio = 0;
let catapultaQuebrada = false;
let rodadaConcluida = false;
let intervaloConserto = null;

// =========================================================================
// ELEMENTOS DA TELA
// =========================================================================
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoRodada = document.getElementById("texto-rodada");
const textoPontos = document.getElementById("texto-pontos");
const areaAlvos = document.getElementById("area-alvos");
const avisoQuebrada = document.getElementById("aviso-quebrada");
const contadorConserto = document.getElementById("contador-conserto");
const catapultaBraco = document.getElementById("catapulta-braco");

const textoExplicacao = document.getElementById("texto-explicacao");
const botaoProxima = document.getElementById("botao-proxima");
const pontuacaoFinal = document.getElementById("pontuacao-final");
const mensagemDesempenho = document.getElementById("mensagem-desempenho");

const botaoIniciar = document.getElementById("botao-iniciar");
const botaoReiniciar = document.getElementById("botao-reiniciar");
const botaoTema = document.getElementById("botao-tema");
const botaoTelaCheia = document.getElementById("botao-tela-cheia");

// =========================================================================
// CONTRATO DE COMUNICAÇÃO COM O PORTAL DA ESCOLA
// =========================================================================
function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

function aplicarTema(tema) {
  const temaValido = tema === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", temaValido);
  avisarAlturaPortal();
}

function alternarTelaCheia() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    aplicarTema(dados.theme);
  } else if (dados.type === "vrgame:fullscreen") {
    alternarTelaCheia();
  }
});

window.addEventListener("resize", avisarAlturaPortal);

window.addEventListener("load", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});

// =========================================================================
// FUNÇÕES PRINCIPAIS DO JOGO
// =========================================================================
function mostrarTela(telaEscolhida) {
  telaInicio.classList.remove("ativa");
  telaJogo.classList.remove("ativa");
  telaFim.classList.remove("ativa");
  telaEscolhida.classList.add("ativa");
  avisarAlturaPortal();
}

function atualizarPlacar() {
  textoRodada.textContent = `Rodada ${rodadaAtual + 1}/${RODADAS.length}`;
  textoPontos.textContent = `Pontos: ${pontos}`;
}

function embaralharLista(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function iniciarJogo() {
  rodadaAtual = 0;
  pontos = 0;
  tempoInicio = Date.now();
  limparConserto();
  atualizarPlacar();
  mostrarTela(telaJogo);
  carregarRodada();
}

function carregarRodada() {
  rodadaConcluida = false;
  catapultaQuebrada = false;
  avisoQuebrada.classList.add("escondido");
  botaoProxima.classList.add("escondido");
  textoExplicacao.textContent = "Mire sua catapulta e atire em um FATO REAL da Idade Média!";
  atualizarPlacar();

  areaAlvos.innerHTML = "";
  const dadosRodada = RODADAS[rodadaAtual];
  const alvosMisturados = embaralharLista(dadosRodada.alvos);

  alvosMisturados.forEach((alvo) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "alvo-btn";
    botao.textContent = alvo.texto;
    botao.addEventListener("click", () => atirarNoAlvo(botao, alvo));
    areaAlvos.appendChild(botao);
  });

  avisarAlturaPortal();
}

function animarTiroCatapulta() {
  catapultaBraco.classList.add("atirando");
  setTimeout(() => {
    catapultaBraco.classList.remove("atirando");
  }, 300);
}

function atirarNoAlvo(botaoClicado, alvo) {
  if (catapultaQuebrada || rodadaConcluida) return;

  animarTiroCatapulta();

  if (alvo.verdadeiro) {
    // Jogador acertou um fato real
    rodadaConcluida = true;
    pontos += PONTOS_POR_ACERTO;
    botaoClicado.classList.add("acertou");
    textoExplicacao.textContent = alvo.explicacao;
    atualizarPlacar();

    // Desabilita os outros alvos da rodada
    const todosBotoes = areaAlvos.querySelectorAll(".alvo-btn");
    todosBotoes.forEach((btn) => {
      btn.disabled = true;
    });

    botaoProxima.textContent =
      rodadaAtual + 1 < RODADAS.length ? "Próxima Rodada" : "Ver Resultado Final";
    botaoProxima.classList.remove("escondido");
    avisarAlturaPortal();
  } else {
    // Jogador atirou em um mito: perde pontos e catapulta quebra por 3 segundos
    pontos = Math.max(0, pontos - PENALIDADE_ERRO);
    botaoClicado.classList.add("errou");
    botaoClicado.disabled = true;
    textoExplicacao.textContent = alvo.explicacao;
    atualizarPlacar();
    quebrarCatapultaPor3Segundos();
  }
}

function quebrarCatapultaPor3Segundos() {
  catapultaQuebrada = true;
  let segundosRestantes = 3;
  contadorConserto.textContent = segundosRestantes;
  avisoQuebrada.classList.remove("escondido");

  limparConserto();
  intervaloConserto = setInterval(() => {
    segundosRestantes -= 1;
    if (segundosRestantes > 0) {
      contadorConserto.textContent = segundosRestantes;
    } else {
      limparConserto();
      catapultaQuebrada = false;
      avisoQuebrada.classList.add("escondido");
    }
  }, 1000);
}

function limparConserto() {
  if (intervaloConserto) {
    clearInterval(intervaloConserto);
    intervaloConserto = null;
  }
}

function avancarRodada() {
  rodadaAtual += 1;
  if (rodadaAtual < RODADAS.length) {
    carregarRodada();
  } else {
    finalizarJogo();
  }
}

function finalizarJogo() {
  limparConserto();
  const tempoEmMs = Date.now() - tempoInicio;
  pontuacaoFinal.textContent = `Você fez ${pontos} de ${PONTUACAO_MAXIMA} pontos!`;

  if (pontos >= 700) {
    mensagemDesempenho.textContent =
      "Incrível! Você domina a História medieval e não caiu nas armadilhas da ficção!";
  } else if (pontos >= 400) {
    mensagemDesempenho.textContent =
      "Muito bem! Você acertou a maioria dos fatos históricos. Que tal desafiar um amigo agora?";
  } else {
    mensagemDesempenho.textContent =
      "Bom treino! Alguns mitos enganaram sua catapulta, mas agora você já sabe a verdade!";
  }

  mostrarTela(telaFim);

  // Envia resultado final para o portal da escola
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: PONTUACAO_MAXIMA,
      timeMs: tempoEmMs,
      detail: { jogo: "guerra-fria-desafio-medieval" }
    },
    "*"
  );
}

// =========================================================================
// EVENTOS DOS BOTÕES
// =========================================================================
botaoIniciar.addEventListener("click", iniciarJogo);
botaoReiniciar.addEventListener("click", iniciarJogo);
botaoProxima.addEventListener("click", avancarRodada);

botaoTema.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  aplicarTema(atual === "dark" ? "light" : "dark");
});

botaoTelaCheia.addEventListener("click", alternarTelaCheia);