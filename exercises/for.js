//1
var meses;
meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio"];
    
for (let i = 0; i < meses.length; i++) {
    console.log(meses[i]);
}

//2
for (let i = 0; i < meses.length; i++) {
    
    let primeraLetra = meses[i].substring(0,1);

    console.log(primeraLetra.toUpperCase() + meses[i].substring(1));
}

//3
var sentence = "";
for (let i = 0; i < meses.length; i++) {
    sentence += meses[i]+ " ";
}
console.log(sentence)

//4
var array = [];
var contador = 0;
for (let i = 0; i < 10; i++) {
    array[i] = contador;
    contador++;
}
console.log(array)