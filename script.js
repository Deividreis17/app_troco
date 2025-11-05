function calcularTroco() {
  const valorTotal = parseFloat(document.getElementById('valorTotal').value);
  const valorPago = parseFloat(document.getElementById('valorPago').value);
  const resultado = document.getElementById('resultado');

  if (isNaN(valorTotal) || isNaN(valorPago)) {
    resultado.innerText = 'Digite valores válidos!';
    return;
  }

  const troco = valorPago - valorTotal;

  if (troco < 0) {
    resultado.innerText = 'Valor pago insuficiente!';
  } else {
    resultado.innerText = `Troco: R$ ${troco.toFixed(2)}`;
  }
}
