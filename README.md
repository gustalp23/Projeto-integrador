# Central de Utilidades - Projeto Integrador

**Curso:** Técnico em Informática para Internet  
**Disciplina:** Programação Web I  
**Instituição:** IF Sudeste MG - Campus Barbacena  
**Professor:** Fábio Ferreira

## Objetivo
Aplicação Web com quatro ferramentas para situações cotidianas: calculadora de descontos, calculadora de parcelas sem juros, simulador de investimentos e divisor de despesas.

## Entregas contempladas

### Entrega 1 - Fundamentos de JavaScript
- Variáveis, constantes e operadores.
- Condicionais e validação de dados.
- Estruturas de repetição `for` e `do...while`.
- Funções com parâmetros e retorno.
- Quatro ferramentas e esboço de suas interfaces em `ESBOCO.md`.

### Entrega 2 - Arrays, Objetos e Funções
- O Divisor de Despesas armazena os lançamentos em um array.
- Cada despesa é um objeto com identificador, descrição e valor.
- A coleção é percorrida para calcular o total e montar o detalhamento.
- Funções reutilizáveis calculam totais e valores por participante.
- Validação de descrição, valores e quantidade de pessoas.

### Entrega 3 - DOM, Eventos e Formulários
- Formulários HTML para as quatro ferramentas.
- Seleção e manipulação de elementos pelo DOM.
- Eventos `submit` e delegação de evento para remover despesas.
- Resultados e mensagens apresentados diretamente na página, sem `prompt()` ou `alert()`.
- Adição e remoção dinâmica de despesas, com atualização do total.
- Interface responsiva com CSS e mensagens acessíveis via `aria-live`.

## Como executar
1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` em um navegador atualizado.
3. Utilize os formulários de cada cartão. Não é necessário instalar bibliotecas ou executar servidor.

## Arquivos
- `index.html`: estrutura semântica, formulários e áreas de resultado.
- `style.css`: identidade visual e responsividade.
- `script.js`: cálculos, validações, arrays, objetos, eventos e manipulação do DOM.
- `ESBOCO.md`: esboço das quatro ferramentas solicitado na primeira etapa.

## Regras dos cálculos
- **Desconto:** economia = preço × percentual / 100; preço final = preço − economia.
- **Parcelas:** valor total dividido pela quantidade, sem juros.
- **Investimentos:** rendimento mensal aplicado ao saldo e aporte realizado ao final de cada mês, com taxa constante.
- **Despesas:** soma dos valores cadastrados dividida igualmente pela quantidade de participantes.

Projeto acadêmico desenvolvido em JavaScript puro, sem frameworks ou bibliotecas externas.
