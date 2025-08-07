const teclado = require(`prompt-sync`)();

let num: number = parseInt(teclado(`Digite um número para calcular o fatorial: `));
let fatorial: number = 1;

for(let i = num; i > 0; i--) {
    fatorial *= i;
}
console.log(`O fatorial de ${num} é ${fatorial}. `);