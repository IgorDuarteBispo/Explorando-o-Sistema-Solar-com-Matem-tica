// Dados da aplicação
const dadosJogo = {
  planetas: [
    {
      nome: "Mercúrio",
      id: "mercurio",
      distancia_sol_km: 57900000,
      diametro_km: 4879,
      periodo_orbital_dias: 88,
      desafios: [
        "Calcule quanto tempo levaria para viajar de Terra a Mercúrio a 50.000 km/h",
        "Se Mercúrio tem 4.879 km de diâmetro e Terra tem 12.756 km, quantas vezes a Terra é maior?",
        "Mercúrio está a 57,9 milhões de km do Sol. Expresse em notação científica."
      ],
      respostas: [2316, 2.62, 5.79e7]
    },
    {
      nome: "Vênus",
      id: "venus",
      distancia_sol_km: 108200000,
      diametro_km: 12104,
      periodo_orbital_dias: 225,
      desafios: [
        "Qual a diferença de distância entre Vênus e Mercúrio ao Sol?",
        "Se uma nave viaja a velocidade constante de 40.000 km/h, quanto tempo para ir da Terra a Vênus?",
        "Compare os tamanhos: Vênus tem 12.104 km de diâmetro. Qual a razão entre Vênus e Mercúrio?"
      ],
      respostas: [50300000, 1037.5, 2.48]
    },
    {
      nome: "Terra",
      id: "terra",
      distancia_sol_km: 149600000,
      diametro_km: 12756,
      periodo_orbital_dias: 365,
      desafios: [
        "A Terra está a 149,6 milhões de km do Sol. Calcule esta distância em metros.",
        "Se a Terra completa uma volta ao redor do Sol em 365 dias, qual sua velocidade orbital média em km/dia?",
        "Calcule a circunferência aproximada da órbita terrestre (considere órbita circular)."
      ],
      respostas: [149600000000, 2579726, 939951144]
    },
    {
      nome: "Marte",
      id: "marte",
      distancia_sol_km: 227900000,
      diametro_km: 6792,
      periodo_orbital_dias: 687,
      desafios: [
        "Marte está a 227,9 milhões de km do Sol. Quantos anos-luz isso representa?",
        "Se Marte tem 6.792 km de diâmetro, calcule sua relação com o diâmetro da Terra.",
        "Uma missão a Marte leva 9 meses. Se a distância média Terra-Marte é 78 milhões de km, qual a velocidade média da nave?"
      ],
      respostas: [2.41e-5, 0.53, 11574]
    },
    {
      nome: "Júpiter",
      id: "jupiter",
      distancia_sol_km: 778500000,
      diametro_km: 142984,
      periodo_orbital_dias: 4333,
      desafios: [
        "Júpiter tem 142.984 km de diâmetro. Quantas Terras caberiam no diâmetro de Júpiter?",
        "Se Júpiter demora 4.333 dias para completar uma órbita, quantos anos terrestres são?",
        "Calcule a distância de Júpiter ao Sol em Unidades Astronômicas (1 UA = distância Terra-Sol)."
      ],
      respostas: [11.21, 11.87, 5.20]
    }
  ],
  roles: [
    {
      nome: "Astronauta",
      id: "astronauta",
      icon: "🚀",
      descricao: "Você é um corajoso astronauta explorando o sistema solar! Precisa calcular trajetórias e tempos de viagem."
    },
    {
      nome: "Engenheiro Espacial",
      id: "engenheiro", 
      icon: "⚙️",
      descricao: "Como engenheiro, você projeta as naves e calcula combustível necessário para as missões."
    },
    {
      nome: "Cientista Planetário",
      id: "cientista",
      icon: "🔬",
      descricao: "Você estuda as características dos planetas e suas órbitas usando matemática avançada."
    }
  ]
};

// Estado do jogo
let estadoJogo = {
  roleAtual: null,
  planetaAtual: null,
  desafioAtual: 0,
  pontuacao: 0,
  nivel: 1,
  planetasCompletados: [],
  conquistasDesbloqueadas: []
};

// Calculadora
let calculadora = {
  display: '',
  operacao: null,
  valorAnterior: null,
  aguardandoOperando: false
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
  mostrarTela('telaInicial');
  inicializarEventos();
});

// Navegação entre telas
function mostrarTela(idTela) {
  const telas = document.querySelectorAll('.tela');
  telas.forEach(tela => tela.classList.add('hidden'));
  document.getElementById(idTela).classList.remove('hidden');
}

function iniciarExploracao() {
  mostrarTela('telaRoles');
}

function selecionarRole(roleId) {
  const role = dadosJogo.roles.find(r => r.id === roleId);
  if (role) {
    estadoJogo.roleAtual = role;
    document.getElementById('playerIcon').textContent = role.icon;
    document.getElementById('playerRole').textContent = role.nome;
    mostrarTela('telaPrincipal');
    atualizarInterface();
  }
}

