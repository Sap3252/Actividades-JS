//1
var random;
random = Math.random();

if(random < 0.5){
    console.log(random + " menor que 0.5");
}
else
    console.log(random + " mayor que 0.5");


//2
var edad;

edad =  Math.floor(Math.random() * 101)

console.log(edad);

if(edad <= 2)
{
    console.log("Bebe");
}
else if(edad <= 12 && edad > 2)
{
    console.log("Niño");
}
else if(edad <= 19 && edad > 12)
{
    console.log("Adolecente");
}
else if(edad <= 30 && edad > 19)
{
     console.log("Joven");
}
else if(edad <= 60 && edad > 30)
{
     console.log("Adulto");
}
else if(edad <= 75 && edad > 60)
{
     console.log("Adulto Mayor");
}
else if(edad <= 100 && edad > 75)
{
     console.log("Anciano");
}

