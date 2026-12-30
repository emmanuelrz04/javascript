/*
Exercício 2 — Encontrar por nome

Use find para encontrar e mostrar no console o usuário com nome igual a "Emmanuel".
*/
const usuarios = [
    { id: 1, nome: "Emmanuel" },
    { id: 2, nome: "Lenora" },
    { id: 3, nome: "Carlos" }
];

let user = usuarios.find(function(u){
    return u.nome === "Emmanuel";
})

console.log(user);