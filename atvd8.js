const prompt = require("prompt-sync")()
let valor_conta = parseInt(prompt("Digite o valor da conta: "))
let clientes = parseInt(prompt("Informe a quantidade de clientes: "))

let valor_por_cliente = valor_conta / clientes

console.log("O valor por cliente é: ", valor_por_cliente)