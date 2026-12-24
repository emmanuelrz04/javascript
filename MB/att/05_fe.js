

let maiorIdade = function(idade){
    if(idade >= 18){
        console.log("É maior de idade");
    }
    else if(idade <= 17 && idade >= 11){
        console.log("É adolescente");
    }
    else{
        console.log("É criança");
    }
}

maiorIdade(10);