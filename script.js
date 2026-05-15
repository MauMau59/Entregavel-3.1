const personagensNaruto = [
  {
    nome: "Naruto",
    sobrenome: "Uzumaki",
    idade: 17,
    chakra: 100,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Genin",
  },
  {
    nome: "Sasuke",
    sobrenome: "Uchiha",
    idade: 17,
    chakra: 85,
    ehDaFolha: false,
    possuiKekkeiGenkai: true,
    nivel: "Ninja Renegado",
  },
  {
    nome: "Sakura",
    sobrenome: "Haruno",
    idade: 17,
    chakra: 40,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Kakashi",
    sobrenome: "Hatake",
    idade: 31,
    chakra: 50,
    ehDaFolha: true,
    possuiKekkeiGenkai: true,
    nivel: "Jonin",
  },
  {
    nome: "Gaara",
    sobrenome: null,
    idade: 17,
    chakra: 90,
    ehDaFolha: false,
    possuiKekkeiGenkai: true,
    nivel: "Kazekage",
  },
  {
    nome: "Rock",
    sobrenome: "Lee",
    idade: 18,
    chakra: 20,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Hinata",
    sobrenome: "Hyuga",
    idade: 16,
    chakra: 45,
    ehDaFolha: true,
    possuiKekkeiGenkai: true,
    nivel: "Chunin",
  },
  {
    nome: "Shikamaru",
    sobrenome: "Nara",
    idade: 17,
    chakra: 35,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Tsunade",
    sobrenome: null,
    idade: 55,
    chakra: 95,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Hokage",
  },
  {
    nome: "Jiraiya",
    sobrenome: null,
    idade: 54,
    chakra: 88,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Sannin",
  },
  {
    nome: "Orochimaru",
    sobrenome: null,
    idade: 54,
    chakra: 92,
    ehDaFolha: false,
    possuiKekkeiGenkai: false,
    nivel: "Sannin",
  },
  {
    nome: "Itachi",
    sobrenome: "Uchiha",
    idade: 21,
    chakra: 60,
    ehDaFolha: false,
    possuiKekkeiGenkai: true,
    nivel: "Ninja Renegado",
  },
  {
    nome: "Neji",
    sobrenome: "Hyuga",
    idade: 18,
    chakra: 55,
    ehDaFolha: true,
    possuiKekkeiGenkai: true,
    nivel: "Jonin",
  },
  {
    nome: "Tenten",
    sobrenome: null,
    idade: 18,
    chakra: 30,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Ino",
    sobrenome: "Yamanaka",
    idade: 17,
    chakra: 40,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Choji",
    sobrenome: "Akimichi",
    idade: 17,
    chakra: 75,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Kiba",
    sobrenome: "Inuzuka",
    idade: 17,
    chakra: 45,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Shino",
    sobrenome: "Aburame",
    idade: 17,
    chakra: 65,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Sai",
    sobrenome: null,
    idade: 17,
    chakra: 50,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Anbu",
  },
  {
    nome: "Temari",
    sobrenome: null,
    idade: 20,
    chakra: 70,
    ehDaFolha: false,
    possuiKekkeiGenkai: false,
    nivel: "Jonin",
  },
];

const ninjasPoderosos = personagensNaruto.filter((p) => p.chakra > 80);

const listaKekkei = personagensNaruto
  .filter((p) => p.possuiKekkeiGenkai)
  .map((p) => p.nome);

const chakraForaDaLei = personagensNaruto
  .filter((p) => p.nivel === "Ninja Renegado")
  .map((p) => p.chakra);

const somaIdades = personagensNaruto.reduce((acc, p) => acc + p.idade, 0);

const eliteFolha = personagensNaruto
  .filter((p) => p.chakra > 50 && p.ehDaFolha)
  .map((p) => p.nome);

const personagensComRazao = personagensNaruto.map((p) => ({
  nome: p.nome,
  razao: p.chakra / p.idade,
}));

const personagemMaiorRazao = personagensComRazao.reduce((maior, atual) =>
  atual.razao >= maior.razao ? atual : maior,
);

const personagemMenorRazao = personagensComRazao.reduce((menor, atual) =>
  atual.razao <= menor.razao ? atual : menor,
);

const sannins = personagensNaruto.filter((p) => p.nivel === "Sannin");

const foraDaFolha = personagensNaruto.filter((p) => !p.ehDaFolha);

const comSobrenome = personagensNaruto.filter((p) => p.sobrenome);

const dezesseteAnos = personagensNaruto.filter((p) => p.idade === 17);

const idades = personagensNaruto.map((p) => p.idade);

const nomeNivel = personagensNaruto.map((p) => `${p.nome} - ${p.nivel}`);

const nomeChakra = personagensNaruto.map((p) => ({
  nome: p.nome,
  chakra: p.chakra,
}));

const poderTotal = personagensNaruto.map((p) => p.chakra * p.idade);

const nomesCompletos = personagensNaruto.map((p) =>
  [p.nome, p.sobrenome].filter(Boolean).join(" "),
);

const jovensDaFolha = personagensNaruto.filter(
  (p) => p.ehDaFolha && p.idade < 18,
);

const quantidadeKekkei = personagensNaruto.filter(
  (p) => p.possuiKekkeiGenkai,
).length;

const chakrasJonin = personagensNaruto
  .filter((p) => p.nivel === "Jonin")
  .map((p) => p.chakra);

const chakras = personagensNaruto.map((p) => p.chakra);
const estatisticasChakra = {
  total: chakras.reduce((acc, c) => acc + c, 0),
  media: chakras.reduce((acc, c) => acc + c, 0) / personagensNaruto.length,
  menor: chakras.reduce((min, c) => (c < min ? c : min)),
  maior: chakras.reduce((max, c) => (c > max ? c : max)),
};

const chunins = personagensNaruto.filter((p) => p.nivel === "Chunin");
const razoesChunin = chunins.map((p) => p.chakra / p.idade);
const mediaRazaoChunin =
  razoesChunin.reduce((acc, r) => acc + r, 0) / chunins.length;

console.log(
  "1. Ninjas poderosos (chakra > 80):",
  ninjasPoderosos.map((p) => p.nome),
);
console.log("2. Kekkei Genkai:", listaKekkei);
console.log("3. Chakra Ninja Renegado:", chakraForaDaLei);
console.log("4. Soma idades:", somaIdades);
console.log("5. Elite Folha:", eliteFolha);
console.log(
  "6. Maior razão:",
  personagemMaiorRazao.nome,
  "| Menor razão:",
  personagemMenorRazao.nome,
);

console.log(
  "7. Sannins:",
  sannins.map((p) => p.nome),
);
console.log(
  "8. Fora da Folha:",
  foraDaFolha.map((p) => p.nome),
);
console.log(
  "9. Com sobrenome:",
  comSobrenome.map((p) => p.nome),
);
console.log(
  "10. 17 anos:",
  dezesseteAnos.map((p) => p.nome),
);
console.log("11. Idades:", idades);
console.log("12. Nome - Nível:", nomeNivel);
console.log("13. Nome/Chakra:", nomeChakra);
console.log("14. Poder total:", poderTotal);
console.log("15. Nomes completos:", nomesCompletos);
console.log(
  "16. Jovens da Folha:",
  jovensDaFolha.map((p) => p.nome),
);
console.log("17. Qtd Kekkei Genkai:", quantidadeKekkei);
console.log("18. Chakras Jonin:", chakrasJonin);
console.log("19. Estatísticas chakra:", estatisticasChakra);
console.log("20. Média razão Chunin:", mediaRazaoChunin.toFixed(4));
