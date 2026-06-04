//1
var meses;

meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"] 

console.log(meses[4], meses[10]);

//2
console.log(meses.sort());

//3
meses.push("mes inventado final");
meses.unshift("mes inventado principio");
console.log(meses);

//4
console.log(meses.reverse());

//5
console.log(meses.join("-"));

//6
meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

console.log(meses.slice(4, 9));