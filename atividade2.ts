const teclado = require(`prompt-sync`)();

let num: number = parseInt(teclado(`Quantos numero vai digita: `));

for(let i = 0; i < num; i++) {
    let x: number = parseInt(teclado(`Digite o número: `));
    if(x >= 10 && x <= 20) {
        console.log(`Número ${x} é in`);
    } else {
        console.log(`Número ${x} é out`);
    }
}