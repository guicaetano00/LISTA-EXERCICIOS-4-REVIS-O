const teclado = require(`prompt-sync`)();

const escolha: number = parseFloat(teclado(`Digite qual o número: `));

for(let i = 1; i <= escolha; i++) {
    if( i % 2 !== 0)
    console.log(i);
}