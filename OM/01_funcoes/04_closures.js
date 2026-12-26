const criarSaudacao = function(saudacao) {
  return function(nome) {
    return saudacao + ", " + nome + "!";
  };
};

const ola = criarSaudacao("Olá");
const tchau = criarSaudacao("Tchau");

console.log(ola("Ana"));   // "Olá, Ana!"
console.log(tchau("Ana")); // "Tchau, Ana!"