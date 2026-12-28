/*
O splice() serve para alterar um array diretamente — ele pode remover, adicionar ou substituir itens em qualquer posição. E o mais importante: ele modifica o array original (não cria um novo).
*/


let nomes = ["Emmanuel","Ricardo","Araujo","Julia","Gabriel"];
//nomes.splice(índice, delete, elemento1, elemento2, elemento3);

//OS 3 PRINCIPAIS USOS

//1) Remover items

const frutas = ["Maçã","Banana","Uva","Laranja"];
console.log(frutas)



frutas.splice(1,2);
console.log(frutas);

console.log("----")

//2) Adicionar itens em qualquer posição

const produtos = ["TV","Celular","Tablet"];
console.log(produtos);

produtos.splice(1,0,"Geladeira")
console.log(produtos)

console.log("----")

//3) Substituir itens

let marcas = ["Coca-cola","Pepsi","Fanta"];
console.log(marcas)

marcas.splice(1,1,"Brama");
console.log(marcas)