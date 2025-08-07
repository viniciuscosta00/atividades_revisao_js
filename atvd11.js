const prompt = require("prompt-sync")()
let chinchilas = parseInt(prompt("Informe o a quantidade de chinchilas: "))
let primeiro_ano = chinchilas * 3
let segundo_ano = primeiro_ano * 3
let terceiro_ano = segundo_ano * 3
let quarto_ano = terceiro_ano * 3
let quinto_ano = quarto_ano * 3

console.log("A quantidade de chinchilas nos proximos 5 anos serão: ")
console.log("Primeiro ano: ",primeiro_ano, "chinchilas\nSegundo ano: ",segundo_ano, "chinchilas\nTerceiro ano: ",terceiro_ano,"chinchilas", "Quarto ano: ",quarto_ano, "chinchilas\n", "Quinto ano: ", quinto_ano,"chinchilas")