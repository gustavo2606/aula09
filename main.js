let manualBike = {
    nome: "bicicleta",
    tipo: "transporte",
    marcha:  "marcha unica",
    rodas: 2,
    velocidade: "32km",
    validacaoManual:  function() {
        return `manual de uma ${this.nome}, tipo ${this.tipo} marcha ${this.marcha} rodas ${this.velocidade}`
    }
}

console.log(manualBike.validacaoManual())