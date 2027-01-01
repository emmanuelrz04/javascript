/*
A desestruturação de arrays serve para pegar valores de um array e guardar em variáveis, usando a posição (índice) em vez do nome da propriedade.

AVISO! NO REACT ISTO É OBRIGATÓRIO
*/

//EXEMPLO COM NOMES
let nomes = ["Emmanuel","Clara","Regina","Leandro"]

let [nomeA, nomeB, nomeC] = nomes;

console.log(nomeA); //Emmanuel
console.log(nomeB); //Clara
console.log(nomeC); //Regina

console.log("----------")

//1)PEGAR O PRIMEIRO E IGNORAR O RESTO

let numeros = [10,20,30,40];

let [num1,num2] = numeros
console.log(`Números coletados do array: ${num1 + num2}`) //