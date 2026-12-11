// A)
const elemento = document.getElementById("prueba");

if (elemento.nodeType === 8) {
  console.log("Comentario");
} else if (elemento.nodeType === 1) {
  console.log("Elemento HTML");
}

const elemento2 = document.getElementById("prueba");

switch (elemento2.tagName) {
  case "INPUT":
    console.log("Es un input");
    break;
  case "LABEL":
    console.log("Es un label");
    break;
  case "BUTTON":
    console.log("Es un button");
    break;
}

// B)
//Indica si la siguiente sentencia es correcta. Si no lo es, ¿qué modificación harías?
elemento.textContent = "Hola" + "<br>";
//elemento.textContent =  "Hola\n" ya que es sin etiquetas

//¿Qué ocurre al ejecutar cada una de estas sentencias? ¿Cuál es peligrosa si el texto lo escribe el usuario? ¿Por qué?
div.innerHTML = '<img src="x" onerror="alert(1)">'; // si el texto no es valido lo corrige
div.textContent = '<img src="x" onerror="alert(1)">'; //Puede llevar incluido etiquetas que sean malas

// C)
<ul id="Linux">
  <li>Ubuntu</li>
  <li>Mint</li>
  <li>Debian</li>
  <li>Red Hat</li>
</ul>;
const elemento = document.querySelector("#Linux li");

const frase = `${elemento.textContent} es una distribución de ${elemento.parentElement.id}`;
