

let executarComValor = function(valor, acao){
    acao(valor);
}

executarComValor(5, function(n){
    console.log(n *2);
});