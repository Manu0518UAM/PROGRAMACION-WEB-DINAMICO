console.log("¡Hola, mundo!");

//variables
let nombre = "Ana";
let edad = 21;
let peso = 70.20;

console.log(nombre, edad, peso);

let texto= "Esta es una cadena de texto";
let numero=42;
let booleano=true;
let arreglo=[1,2,3];
// JSON --> JavaScript Object Notation
let objeto={nombre:"Juan", edad:30};

//Funciones
function suma(a, b) {
    return a + b;
}

let resultado = suma(5, 10);
console.log("El resultado de la suma es: " + resultado);

let multiplicar = (a, b) => a * b;
function mult (a, b) {
    return a * b;
}

console.log(suma(3, 4));
console.log(multiplicar(4, 2));
console.log(mult(5, 6));

//Condicionales
let temperatura = 25;
if (temperatura > 30) {
    console.log("Hace calor");
} else if (temperatura < 10) {
    console.log("Hace frío");
} else {
    console.log("La temperatura es agradable");
}

//Bucles o ciclos
for (let i = 0; i < 5; i++) {
    console.log("Debo poner atención en clase");
}

const frutas = ["manzana", "plátano", "cereza", "mango", "papaya"];
frutas.forEach((fruta) => console.log(fruta));

//Manipulación del DOM (Documento Objeto Modelo)
document.getElementById("miBoton").addEventListener("click", function () {
    document.getElementById("miTexto").innerText = "¡Botón clickeado!";
});