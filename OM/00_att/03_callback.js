
let executarComMensagem = function(mensagem, acao){
    acao(mensagem);
}

executarComMensagem("Olá mundo", function(m){
    console.log(m);
})