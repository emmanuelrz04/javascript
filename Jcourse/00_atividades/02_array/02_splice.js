/*
Exercício 2 — Adicionar no meio

Crie um array ["azul", "verde"] e use splice para adicionar "vermelho" entre eles. O array final deve ser ["azul", "vermelho", "verde"].
*/

let cores = ["Azul","Verde"];

cores.splice(1,0,"Vermelho")
console.log(cores);