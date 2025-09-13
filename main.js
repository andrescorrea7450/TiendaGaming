//Primer Ejercicio
let numero1 = 1;
let numero2 = 5;
let resultado;
if(numero1 === numero2){
    resultado = numero1 * numero2;
}else if(numero1 > numero2){
        resultado = numero1 - numero2;
}else{
    resultado = numero1 + numero2;
}
console.log("El resultado es: ", resultado);

//Segundo Ejercicio
let numerouno = 4;
let numerodos = 8;
let numerotres = 2;
let mayor;
let explicacion;
//Usé condicionales para esta operacion, dando como tal el mismo dialogo, con resultados distintos dependiendo del numero, si es mayor el uno del otro
if(numerouno > numerodos && numerotres){
    mayor = numerouno;
    explicacion = `Debido a que el numero $${numerouno} es mayor que  $${numerodos}  y $${numerotres}`;
}else if(numerodos > numerouno && numerotres){
    mayor = numerodos;
    explicacion = `Debido a que el numero $${numerodos} es mayor que  $${numerouno}  y  $${numerotres}`;
}else{
    mayor = numerotres;
    explicacion = `Debido a que el numero $${numerotres} es mayor que $${numerouno}  y $${numerodos}`;
}

console.log(`El número mayor es ${mayor}, ${explicacion}.`);

//Tercer Ejercicio
const horasTrabajadas = 55; 
const valorHora = 7450;        

const horaNormal = 40; 
let pagoNormal = horaNormal * valorHora;

let pagoDobles = 0;
let pagoTriples = 0;

// Si hay horas extras, se calculan con condicional y con el bucle for
if (horasTrabajadas > horaNormal) {
    const horasExtras = horasTrabajadas - horaNormal;

    for (let i = 1; i <= horasExtras; i++) {
        if (i <= 8) {
            pagoDobles += valorHora * 2; // Primeras 8 horas extras al doble
        } else {
            pagoTriples += valorHora * 3; // Las demás al triple
        }
    }
}

const pagoTotal = pagoNormal + pagoDobles + pagoTriples;

// Mediante el console, los resultados del total de horas se reflejan dando el resultado de las horas
console.log(`Horas normales: ${horaNormal} -> $${pagoNormal}`);
console.log(`Pago por horas al doble: $${pagoDobles}`);
console.log(`Pago por horas al triple: $${pagoTriples}`);
console.log(`Pago total: $${pagoTotal}`);

//Cuarto Ejercicio
const ValorMensual = 1650000;
const AniosdeAntiguedad = 7;
let Porcentaje = 0;
//Creamos las condicionales para verificar el tiempo de antiguedad del empleado en dicha empresa
if(AniosdeAntiguedad < 1){
    Porcentaje = 0.05;
}else if(AniosdeAntiguedad >= 1 && AniosdeAntiguedad < 2){
    Porcentaje = 0.07;
}else if(AniosdeAntiguedad >=2 && AniosdeAntiguedad < 5){
    Porcentaje = 0.10;
}else if(AniosdeAntiguedad >= 5 && AniosdeAntiguedad < 10){
    Porcentaje = 0.15;
}else{
    Porcentaje = 0.20;
}
//Se crean dos variables para multiplicar el salario mensual minimo mediante la condicional y el porcentaje por tiempo de antiguedad
const Minimo = ValorMensual * Porcentaje;
const Totalidad = AniosdeAntiguedad * Minimo;

console.log(`Antiguedad: $${AniosdeAntiguedad} Años`);
console.log(`Salario Mensual: $${ValorMensual}`);
console.log(`Ingreso por Antiguedad: $${Minimo}`);
console.log(`Total de Ingresos: $${Totalidad} Al mes`);

//Quinto Ejercicio

const url = 'https://jsonplaceholder.typicode.com/posts';


const getData = ()=>{
    fetch(url)
    .then(response=>response.json())
    .then(result=>console.log(result))
    .catch(error=>console.error(error))
}

getData();

/*Las funciones asincronas que hemos visto son:
Las promesas entre este el fetch
los temporizadores como el SetTimeOut, SetInterval y
Ahora veremos el asinc-await*/
async function getDatos(){
    const response = await fetch(url);
    const result = response.json();
    console.log(result);
}

(async () => {
    try{
        const response = await fetch ('http://jsonplaceholder.typicode.com/posts',{
            method = 'POST',
            headers:{
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
                userId : 1
            })
        })
        console.log('Este es el codigo de estado de la promesa: ${response.status}');
        const result = await response.json
    }
}