// Projeto Integrador - Central de Utilidades
// Programação Web I

function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Solicita um número e verifica se o valor foi digitado corretamente.
function solicitarNumero(mensagem, minimo = 0, maximo = Infinity, inteiro = false) {
  while (true) {
    const resposta = prompt(mensagem);
    if (resposta === null) return null;

    let texto = resposta.trim().replace(/\s/g, "");
    if (texto === "") {
      alert("Preencha o valor para continuar.");
      continue;
    }

    if (texto.includes(",")) texto = texto.replace(/\./g, "").replace(",", ".");
    const valor = Number(texto);

    if (!Number.isFinite(valor) || valor < minimo || valor > maximo ||
        (inteiro && !Number.isInteger(valor))) {
      alert("Valor inválido. Confira o número informado e tente novamente.");
      continue;
    }
    return valor;
  }
}

// 1 - Calculadora de descontos
function calcularPrecoFinal(preco, desconto) {
  return preco - (preco * desconto / 100);
}

function ferramentaDesconto() {
  const preco = solicitarNumero("Informe o preço do produto (R$):", 0.01);
  if (preco === null) return;
  const desconto = solicitarNumero("Informe o desconto em porcentagem:", 0, 100);
  if (desconto === null) return;

  const economia = preco * desconto / 100;
  const final = calcularPrecoFinal(preco, desconto);
  alert("CALCULADORA DE DESCONTOS\n\nPreço original: " + moeda(preco) +
    "\nDesconto: " + desconto + "%\nEconomia: " + moeda(economia) +
    "\nPreço final: " + moeda(final));
}

// 2 - Calculadora de parcelas sem juros
function calcularParcela(total, quantidade) {
  return total / quantidade;
}

function ferramentaParcelas() {
  const total = solicitarNumero("Informe o valor total da compra (R$):", 0.01);
  if (total === null) return;
  const quantidade = solicitarNumero("Quantas parcelas deseja fazer?", 1, 1200, true);
  if (quantidade === null) return;

  alert("CALCULADORA DE PARCELAS\n\nValor da compra: " + moeda(total) +
    "\nParcelas: " + quantidade + "\nCada parcela: " + moeda(calcularParcela(total, quantidade)));
}

// 3 - Simulador de investimentos
function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo + (saldo * taxa / 100);
    saldo = saldo + aporte;
  }
  const totalInvestido = inicial + (aporte * meses);
  return {
    totalInvestido: totalInvestido,
    rendimento: saldo - totalInvestido,
    saldoFinal: saldo
  };
}

function ferramentaInvestimentos() {
  const inicial = solicitarNumero("Informe o investimento inicial (R$):", 0);
  if (inicial === null) return;
  const aporte = solicitarNumero("Informe o aporte mensal (R$):", 0);
  if (aporte === null) return;
  const taxa = solicitarNumero("Informe a taxa mensal de rendimento (%):", 0, 100);
  if (taxa === null) return;
  const meses = solicitarNumero("Por quantos meses deseja investir?", 1, 1200, true);
  if (meses === null) return;

  const resultado = simularInvestimento(inicial, aporte, taxa, meses);
  alert("SIMULADOR DE INVESTIMENTOS\n\nTotal investido: " + moeda(resultado.totalInvestido) +
    "\nRendimento: " + moeda(resultado.rendimento) +
    "\nSaldo final: " + moeda(resultado.saldoFinal));
}

// 4 - Divisor de despesas
function dividirDespesa(total, pessoas) {
  return total / pessoas;
}

function ferramentaDespesas() {
  let total = 0;
  let valor;
  let quantidade = 0;

  do {
    valor = solicitarNumero("Informe uma despesa (R$). Digite 0 para terminar:", 0);
    if (valor === null) return;
    if (valor > 0) {
      total = total + valor;
      quantidade++;
    }
  } while (valor !== 0);

  if (quantidade === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const pessoas = solicitarNumero("Quantas pessoas vão dividir as despesas?", 1, 100000, true);
  if (pessoas === null) return;
  alert("DIVISOR DE DESPESAS\n\nDespesas informadas: " + quantidade +
    "\nTotal: " + moeda(total) + "\nPessoas: " + pessoas +
    "\nValor por pessoa: " + moeda(dividirDespesa(total, pessoas)));
}

// Seleciona a ferramenta escolhida na página.
function executarFerramenta(opcao) {
  switch (opcao) {
    case 1: ferramentaDesconto(); break;
    case 2: ferramentaParcelas(); break;
    case 3: ferramentaInvestimentos(); break;
    case 4: ferramentaDespesas(); break;
    default: alert("Opção inválida.");
  }
}