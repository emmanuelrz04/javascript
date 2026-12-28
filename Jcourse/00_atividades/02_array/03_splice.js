/*
Exercício 3 — Substituir um item

Crie um array [10, 20, 30, 40] e use splice para substituir o 20 por 25. O array final deve ser [10, 25, 30, 40].
*/

let numeros = [10,20,30,40];

numeros.splice(1,1,25);
console.log(numeros);