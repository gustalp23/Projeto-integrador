// Projeto Integrador - Central de Utilidades
// Disciplina: Programação Web I | Etapas 1 e 2

function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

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
      alert("Valor inválido. Informe um número válido" +
        (inteiro ? " inteiro" : "") + " dentro do intervalo permitido.");
      continue;
    }
    return valor;
  }
}

// 1. CALCULADORA DE DESCONTOS
function calcularPrecoFinal(preco, percentualDesconto) {
  return preco - (preco * percentualDesconto / 100);
}
function ferramentaDesconto() {
  const preco = solicitarNumero("Informe o preço original do produto (R$):", 0.01);
  if (preco === null) return;
  const desconto = solicitarNumero("Informe o percentual de desconto:", 0, 100);
  if (desconto === null) return;
  const economia = preco * desconto / 100;
  alert("CALCULADORA DE DESCONTOS\n\nPreço original: " + moeda(preco) +
    "\nDesconto: " + desconto + "%\nValor economizado: " + moeda(economia) +
    "\nPreço final: " + moeda(calcularPrecoFinal(preco, desconto)));
}

// 2. CALCULADORA DE PARCELAS SEM JUROS
function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}
function ferramentaParcelas() {
  const total = solicitarNumero("Informe o valor total da compra (R$):", 0.01);
  if (total === null) return;
  const parcelas = solicitarNumero("Informe a quantidade de parcelas:", 1, 1200, true);
  if (parcelas === null) return;
  alert("CALCULADORA DE PARCELAS\n\nValor total: " + moeda(total) +
    "\nQuantidade de parcelas: " + parcelas +
    "\nValor de cada parcela: " + moeda(calcularValorParcela(total, parcelas)));
}

// 3. SIMULADOR DE INVESTIMENTOS
// O rendimento é aplicado primeiro; o aporte entra ao final de cada mês.
function simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses) {
  let saldo = valorInicial;
  for (let mes = 1; mes <= periodoMeses; mes++) {
    saldo = saldo + (saldo * taxaMensal / 100);
    saldo = saldo + aporteMensal;
  }
  const totalInvestido = valorInicial + (aporteMensal * periodoMeses);
  return { saldoFinal: saldo, totalInvestido: totalInvestido, rendimento: saldo - totalInvestido };
}
function ferramentaInvestimentos() {
  const inicial = solicitarNumero("Informe o valor inicial do investimento (R$):", 0);
  if (inicial === null) return;
  const aporte = solicitarNumero("Informe o valor do aporte mensal (R$):", 0);
  if (aporte === null) return;
  const taxa = solicitarNumero("Informe a taxa de rendimento mensal (%):", 0);
  if (taxa === null) return;
  const meses = solicitarNumero("Informe o período do investimento em meses:", 1, 1200, true);
  if (meses === null) return;
  const resultado = simularInvestimento(inicial, aporte, taxa, meses);
  alert("SIMULADOR DE INVESTIMENTOS\n\nTotal investido: " + moeda(resultado.totalInvestido) +
    "\nRendimento obtido: " + moeda(resultado.rendimento) +
    "\nSaldo final: " + moeda(resultado.saldoFinal));
}

// 4. DIVISOR DE DESPESAS - ETAPA 2: ARRAYS, OBJETOS E FUNÇÕES
function calcularTotalDespesas(despesas) {
  let total = 0;
  for (let indice = 0; indice < despesas.length; indice++) {
    total += despesas[indice].valor;
  }
  return total;
}
function calcularValorPorPessoa(total, quantidadePessoas) {
  return total / quantidadePessoas;
}
function ferramentaDespesas() {
  const despesas = [];
  let continuar;
  do {
    const descricaoInformada = prompt("Informe a descrição da despesa:");
    if (descricaoInformada === null) return;
    const descricao = descricaoInformada.trim();
    if (descricao === "") {
      alert("A descrição não pode ficar vazia.");
      continuar = confirm("Deseja tentar cadastrar uma despesa?");
      continue;
    }
    const valor = solicitarNumero("Informe o valor da despesa '" + descricao + "' (R$):", 0.01);
    if (valor === null) return;
    const despesa = { descricao: descricao, valor: valor };
    despesas.push(despesa);
    alert("Despesa cadastrada com sucesso!");
    continuar = confirm("Deseja informar outra despesa?");
  } while (continuar);

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi cadastrada.");
    return;
  }
  const pessoas = solicitarNumero("Informe a quantidade de pessoas que dividirão as despesas:", 1, 100000, true);
  if (pessoas === null) return;
  const total = calcularTotalDespesas(despesas);
  const porPessoa = calcularValorPorPessoa(total, pessoas);
  let detalhamento = "";
  for (let indice = 0; indice < despesas.length; indice++) {
    detalhamento += (indice + 1) + ". " + despesas[indice].descricao +
      ": " + moeda(despesas[indice].valor) + "\n";
  }
  alert("DIVISOR DE DESPESAS\n\nDESPESAS CADASTRADAS\n" + detalhamento +
    "\nTotal das despesas: " + moeda(total) +
    "\nQuantidade de pessoas: " + pessoas +
    "\nValor por pessoa: " + moeda(porPessoa));
}

// Menu de seleção das ferramentas usando switch.
function executarFerramenta(opcao) {
  switch (opcao) {
    case 1: ferramentaDesconto(); break;
    case 2: ferramentaParcelas(); break;
    case 3: ferramentaInvestimentos(); break;
    case 4: ferramentaDespesas(); break;
    default: alert("Opção inválida.");
  }
}
