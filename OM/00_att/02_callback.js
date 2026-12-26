
let dizerDuasVezes = function(acao){
    acao();
}

dizerDuasVezes(function(n){
    console.log(2 * 2);
})