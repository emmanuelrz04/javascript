/*
Exercício 1 — Encontrar por ID

Use find para encontrar e mostrar no console o usuário com id igual a 2.
*/
const usuarios = [
    { id: 1, nome: "Emmanuel" },
    { id: 2, nome: "Lenora" },
    { id: 3, nome: "Carlos" }
];


let user = usuarios.find(function(u){
    return u.id === 2
})

console.log(user);