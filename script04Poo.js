class Veiculo {
    constructor(marca, modelo, precisaManutencao){
        this.marca = marca
        this.modelo = modelo
        this.precisaManutencao = precisaManutencao
    }
}
class Empresa{
    constructor(){
        this.veiculos = []
    }
    adicionarVeiculo(veiculo){
       this.veiculos.push(veiculo)
    }
    listaManutencao(){
        return this.veiculos.filter((veiculo) => veiculo.precisaManutencao)
    }
}
const carro01 = new Veiculo("GM", "Montana", false) 
const carro02 = new Veiculo("VW", "Parati", true) 
const carro03 = new Veiculo("VW", "Santana", true)

const veiculos = new Empresa()

veiculos.adicionarVeiculo(carro01)
veiculos.adicionarVeiculo(carro02)
veiculos.adicionarVeiculo(carro03)

console.log(veiculos.listaManutencao())