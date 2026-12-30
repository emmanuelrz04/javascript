/*
Exercício 4 — Tratar quando o usuário não existe

Use find para procurar um usuário com id igual a 99. Como ele não existe, find retorna undefined. Mostre no console a mensagem "Usuário não encontrado" se o resultado for undefined, e o nome do usuário se existir.
*/

const usuarios = [
    { id: 1, nome: "Emmanuel" },
    { id: 2, nome: "Lenora" },
    { id: 3, nome: "Carlos" }
];

let user = usuarios.find(function(u){
    return u.id === 99;
})

if(user === undefined){
    console.log("Usuário não encontrado");
}