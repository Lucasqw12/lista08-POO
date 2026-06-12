class Funcionario{
    constructor(nome, salarioBase){
        this.nome = nome
        this.salarioBase = salarioBase
    }
    calcularSalario(){

    }
}
class Vendedor extends Funcionario{
    constructor(nome, salarioBase, comissao){
        super(nome, salarioBase)
        this.comissao = comissao
    }
    calcularSalario(){
    return this.salarioBase + this.comissao
    }
}
class Diretor extends Funcionario{
    constructor(nome, salarioBase, bonusFixo){
        super(nome, salarioBase)
        this.bonusFixo = bonusFixo
    }
    calcularSalario(){
        return this.salarioBase + this.bonusFixo
    }
}
const vendedor = new Vendedor("Gabriel", 3000, 800)
const diretor = new Diretor("Jailson", 7000, 2500)

console.log(vendedor.calcularSalario())
console.log(diretor.calcularSalario())