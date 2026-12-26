
function retornaFuncao(){
    let nome = "Emmanuel";

    return function(){
        return nome;
    }
}

let funcao = retornaFuncao();
console.log(funcao())