/*
Crie uma função chamada executarDuasVezes que recebe uma função como argumento e chama essa função duas vezes.

Depois, use executarDuasVezes passando um callback que mostre "Oi!" no console.
*/

let executarDuasVezes = function(gesto){
    gesto();
    gesto()
}

executarDuasVezes(function(){
    console.log("oi")
});

/*
A pergunta é justa: "se eu posso só chamar console.log("oi") duas vezes, por que complicar com callback?"

A resposta é: callback serve para quando você não sabe, na hora de escrever a função, o que precisa ser feito. Você deixa para quem usa a função decidir.
*/