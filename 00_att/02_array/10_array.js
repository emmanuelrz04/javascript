/*
Crie dois arrays com mais de 5 elementos e outro com menos. Faça uma função que verifica os numeros dos elementos. Se possuir menos que 5, imprima "poucos elementos" no console. Se tiver mais imprima "muitos elementos"
*/

let nomes = ["Emmanuel","Clara","Carlos","Regina","Rodrigo"]

let nomes2 = ["Rogério","Carla","Amanda"]

function verificaArray(array){
    if(array.length < 5){
        console.log("Poucos elementos")
    }
    else if(array.length >= 5){
        console.log("Muitos elementos")
    }
    else if(array.length >= 0){
        console.log("Valor inválido")
    }
}

verificaArray(nomes2)