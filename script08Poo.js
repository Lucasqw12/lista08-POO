class Veiculo{
constructor(marca, modelo){
this.marca = marca
this.modelo = modelo
}
}

class Estacionamento{
constructor(limiteVagas){
this.limiteVagas = limiteVagas
this.veiculos = []
}


// Adiciona um veículo ao estacionamento se houver vaga
estacionar(veiculo){

    // Verifica se ainda há espaço disponível
    if(this.veiculos.length >= this.limiteVagas){
        return "Estacionamento lotado"
    }

    // Adiciona o veículo no array
    this.veiculos.push(veiculo)

    return `Veículo ${veiculo.marca} ${veiculo.modelo} estacionado com sucesso`
}


}

// Criando estacionamento com limite de vagas
const estacionamento = new Estacionamento(2)

// Criando veículos
const carro1 = new Veiculo("GM", "Onix")
const carro2 = new Veiculo("VW", "Gol")
const carro3 = new Veiculo("Ford", "Ka")

// Testes
console.log(estacionamento.estacionar(carro1))
console.log(estacionamento.estacionar(carro2))
console.log(estacionamento.estacionar(carro3)) // deve falhar por falta de vaga

console.log(estacionamento.veiculos)
