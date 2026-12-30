/*
Pergunta que ele responde: "qual é o primeiro item que passa nessa condição?"
Retorna: o próprio item (não o índice) ou undefined se nenhum passar.
*/

const numeros = [1,2,3,4];

let valor = numeros.find(function(n){
    return n > 2;
})

console.log(valor);

//USANDO OUTRO EXEMPLO

const usuarios = [
    {id:1, nome:"Emmanuel"},
    {id:2, nome:"Lenora"}
]

let user = usuarios.find(function(u){
    return u.id == 2;
})

console.log(user);