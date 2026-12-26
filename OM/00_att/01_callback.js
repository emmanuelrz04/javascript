
let dizerDuasVezes = function(acao){
    acao();
    acao();
}

dizerDuasVezes(function(){
    console.log("oi");
});