// Seleção de planetas
function selecionarPlaneta(planetaId) {
  console.log('Selecionando planeta:', planetaId);
  
  // Remove seleção anterior
  document.querySelectorAll('.planeta').forEach(p => p.classList.remove('selecionado'));
  
  // Adiciona seleção atual
  const planetaElement = document.querySelector(`[data-planeta="${planetaId}"]`);
  if (planetaElement) {
    planetaElement.classList.add('selecionado');
  }
  
  const planeta = dadosJogo.planetas.find(p => p.id === planetaId);
  console.log('Planeta encontrado:', planeta);
  
  if (planeta) {
    estadoJogo.planetaAtual = planeta;
    estadoJogo.desafioAtual = Math.floor(Math.random() * planeta.desafios.length);
    exibirDesafio();
  }
}

function exibirDesafio() {
  const planeta = estadoJogo.planetaAtual;
  const desafioIndex = estadoJogo.desafioAtual;
  
  console.log('Exibindo desafio para:', planeta.nome, 'índice:', desafioIndex);
  
  // Atualizar informações do planeta
  document.getElementById('planetaSelecionado').textContent = planeta.nome;
  document.getElementById('planetaDistancia').textContent = `${(planeta.distancia_sol_km / 1000000).toFixed(1)} milhões km`;
  document.getElementById('planetaDiametro').textContent = `${planeta.diametro_km.toLocaleString('pt-BR')} km`;
  document.getElementById('planetaPeriodo').textContent = `${planeta.periodo_orbital_dias} dias`;
  
  // Exibir desafio
  document.getElementById('desafioTexto').textContent = planeta.desafios[desafioIndex];
  document.getElementById('respostaInput').value = '';
  
  // Limpar feedback anterior
  const feedback = document.getElementById('feedback');
  feedback.classList.add('hidden');
  
  // Mostrar área de desafio
  document.getElementById('areaDesafio').classList.remove('hidden');
  
  // Scroll para o desafio
  setTimeout(() => {
    document.getElementById('areaDesafio').scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

// Verificação de resposta
function verificarResposta() {
  const inputResposta = document.getElementById('respostaInput');
  const resposta = parseFloat(inputResposta.value);
  const respostaCorreta = estadoJogo.planetaAtual.respostas[estadoJogo.desafioAtual];
  
  if (isNaN(resposta)) {
    mostrarFeedback('Por favor, digite um número válido!', false);
    return;
  }
  
  // Tolerância para respostas aproximadas (10% para facilitar)
  const tolerancia = Math.max(Math.abs(respostaCorreta * 0.1), 1);
  const acertou = Math.abs(resposta - respostaCorreta) <= tolerancia;
  
  console.log('Resposta:', resposta, 'Correta:', respostaCorreta, 'Tolerância:', tolerancia, 'Acertou:', acertou);
  
  if (acertou) {
    const pontosGanhos = calcularPontos();
    estadoJogo.pontuacao += pontosGanhos;
    mostrarFeedback(`🎉 Correto! Você ganhou ${pontosGanhos} pontos!`, true);
    
    // Verificar conquistas
    verificarConquistas();
    
    // Próximo desafio após delay
    setTimeout(() => {
      proximoDesafio();
    }, 2500);
    
  } else {
    const respostaFormatada = typeof respostaCorreta === 'number' ? 
      respostaCorreta.toLocaleString('pt-BR') : respostaCorreta;
    mostrarFeedback(`❌ Incorreto. A resposta correta é aproximadamente ${respostaFormatada}`, false);
  }
  
  atualizarInterface();
}

function mostrarFeedback(texto, correto) {
  const feedback = document.getElementById('feedback');
  feedback.textContent = texto;
  feedback.className = `feedback ${correto ? 'correto' : 'incorreto'}`;
  feedback.classList.remove('hidden');
}

function calcularPontos() {
  let pontos = 100;
  
  // Bonificação por nível
  pontos += (estadoJogo.nivel - 1) * 50;
  
  // Bonificação por role
  if (estadoJogo.roleAtual && estadoJogo.roleAtual.id === 'cientista') pontos += 25;
  
  return pontos;
}

function proximoDesafio() {
  // Selecionar próximo desafio aleatório
  const planeta = estadoJogo.planetaAtual;
  let novoDesafio;
  do {
    novoDesafio = Math.floor(Math.random() * planeta.desafios.length);
  } while (novoDesafio === estadoJogo.desafioAtual && planeta.desafios.length > 1);
  
  estadoJogo.desafioAtual = novoDesafio;
  exibirDesafio();
}

function verificarConquistas() {
  const pontos = estadoJogo.pontuacao;
  
  // Conquistas por pontuação
  if (pontos >= 500 && !estadoJogo.conquistasDesbloqueadas.includes('explorer')) {
    estadoJogo.conquistasDesbloqueadas.push('explorer');
    mostrarConquista('🏆 Explorador Espacial', 'Você alcançou 500 pontos!');
  }
  
  if (pontos >= 1000 && !estadoJogo.conquistasDesbloqueadas.includes('master')) {
    estadoJogo.conquistasDesbloqueadas.push('master');
    estadoJogo.nivel = 2;
    mostrarConquista('🚀 Mestre do Cosmos', 'Você subiu para o nível 2!');
  }
  
  if (pontos >= 2000 && !estadoJogo.conquistasDesbloqueadas.includes('legend')) {
    estadoJogo.conquistasDesbloqueadas.push('legend');
    estadoJogo.nivel = 3;
    mostrarConquista('⭐ Lenda Galáctica', 'Você alcançou o nível máximo!');
  }
}

function mostrarConquista(titulo, descricao) {
  document.getElementById('conquistaTexto').innerHTML = `<strong>${titulo}</strong><br>${descricao}`;
  document.getElementById('modalConquista').classList.remove('hidden');
}

function fecharModal() {
  document.getElementById('modalConquista').classList.add('hidden');
}

function atualizarInterface() {
  document.getElementById('pontuacao').textContent = estadoJogo.pontuacao.toLocaleString('pt-BR');
  document.getElementById('nivelAtual').textContent = estadoJogo.nivel;
}

// Funções da calculadora
function adicionarCalc(valor) {
  const display = document.getElementById('calcDisplay');
  
  if (calculadora.aguardandoOperando) {
    display.value = valor;
    calculadora.aguardandoOperando = false;
  } else {
    display.value = display.value === '0' || display.value === '' ? valor : display.value + valor;
  }
}

function limparCalc() {
  document.getElementById('calcDisplay').value = '0';
  calculadora.operacao = null;
  calculadora.valorAnterior = null;
  calculadora.aguardandoOperando = false;
}

function deletarUltimo() {
  const display = document.getElementById('calcDisplay');
  display.value = display.value.slice(0, -1) || '0';
}

function calcular() {
  const display = document.getElementById('calcDisplay');
  const valorAtual = parseFloat(display.value);
  
  if (calculadora.operacao && calculadora.valorAnterior !== null) {
    const resultado = executarOperacao(calculadora.valorAnterior, valorAtual, calculadora.operacao);
    display.value = resultado;
    calculadora.operacao = null;
    calculadora.valorAnterior = null;
    calculadora.aguardandoOperando = false;
  }
}

function executarOperacao(anterior, atual, operacao) {
  switch (operacao) {
    case '+':
      return anterior + atual;
    case '-':
      return anterior - atual;
    case '*':
      return anterior * atual;
    case '/':
      return atual !== 0 ? anterior / atual : 0;
    default:
      return atual;
  }
}

function processarOperacao(op) {
  const display = document.getElementById('calcDisplay');
  const valorAtual = parseFloat(display.value);
  
  if (calculadora.valorAnterior === null) {
    calculadora.valorAnterior = valorAtual;
  } else if (calculadora.operacao) {
    const resultado = executarOperacao(calculadora.valorAnterior, valorAtual, calculadora.operacao);
    display.value = resultado;
    calculadora.valorAnterior = resultado;
  }
  
  calculadora.operacao = op;
  calculadora.aguardandoOperando = true;
}

// Inicializar eventos
function inicializarEventos() {
  // Event listener para Enter no input de resposta
  const respostaInput = document.getElementById('respostaInput');
  if (respostaInput) {
    respostaInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        verificarResposta();
      }
    });
  }
  
  // Event listener para fechar modal clicando fora
  const modal = document.getElementById('modalConquista');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        fecharModal();
      }
    });
  }
  
  // Event listener para copiar resultado da calculadora
  const calcDisplay = document.getElementById('calcDisplay');
  if (calcDisplay) {
    calcDisplay.value = '0'; // Inicializar display
    calcDisplay.addEventListener('click', function() {
      if (this.value && this.value !== '0') {
        const respostaInput = document.getElementById('respostaInput');
        if (respostaInput) {
          respostaInput.value = this.value;
          mostrarFeedback('💡 Resultado copiado para a resposta!', true);
          setTimeout(() => {
            document.getElementById('feedback').classList.add('hidden');
          }, 1500);
        }
      }
    });
  }
  
  // Event listeners para operações da calculadora
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('calc-btn--operation')) {
      const operacao = e.target.textContent;
      if (['+', '-', '*', '×', '/'].includes(operacao)) {
        const op = operacao === '×' ? '*' : operacao;
        processarOperacao(op);
      }
    }
  });
}