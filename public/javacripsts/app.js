// Interacciones en cliente con JavaScript vanilla (HU3 y HU6)

// HU3: Filtrar camisetas del estilo seleccionado por color sin recargar
const selectorColor = document.querySelector('#filtro-color');
const tarjetasEstilo = document.querySelectorAll('#cuadricula-estilo .tarjeta');

selectorColor?.addEventListener('change', () => {
  const colorElegido = selectorColor.value;

  tarjetasEstilo.forEach((tarjeta) => {
    const coincide = !colorElegido || tarjeta.dataset.color === colorElegido;
    if (coincide) {
      tarjeta.classList.remove('oculto');
    } else {
      tarjeta.classList.add('oculto');
    }
  });
});

// HU6: Cambiar la imagen principal al pulsar una miniatura sin recargar
const imagenPrincipal = document.querySelector('#imagen-principal');
const botonesMiniatura = document.querySelectorAll('.boton-miniatura');

botonesMiniatura.forEach((boton) => {
  boton.addEventListener('click', () => {
    if (!imagenPrincipal) {
      return;
    }
    const nuevaUrl = boton.dataset.imagen;
    const nuevoAlt = boton.dataset.alt;

    if (nuevaUrl) {
      imagenPrincipal.src = nuevaUrl;
    }
    if (nuevoAlt) {
      imagenPrincipal.alt = nuevoAlt;
    }
  });
});