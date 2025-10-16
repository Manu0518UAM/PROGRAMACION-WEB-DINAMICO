const btn = document.getElementById('btnGuardar');
btn.addEventListener('click', function() {
    btn.value = 'Datos almacdenados';
    document.getElementById('nombre').disabled = true;
});

const b = document.getElementById('b');

const p = document.createElement('p');
p.textContent = 'Se guardo la informacion correctamente';
b.appendChild(p);

const btnNuevo = document.createElement('button');
btnNuevo.textContent = 'Borrar elemento';
b.appendChild(btnNuevo);
btn.addEventListener('click', function() {
    document.getElementById('nombre').disabled = false;

});

btnNuevo.style.color = 'white';
btnNuevo.style.backgroundColor = 'blue';
btnNuevo.style.border = '2px solid black'

const formulario = document.getElementById('formulario');
formulario.removeChild(document.getElementById('sexo1'));
formulario.removeChild(document.getElementById('sexo2'));

document.addEventListener('keydown', function(e) {
    console.log('Tecla presionada:', e.key);

    if (e.key === 'Escape') {
        console.log('Modal cerrado');
    }

    if (e.ctrlKey && e.key === 'k') {
        console.log('CRTL + K');
    }
});

//const s1 = document.getElementById('sexo1');
//s1.remove();
//const s2 = document.getElementById('sexo2');
//s2.remove();