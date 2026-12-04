// Objetos

// Objeto simples no JavaScript
const carro = {
  marca: "Ferrari",
  modelo: F40,
  cor: "Vermelho",
  ano: 1987,
};

console.log(carro.marca);
console.log(carro.modelo);
console.log(carro.cor);
console.log(carro.ano);

console.log("");

const pessoa = {
  nome: "Kauany",
  peso: 58,
  altura: 1.70,
  registro: 99999999966,
  idade: 19,
  emprego: true,
  exibirInformacoes: function () {
    
    let saidaEmprego = (this.emprego === true) ? "Sim" : "Não";
    
    return `
      Meu nome é: ${this.nome}
      Minha idade é: ${this.idade}
      Minha altura é: ${this.altura}
      Eu trabalho?: ${saidaEmprego}
      Eu peso: ${this.peso} kg
      E meu número de registro é: ${this.registro}
    `;
  },
};

console.log(pessoa.exibirInformacoes());

console.log(document);