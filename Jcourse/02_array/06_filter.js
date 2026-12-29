//FILTRANDO PESSOAS COM APENAS 5 LETRAS

let usuarios = [
    {nome:"Emmanuel", idade:22},
    {nome:"Lucas", idade:25},
    {nome: "Luiz", idade:18}
]

let nomeCom5 = usuarios.filter(function(obj){
    return obj.nome.length >= 5;
})

console.log(nomeCom5);

//RETORNANDO PESSOAS COM MAIS DE 20 ANOS

let idadeMaior = usuarios.filter(function(obj){
   return obj.idade >= 20;
})

console.log(idadeMaior)