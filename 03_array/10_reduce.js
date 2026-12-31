

const produtos = [
  { nome: "Livro", preco: 50 },
  { nome: "Caneta", preco: 5 },
  { nome: "Caderno", preco: 20 }
];

const total = produtos.reduce(function(acc, p) {
  return acc + p.preco;
}, 0);

console.log(total); // 75