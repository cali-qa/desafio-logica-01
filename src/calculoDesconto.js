//Escrever uma função para fazer o cálculo no qual a pessoa tenha que informar o valor da compra e o desconto e retornar o valor final da compra.
//Depois escrever outro arquivo chamando essa função

//função que retorna o resultado do cálculo do valor da compra com o desconto
function calcularValorDaCompraComDesconto(valorDaCompra, desconto){
    const valorDaCompraComDesconto = valorDaCompra - desconto;
    return valorDaCompraComDesconto;

}
//Exportando a função
module.exports = {
    calcularValorDaCompraComDesconto
}

