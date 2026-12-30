/*
Desestruturação serve para extrair valores de arrays e objetos em variáveis de forma curta e legível — sem precisar acessar propriedade por propriedade.

Na prática, ela aparece em três situações principais:
*/

//1. Pegar só o que você precisa de um objeto

//Sem desestruturação:

const usuario = [{id:1,nome:"Emmanuel",email:"Emmanuel@gmail.com",senha:123}]

const nome = usuario.nome;
const email = usuario.email;

//Com desestruturação

const { nomee, emaill } = usuario;

//2. Trocar valores de variáveis

let a = 1;
let b = 2;

[a, b] = [b, a]; // troca sem variável auxiliar

console.log(a, b); // 2, 1

//3. Pegar valores específicos de um array (pulando os que não importam)

const coordenadas = [10, 20, 30];

const [x, , z] = coordenadas; // pega o primeiro e o terceiro, pula o segundo
console.log(x, z); // 10, 30