/*
Crie uma função chamada executarAcao que recebe uma função como argumento e simplesmente chama essa função. Depois, use executarAcao passando um callback que mostre "Ação executada!" no console.
*/

let executarAcao = function(acao){
    acao();
}

executarAcao(function(){
    console.log("Ação executada...")
});