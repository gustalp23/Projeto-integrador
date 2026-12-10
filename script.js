"use strict";

// Central de Utilidades - Projeto Integrador | Programação Web I
// JavaScript puro: funções, condicionais, laços, arrays, objetos, DOM e eventos.

const formatarMoeda = (valor) => valor.toLocaleString("pt-BR", {
  style: "currency", currency: "BRL"
});

const obterNumero = (formulario, nome) => Number(formulario.elements[nome].value);

function mostrarResultado(id, conteudo) {
  document.getElementById(id).innerHTML = conteudo;
}

function camposPreenchidos(formulario, nomes) {
  return nomes.every((nome) => formulario.elements[nome].value.trim() !== "");
}

function validarNumero(valor, { minimo = 0, maximo = Infinity, inteiro = false } = {}) {
  return Number.isFinite(valor) && valor >= minimo && valor <= maximo &&
    (!inteiro || Number.isInteger(valor));
}

function mensagemErro(id, mensagem) {
  mostrarResultado(id, '<span class="result-label">Verifique os dados</span><p role="alert">' + mensagem + '</p>');
}

// 1. Calculadora de descontos: recebe parâmetros e retorna os valores calculados.
function calcularDesconto(preco, percentual) {
  const economia = preco * percentual / 100;
  return { economia, precoFinal: preco - economia };
}

document.getElementById("form-desconto").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  const preco = obterNumero(formulario, "preco");
  const percentual = obterNumero(formulario, "percentual");
  if (!camposPreenchidos(formulario, ["preco", "percentual"]) || !validarNumero(preco, { minimo: 0.01 }) || !validarNumero(percentual, { minimo: 0, maximo: 100 })) {
    mensagemErro("resultado-desconto", "Informe um preço maior que zero e um desconto entre 0% e 100%.");
    return;
  }
  const resultado = calcularDesconto(preco, percentual);
  mostrarResultado("resultado-desconto",
    '<span class="result-label">Resultado do desconto</span>' +
    '<div class="result-main"><span>Preço original</span><strong>' + formatarMoeda(preco) + '</strong></div>' +
    '<div class="result-main"><span>Desconto aplicado</span><strong>' + percentual + '%</strong></div>' +
    '<div class="result-main"><span>Você economiza</span><strong>' + formatarMoeda(resultado.economia) + '</strong></div>' +
    '<div class="result-main"><span>Preço final</span><strong class="highlight">' + formatarMoeda(resultado.precoFinal) + '</strong></div>');
});

// 2. Calculadora de parcelas sem juros.
function calcularParcela(total, quantidade) {
  return total / quantidade;
}

document.getElementById("form-parcelas").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  const total = obterNumero(formulario, "total");
  const quantidade = obterNumero(formulario, "parcelas");
  if (!camposPreenchidos(formulario, ["total", "parcelas"]) || !validarNumero(total, { minimo: 0.01 }) || !validarNumero(quantidade, { minimo: 1, maximo: 1200, inteiro: true })) {
    mensagemErro("resultado-parcelas", "Informe um valor total maior que zero e uma quantidade inteira de parcelas entre 1 e 1.200.");
    return;
  }
  const parcela = calcularParcela(total, quantidade);
  mostrarResultado("resultado-parcelas",
    '<span class="result-label">Resultado do parcelamento</span>' +
    '<div class="result-main"><span>Valor total</span><strong>' + formatarMoeda(total) + '</strong></div>' +
    '<div class="result-main"><span>Quantidade</span><strong>' + quantidade + 'x sem juros</strong></div>' +
    '<div class="result-main"><span>Valor de cada parcela</span><strong class="highlight">' + formatarMoeda(parcela) + '</strong></div>');
});

// 3. Simulador: o rendimento é aplicado antes do aporte mensal.
function simularInvestimento(inicial, aporte, taxa, meses) {
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes++) {
    saldo += saldo * (taxa / 100);
    saldo += aporte;
  }
  const totalInvestido = inicial + aporte * meses;
  return { saldoFinal: saldo, totalInvestido, rendimento: saldo - totalInvestido };
}

document.getElementById("form-investimentos").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  const inicial = obterNumero(formulario, "inicial");
  const aporte = obterNumero(formulario, "aporte");
  const taxa = obterNumero(formulario, "taxa");
  const meses = obterNumero(formulario, "meses");
  if (!camposPreenchidos(formulario, ["inicial", "aporte", "taxa", "meses"]) || !validarNumero(inicial, { minimo: 0 }) || !validarNumero(aporte, { minimo: 0 }) ||
      !validarNumero(taxa, { minimo: 0, maximo: 100 }) ||
      !validarNumero(meses, { minimo: 1, maximo: 1200, inteiro: true })) {
    mensagemErro("resultado-investimentos", "Confira os valores: investimento e aporte não podem ser negativos, taxa deve estar entre 0% e 100% e período deve ser um número inteiro de 1 a 1.200 meses.");
    return;
  }
  const resultado = simularInvestimento(inicial, aporte, taxa, meses);
  mostrarResultado("resultado-investimentos",
    '<span class="result-label">Resultado da simulação</span>' +
    '<div class="result-main"><span>Saldo final</span><strong class="highlight">' + formatarMoeda(resultado.saldoFinal) + '</strong></div>' +
    '<div class="result-main"><span>Total investido</span><strong>' + formatarMoeda(resultado.totalInvestido) + '</strong></div>' +
    '<div class="result-main"><span>Rendimento obtido</span><strong>' + formatarMoeda(resultado.rendimento) + '</strong></div>' +
    '<p style="margin-top:9px">Simulação de ' + meses + ' meses, com taxa constante de ' + taxa + '% ao mês e aportes ao final de cada mês.</p>');
});

