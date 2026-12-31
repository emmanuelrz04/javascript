/*
OBJETIVO:

FAÇA UMA FUNÇÃO QUE LEIA UMA LISTA DE OBJETOS E RETORNE APENAS AQUELES USUÁRIOS QUE TEM A CONTA ATIVADA
*/

let usuarios = [
    {nome:"Emmanuel",idade:22,contaAtivada:true},
    {nome:"Claudio",idade:30,contaAtivada:false},
    {nome:"Leide",idade:28,contaAtivada:true},
    {nome:"Leonardo",idade:21,contaAtivada:false}
]

function verificarConta(){
    let contas = usuarios.filter((u) =>{
        return u.contaAtivada === false
    })

    console.log(contas)
}

verificarConta()
