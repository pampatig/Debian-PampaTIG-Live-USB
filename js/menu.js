(function () {
  var boton = document.getElementById('menu-toggle');
  var menu = document.getElementById('menu-principal');
  var icono = boton.querySelector('i');

  function cambiar(abrir) {
    menu.classList.toggle('open', abrir);
    boton.setAttribute('aria-expanded', abrir);
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    icono.className = abrir ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }

  boton.addEventListener('click', function () {
    cambiar(!menu.classList.contains('open'));
  });

  // Cierra el menú al elegir una sección
  menu.querySelectorAll('a').forEach(function (enlace) {
    enlace.addEventListener('click', function () { cambiar(false); });
  });

  // Cierra con la tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      cambiar(false);
      boton.focus();
    }
  });
})();
