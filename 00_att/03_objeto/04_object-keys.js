
let usuario = {
    nome:"Emmanuel",
    idade:22,
    falar:()=>{
        console.log("Está falando")
    }
}

let obj = Object.keys(usuario).map(function(u){
    return u +": "+ usuario[u]
})

console.log(obj)