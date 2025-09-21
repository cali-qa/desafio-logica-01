const { calcularValorDaCompraComDesconto } = require('./calculoDesconto'); 

function calcularValorFinalDaCompra(valorDaCompra, desconto){
    const valorFinalDaCompra = calcularValorDaCompraComDesconto (valorDaCompra, desconto);
    return valorFinalDaCompra;
}

module.exports = {
    calcularValorFinalDaCompra
}
