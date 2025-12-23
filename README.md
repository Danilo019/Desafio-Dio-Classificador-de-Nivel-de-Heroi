# 1️⃣ Classificador de Nível de Herói

## 📋 Descrição

Projeto educacional desenvolvido em **JavaScript** para classificar heróis por sua experiência (XP). O objetivo é praticar conceitos fundamentais de programação como variáveis, operadores, laços de repetição e estruturas de decisão.

## 🎯 Objetivo

Criar um programa que:
- Armazena o **nome** e **XP** de um herói
- Classifica o herói em um nível específico com base na experiência
- Exibe uma mensagem formatada com o resultado

## 🛠️ O Que foi Utilizado

- ✅ **Variáveis**: Para armazenar nome e XP dos heróis
- ✅ **Operadores**: Comparação (`>=`, `<=`) e lógicos (`&&`)
- ✅ **Laços de repetição**: `for...of` para iterar sobre heróis e faixas de XP
- ✅ **Estruturas de decisão**: `if` para validar XP e classificar níveis

## 📊 Tabela de Classificação

| XP | Nível |
|---|---|
| < 1.000 | Ferro |
| 1.001 - 2.000 | Bronze |
| 2.001 - 5.000 | Prata |
| 5.001 - 7.000 | Ouro |
| 7.001 - 8.000 | Platina |
| 8.001 - 9.000 | Ascendente |
| 9.001 - 10.000 | Imortal |
| ≥ 10.001 | Radiante |

## 📁 Estrutura do Projeto

```
Projeto-Classificador-de-Nivel-de-Heroi/
├── src/
│   └── classificador.js
├── README.md
└── .git/
```

## 💻 Como Funciona

### Função Principal: `classificarHeroi(nome, xp)`

```javascript
function classificarHeroi(nome, xp) {
    // Valida se XP é um número válido
    if (typeof xp !== "number" || Number.isNaN(xp) || xp < 0) {
        throw new Error("XP deve ser um número não negativo");
    }

    // Array com as faixas de XP e seus níveis correspondentes
    const faixas = [
        {min: 10001, max: Infinity, nivel: "Radiante"},
        {min: 9001, max: 10000, nivel: "Imortal"},
        // ... outras faixas
    ];

    // Percorre as faixas até encontrar a correspondente
    for (const faixa of faixas) {
        if (xp >= faixa.min && xp <= faixa.max) {
            return {nome, nivel: faixa.nivel};
        }
    }
}
```

### Exemplo de Uso

```javascript
const herois = [
    {nome: "Atena", xp: 1500},
    {nome: "Hércules", xp: 12000},
    {nome: "Aquiles", xp: 800},
];

for (const heroi of herois) {
    const {nome, nivel} = classificarHeroi(heroi.nome, heroi.xp);
    console.log(`O heroi de nome ${nome} é classificado como nível ${nivel}.`);
}
```

## 🚀 Como Executar

1. Abra o terminal na pasta do projeto
2. Execute o comando:
   ```bash
   node src/classificador.js
   ```

## 📤 Saída Esperada

```
O heroi de nome Atena é classificado como nível Bronze.
O heroi de nome Hércules é classificado como nível Radiante.
O heroi de nome Aquiles é classificado como nível Ferro.
```

## 🔧 Personalização

Você pode:
- Adicionar novos heróis ao array `herois`
- Modificar os valores de XP para testar diferentes níveis
- Estender a função para aceitar mais parâmetros (classe, atributos, etc.)

## 📚 Conceitos Aprendidos

- **Funções**: Reutilização de código
- **Arrays de objetos**: Estrutura de dados
- **Laços `for...of`**: Iteração moderna em JavaScript
- **Desestruturação**: Extração de propriedades (`const {nome, nivel} = ...`)
- **Template literals**: Strings interpoladas com backticks
- **Validação de entrada**: Tratamento de erros

## 📝 Autor
Danilo Silva

Desenvolvido como atividade de aprendizado - DIO

## 📄 Licença

Projeto de código aberto para fins educacionais.
