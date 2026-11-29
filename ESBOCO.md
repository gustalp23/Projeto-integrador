# Esboço das quatro ferramentas - Etapa 1

Este esboço representa a organização prevista para os campos de entrada e para a apresentação dos resultados. Nesta etapa, a entrada e a saída reais são feitas com prompt() e alert(); os desenhos documentam a proposta de interface.

## 1. Calculadora de descontos
```
+--------------------------------------+
|       CALCULADORA DE DESCONTOS       |
| Preço original (R$): [____________]  |
| Desconto (%):        [____________]  |
|             [ CALCULAR ]             |
| Preço original:       R$ 0,00        |
| Percentual aplicado:  0%             |
| Valor economizado:    R$ 0,00        |
| Preço final:          R$ 0,00        |
+--------------------------------------+
```

## 2. Calculadora de parcelas
```
+--------------------------------------+
|        CALCULADORA DE PARCELAS       |
| Valor total (R$):    [____________]  |
| Número de parcelas: [____________]  |
|             [ CALCULAR ]             |
| Valor total:          R$ 0,00        |
| Valor de cada parcela:R$ 0,00        |
+--------------------------------------+
```

## 3. Simulador de investimentos
```
+--------------------------------------+
|       SIMULADOR DE INVESTIMENTOS     |
| Valor inicial (R$):  [____________]  |
| Aporte mensal (R$):  [____________]  |
| Taxa mensal (%):     [____________]  |
| Período (meses):     [____________]  |
|              [ SIMULAR ]             |
| Total investido:     R$ 0,00         |
| Rendimento:          R$ 0,00         |
| Saldo final:         R$ 0,00         |
+--------------------------------------+
```

## 4. Divisor de despesas - Etapa 2
```
+--------------------------------------+
|          DIVISOR DE DESPESAS         |
| Descrição: [____________________]    |
| Valor (R$):[____________]            |
|          [ ADICIONAR DESPESA ]       |
| Despesas cadastradas:                |
| - Aluguel                 R$ 0,00    |
| - Mercado                 R$ 0,00    |
| Quantidade de pessoas: [________]    |
|              [ DIVIDIR ]             |
| Total das despesas:     R$ 0,00      |
| Valor por pessoa:       R$ 0,00      |
+--------------------------------------+
```

Na implementação da Etapa 2, cada despesa é guardada em um array como um objeto com descricao e valor. O usuário informa se deseja continuar cadastrando; ao encerrar, o programa percorre a coleção e apresenta o detalhamento, o total e o valor por participante.
