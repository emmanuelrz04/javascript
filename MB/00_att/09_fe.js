

let executar = function(acao){
    acao();
    acao();
}

executar(function(){
    console.log("executou");
});