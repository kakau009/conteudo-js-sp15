// Objetos

// Construtores de Objetos

// const pessoa = {
//   nome: "Kauany",
//   sobrenome: "Arifa",
//   idade: 19,
//   altura: 1.70,
// };

function Pessoa(nome, sobrenome, idade, altura) {
  this.nomePessoa = nome;
  this.sobrenomePessoa = sobrenome;
  this.idadePessoa = idade;
  this.alturaPessoa = altura;
}

const minhaPessoa = new Pessoa("Kauany", "Arifa", 19, 1.70);

const meuIrmao = new Pessoa("Howard", "Vinicius", 5, 1.10);

console.log(minhaPessoa);
console.log(meuIrmao);

meuIrmao.carro = "Ferrari";
minhaPessoa.moto = "Siena";

console.log(Pessoa);