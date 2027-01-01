/*
A desestruturação de arrays serve para pegar valores de um array e guardar em variáveis, usando a posição (índice) em vez do nome da propriedade.

AVISO! NO REACT ISTO É OBRIGATÓRIO
*/

let nomes = ["Emmanuel","Clara","Regina","Leandro"]

let [nomeA, nomeB, nomeC] = nomes;

console.log(nomeA); //Emmanuel
console.log(nomeB); //Clara
console.log(nomeC); //Regina