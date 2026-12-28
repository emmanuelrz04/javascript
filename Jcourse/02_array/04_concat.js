// CONCATENANDO ARRAYS COM STRINGS
let lista1 = ["Emmanuel","Ricardo"]
let lista2 = ["Junior","de","Carlos"]
let lista3 = lista1 + lista2;
console.log(lista3)

// CONCATENANDO ARRAYS DO TIPO NUMBER
let array1 = [1,2,3];
let array2 = [4,5,6];

array3 = array1.concat(array2);
console.log(array3)

//OUTRA FORMA DE CONCATENAR ARRAY
let a1 = ["a1","b2","c3"];
let a2 = ["a4","b5","c6"];

let a3 = [...a1,"Emmanuel",...a2];
console.log(a3);

