class Produto{
    constructor(nome, preco){
        this.nome = nome
        this.preco = preco

    }
}
class Carrinho {
    constructor(){
    // Array que armazena os objetos do produto
    this.itens = []
    }
    //Método para adicionar um produto no carrinho
adicionarProduto(produto){
    this.itens.push(produto)
}
  calcularTotal() {
    return this.itens.reduce((total, produto) => total + produto.preco, 0)
  }
}

const produto1 = new Produto("Notebook", 3500.00)
const produto2 = new Produto("Mouse", 150.00)

meuCarrinho = new Carrinho()

meuCarrinho.adicionarProduto(produto1)
meuCarrinho.adicionarProduto(produto2)

console.log(meuCarrinho.itens)
console.log(`Total do Carrinho: R$ ${meuCarrinho.calcularTotal().toFixed(2)}`)