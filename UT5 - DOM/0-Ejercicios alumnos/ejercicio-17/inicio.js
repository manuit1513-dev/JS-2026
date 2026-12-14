const DATOS_FORMULARIO =
  '{"campos": [{"label": "Código ciclo","id": "codCiclo","name": "codCiclo","obligatorio": true}, {"label": "Descripción ciclo","id": "desCiclo","name": "desCiclo","obligatorio": true},{"label": "Observaciones","id": "observaciones","name": "observaciones","obligatorio": false}]}';


const datos = JSON.parse(DATOS_FORMULARIO);
const boton = document.getElementById('validar');

for (const campo of datos.campos) {
  const p = document.createElement('p');

  let label = document.createElement('label');
  label.setAttribute('for', campo.id);
  label.textContent = campo.label;

  let input = document.createElement('input');
  input.id = campo.id;
  input.name = campo.name;
  if (campo.obligatorio) {
  input.setAttribute('required', '');
  }

  p.append(label, input);
  boton.before(p);        
}