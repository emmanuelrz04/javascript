/*
array.splice(indiceInicial, quantidadeParaRemover, item1, item2, ...)
*/

let nomes = ["Emmanuel","Vini","Clara"]

let lista = nomes.splice(0,1); // REMOVE EMMANUEL
console.log(nomes)

console.log("----------")

let nomees = ["Emmanuel","Vini","Clara"];

nomees.splice(1,1,"Ronaldo"); //TROCA O VINI POR RONALDO
console.log(nomees);

console.log("----------")

let names = ["Emmanuel","Vini","Clara"];

names.splice(1,2); //SOBRA SÓ O EMMANUEL
console.log(names);

console.log("----------")

namees = ["Emmanuel","Vini","Clara"];

namees.splice(3,0,"Marcelo"); //ADICIONA MARCELO NO FINAL (INDICE 4)
console.log(namees);