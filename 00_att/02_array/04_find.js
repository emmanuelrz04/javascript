/*
Exercício 3 — Retornar apenas o nome do usuário encontrado

Use find para achar o usuário com id igual a 3 e mostre no console apenas o nome dele (não o objeto inteiro).
*/

const usuarios = [
    { id: 1, nome: "Emmanuel" },
    { id: 2, nome: "Lenora" },
    { id: 3, nome: "Carlos" }
];

let user = usuarios.find(function(u){
    return u.nome
})

console.log(user.nome);