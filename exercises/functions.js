//1
var primera, segunda, tercera;

primera = 1;
segunda = 2;

function suma(primera, segunda)
{
    tercera = primera + segunda;
    
    console.log(tercera);
    validateIntergerMejor(tercera);
}

suma(primera, segunda);

//2
var primera, segunda, tercera;

primera = 4;
segunda = 3;

function suma1(primera, segunda)
{
    if(typeof primera === "number" && typeof segunda === "number")
    {
        tercera = primera + segunda;
        console.log(tercera);
    }
    else
    {
        console.log(NaN)
    }
    
    
}

suma1(primera, segunda);

//3
var valor = 3.5;
var bool;
function validateInterger(valor){

    if(valor === parseInt(valor))
    {
        bool = true;
        console.log(bool);
    }
    else    {
        bool = false;
        console.log(bool);
    }
}

validateInterger(valor);

//4
var valor1 = 3.3;

function validateIntergerMejor(valor1){

    if(valor1 === parseInt(valor1))
    {
        bool = true;
        console.log(bool);
    }
    else    {
        bool = false;
        console.log(bool);
        alert("El número no es entero");
        console.log(valor1 + " redondeado a " + Math.round(valor1));

    }

}

validateIntergerMejor(valor1);

//5
var primera, segunda, tercera;

primera = 1.9;
segunda = 2.6;

function suma(primera, segunda)
{
    tercera = primera + segunda;
    
    console.log(tercera);
    validateIntergerMejor(tercera);
}

suma(primera, segunda);
