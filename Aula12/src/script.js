// Objetos

// Acessando Propriedades
const pessoa = {
  nome: "Kauany",
  ultimoNome: "Arifa",
  idade: 19,
};

let notacaoEmPonto = pessoa.nome;
console.log(notacaoEmPonto);

let meuUltimoNomePropriedade = "ultimoNome";
let acessoColchetes = pessoa[meuUltimoNomePropriedade];
console.log(acessoColchetes);

console.log("");

// Atualizando, Criando e Apagando propriedades de objeto
pessoa.nome = "Irgo";
console.log(pessoa.nome);

pessoa.anoNascimento = 2006;
console.log(pessoa.anoNascimento);
console.log(pessoa);

delete pessoa.ultimoNome;
console.log(pessoa.ultimoNome);

console.log("");

// Verificando existência de propriedades em objetos
let resultado = ("altura" in pessoa);

console.log(resultado);

console.log("");

// Objetos Aninhados
const pessoa2 = {
  nome: "Kauany",
  idade: 19,
  meuCarro: {
    marca: "Ferrari",
    modelo: "F40",
    ano: 1987,
  },
};

console.log(pessoa2);
console.log(pessoa2.meuCarro);

console.log("");

// Métodos em Objetos
const carro = {
  marca: "Siena",
  modelo: "Fiat Grand Siena",
  ano: 2013,
  acelerar: function () {
    return `O ${this.marca} ${this.modelo} acelerou.`; 
  }
};

console.log(carro.acelerar());

console.log("");

// Adicionando Método em um Objeto
carro.estacionar = function () {
  return `O ${this.marca} ${this.modelo} estacionou.`;
};

console.log(carro.estacionar());

console.log("");


console.log(this);

