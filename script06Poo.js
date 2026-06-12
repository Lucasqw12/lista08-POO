class Conta{
    constructor(titular, saldo){
        this.titular = titular
        this.saldo = saldo
    }

    // Adiciona dinheiro ao saldo
    depositar(valor){
        this.saldo += valor
    }

    // Remove dinheiro do saldo
    sacar(valor){

        // Verifica se existe saldo suficiente
        if(valor > this.saldo){
            return "Saldo insuficiente"
        }

        // Diminui o saldo
        this.saldo -= valor

        return `Saque de R$${valor} realizado com sucesso`
    }

    // Transfere dinheiro para outra conta
    transferir(valor, contaDestino){

        // Verifica saldo antes da transferência
        if(valor > this.saldo){
            return "Transferência não permitida"
        }

        // Retira dinheiro da conta atual
        this.sacar(valor)

        // Adiciona dinheiro na conta destino
        contaDestino.depositar(valor)

        return `Transferência de R$${valor} realizada com sucesso`
    }
}

// Criação das contas
const conta01 = new Conta("Gabriel", 5000)
const conta02 = new Conta("Jailson", 8000)

// Transferência
console.log(conta01.transferir(1000, conta02))

// Saldo atualizado das contas
console.log(conta01.saldo)
console.log(conta02.saldo)