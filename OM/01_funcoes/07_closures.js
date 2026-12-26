

function contador(){
    let numero = 0;

    return function(){
        numero ++;
        return numero;
    }
}

let variavel = contador();

console.log(variavel());
console.log(variavel());
console.log(variavel());