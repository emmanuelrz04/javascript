/*
Exercício 4 — Remover o último item com splice

Crie um array [1, 2, 3, 4, 5] e use splice para remover o último item (5), sem usar pop. Mostre o array final e o item removido.
*/

let numeros = [1,2,3,4,5];

numeros.splice(-1,1)
console.log(numeros);