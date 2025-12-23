// Classificador de nivel de herói

function classificarHeroi(nome,xp) {
    if (typeof xp !== "number" || Number.isNaN(xp) ||  xp < 0) {
        throw new Error ("XP deve ser um número não negativo");
    }

    const faixas = [
        {min: 10001, max: Infinity, nivel: "Radiante"},
        {min: 9001, max: 10000, nivel: "Imortal"},
        {min: 8001, max: 9000, nivel: "Ascendente"},
        {min: 7001, max: 8000, nivel: "Platina"},
        {min: 5001, max: 7000, nivel: "Ouro"},
        {min: 2001, max: 5000, nivel: "Prata"},
        {min: 1001, max: 2000, nivel: "Bronze"},
        {min: 0, max: 1000, nivel: "Ferro"},
    ];

    for (const faixa of faixas) {
        if (xp >= faixa.min && xp <= faixa.max) {
            return {nome, nivel: faixa.nivel};
        }
    }
}

// Exemplo para testa manualmente
const herois = [
    {nome: "Atena", xp: 1500},
    {nome: "Hércules", xp: 12000},
    {nome: "Aquiles", xp: 800},
];

// Laço para imprimir o resultado de cada herói
for (const heroi of herois) {
    const {nome, nivel} = classificarHeroi(heroi.nome, heroi.xp);
    console.log(`O heroi de nome ${nome} é classificado como nível ${nivel}.`);
}

// Exporte a função caso queira reutilizar em outros arquivos
module.exports = { classificarHeroi };

