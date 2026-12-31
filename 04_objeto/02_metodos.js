

let pessoa = {
    nome:"Emmanuel",
    idade:20,
    falar: function(assunto = "Nada"){ //O this.nome não funciona com arrowfun
        console.log(`${this.nome} falou sobre o assunto: ${assunto}`)
    }
}

pessoa.falar("futebol");