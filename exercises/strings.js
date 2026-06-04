//1
var minusculas;
var mayusculas;

minusculas = "minusculas";
mayusculas = minusculas.toUpperCase();

console.log(mayusculas);

//2
var recorte;

recorte = minusculas.substring(0, 5);
console.log(recorte);

//3
var recorte2;

recorte2 = minusculas.substring(7);
console.log(recorte2);

//4
var MayusculaMinuscula;
var recorte3;
var recorte4;

recorte3 = minusculas.substring(0,1);
recorte4 = minusculas.substring(1,10);
MayusculaMinuscula = recorte3.toUpperCase() + recorte4;
console.log(MayusculaMinuscula);

//5
var espacios;
espacios = "Necesito jugar";

console.log(espacios.indexOf(" "))

//6

var espaciosLindo;
var PrimeraLetra;
var SegundaLetra;
var PosicionEsp;

PrimeraLetra = espacios.substring(0, 1);

PosicionEsp = espacios.indexOf(" ");

SegundaLetra = espacios.substring(PosicionEsp+1, PosicionEsp+2);

espaciosLindo = PrimeraLetra.toUpperCase() + espacios.substring(1, PosicionEsp) + " " + SegundaLetra.toUpperCase() + espacios.substring(PosicionEsp+2)

console.log(espaciosLindo);