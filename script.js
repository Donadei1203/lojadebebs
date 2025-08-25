let produtos=[]

fetch('produtos.json').then(resposta => resposta.json()).then(corpo => {
    produtos=corpo
    mostrarProduto(0)
})

function mostrarProduto(indice) {
    const produto = produtos[indice]
    console.log(produto)
    console.log(indice)
    document.getElementById('nome').innerHTML = produto.nome
    document.getElementById('imagem').innerHTML = produto.imagem
}

function comprar() {
    var produtoescolhido = document.getElementById('nome').innerText
    alert(`Você comprou ${produtoescolhido}`)
}