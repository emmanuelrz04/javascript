/*
O que são callbacks? 

Um callback é uma função passada como argumento para outra função, que essa outra função chama depois (ou na hora, dependendo do caso).

Para que servem?
*/

//1) Executar 2 vezes:

console.log("Executar 2 vezes")
console.log("----------")

let duasVezes = function(acao){
    acao();
    acao();
}

duasVezes(function(){
    console.log("Ação realizada");
})

console.log("----------")

//2) Passar um valor para o callback

console.log("Passando um valor para o callback")
console.log("----------")

const executarComValor = function(valor, acao) {
  acao(valor);
};

executarComValor(5, function(n) {
  console.log(n * 2); // 10
});