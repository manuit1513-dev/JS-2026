/*
  En este ejercicio NO se puede usar la propiedad style: el aspecto se cambia solo con clases.

  a) Añade la clase "caro" a las filas cuyo precio sea mayor que 100.
  b) Añade o quita la clase "agotado" según el stock sea 0 o no,
     usando classList.toggle(clase, condicion).
  c) Muestra en el párrafo #resumen cuántos productos son caros.
*/

// Tu código
const filas = document.querySelectorAll('#productos tbody tr');
let caros = 0;

for (const fila of filas) {
  const precio = Number(fila.children[1].textContent);
  const stock = Number(fila.children[2].textContent);

  if (precio > 100) {
    fila.classList.add('caro');
    caros++;
  }

  fila.classList.toggle('agotado', stock === 0);
}

document.getElementById('resumen').textContent = `Productos caros: ${caros}`;