const prompt = require("prompt-sync")()
let valor_jantar = parseInt(prompt("Informe o valor do jantar: "))

let taxa_garcom = valor_jantar / 10
let valor_total = valor_jantar + taxa_garcom

console.log("O valor total do jantar + a taxa do Garçom é: ", valor_total)
