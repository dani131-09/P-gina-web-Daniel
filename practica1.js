alert("Esto es JavaScript")
alert("Esto va en la 1ª línea, \n y esto en la 2ª línea");
var edad = 17; 
var saludo = "Tengo 17 años"; 
var esEstudinate = true;
document.write(saludo + "<br>"); 
var precioProducto = 15;
var cantidadComprada = 3;
var costeTotal = precioProducto * cantidadComprada;

var resumen = "El coste de clases particulares al mes: " + 15 + "euros";
document.write(resumen + "<br>")
var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida = "Bienvenido/a a nuestra web," + nombreUsuario;

document.write(mensajeBienvenida + "<br>");
var numeroAleatorio = Math.round(Math.random() * 10)
var resultadoTextual = "El número aleatorio generado es: " + numeroAleatorio;
document.write(resultadoTextual + "<br>");
var edadUsuario = parseInt(prompt("Dime tu edad"));

if (edadUsuario >= 18) {
    document.write("Acceso concedido: Eres mayor de edad " + "<br>" );
} else {
    document.write("Acceso restringido: Eres mayor de edad." + "<br>");
}

function ejecutarMensaje() {
    alert("¡Estupendo! El botón ha ejecutado la función correctamente.");
}
function escribe() {
    var textoIngresado = document.getElementsByName('cuadro1')[0].ariaValueMax;
    document.write("Has indicado que tu asignatura favorita es: " + textoIngresado);
}