// 4. Divisor de despesas: cada item é um objeto armazenado no array.
const despesas = [];

function calcularTotalDespesas(lista) {
  let total = 0;
  // do...while para percorrer a coleção, mantendo o tratamento de lista vazia.
  let indice = 0;
  if (lista.length > 0) {
    do {
      total += lista[indice].valor;
      indice++;
    } while (indice < lista.length);
  }
  return total;
}

function atualizarDespesas() {
  const lista = document.getElementById("lista-despesas");
  const contador = document.getElementById("contador-despesas");
  contador.textContent = despesas.length + (despesas.length === 1 ? " item" : " itens");
  if (despesas.length === 0) {
    lista.innerHTML = '<li class="empty-state">Nenhuma despesa adicionada ainda.</li>';
    mostrarResultado("resultado-despesas", '<span class="result-label">Resumo da divisão</span><p>Adicione despesas e informe quantas pessoas participarão.</p>');
    return;
  }

  let html = "";
  for (let indice = 0; indice < despesas.length; indice++) {
    const despesa = despesas[indice];
    html += '<li><span class="expense-item-info"><strong>' + escaparHtml(despesa.descricao) +
      '</strong><small>Despesa ' + (indice + 1) + '</small></span><span class="expense-actions"><b>' +
      formatarMoeda(despesa.valor) + '</b><button class="remove-expense" type="button" data-id="' +
      despesa.id + '" aria-label="Remover ' + escaparHtml(despesa.descricao) + '">×</button></span></li>';
  }
  lista.innerHTML = html;
  const total = calcularTotalDespesas(despesas);
  mostrarResultado("resultado-despesas",
    '<span class="result-label">Resumo atualizado</span>' +
    '<div class="result-main"><span>Total das despesas</span><strong class="highlight">' + formatarMoeda(total) + '</strong></div>' +
    '<p>Informe a quantidade de pessoas e clique em “Dividir despesas”.</p>');
}

function escaparHtml(texto) {
  return texto.replace(/[&<>"']/g, (caractere) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[caractere]);
}

document.getElementById("form-despesa").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  const descricao = formulario.elements.descricao.value.trim();
  const valor = obterNumero(formulario, "valor");
  if (descricao.length === 0 || !validarNumero(valor, { minimo: 0.01 })) {
    mensagemErro("resultado-despesas", "Informe uma descrição e um valor de despesa maior que zero.");
    return;
  }
  despesas.push({ id: Date.now() + Math.random(), descricao, valor });
  formulario.reset();
  formulario.elements.descricao.focus();
  atualizarDespesas();
});

document.getElementById("lista-despesas").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-id]");
  if (!botao) return;
  const indice = despesas.findIndex((despesa) => String(despesa.id) === botao.dataset.id);
  if (indice !== -1) {
    despesas.splice(indice, 1);
    atualizarDespesas();
  }
});

document.getElementById("form-divisao").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const pessoas = obterNumero(evento.currentTarget, "pessoas");
  if (despesas.length === 0) {
    mensagemErro("resultado-despesas", "Adicione pelo menos uma despesa antes de realizar a divisão.");
    return;
  }
  if (!validarNumero(pessoas, { minimo: 1, maximo: 10000, inteiro: true })) {
    mensagemErro("resultado-despesas", "A quantidade de pessoas deve ser um número inteiro maior que zero.");
    return;
  }
  const total = calcularTotalDespesas(despesas);
  const porPessoa = total / pessoas;
  let detalhes = "";
  for (let indice = 0; indice < despesas.length; indice++) {
    detalhes += '<div class="result-main"><span>' + escaparHtml(despesas[indice].descricao) +
      '</span><strong>' + formatarMoeda(despesas[indice].valor) + '</strong></div>';
  }
  mostrarResultado("resultado-despesas",
    '<span class="result-label">Divisão concluída</span>' +
    '<div class="result-main"><span>Total das despesas</span><strong>' + formatarMoeda(total) + '</strong></div>' +
    '<div class="result-main"><span>Quantidade de pessoas</span><strong>' + pessoas + '</strong></div>' +
    '<div class="result-main"><span>Valor por pessoa</span><strong class="highlight">' + formatarMoeda(porPessoa) + '</strong></div>' +
    '<p style="margin-top:10px;font-weight:750">Detalhamento</p>' + detalhes);
});

// Atualização inicial da lista e dos resultados na interface.
atualizarDespesas();
