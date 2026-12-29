/*
O que são callbacks? 

Um callback é uma função passada como argumento para outra função, que essa outra função chama depois (ou na hora, dependendo do caso).

Para que servem?
*/

//1) Executar 2 vezes:

let duasVezes = function(acao){
    acao();
    acao();
}

duasVezes(function(){
    console.log("Ação realizada");
})

//2) Passar um valor para o callback

let executarComValor = function(acao,valor){
    acao();
}