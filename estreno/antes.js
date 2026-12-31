// Se carga antes de pintar para que la portada empiece por el principio de la secuencia.
if (!matchMedia('(prefers-reduced-motion:reduce)').matches || /[?&]mover/.test(location.search)) document.documentElement.classList.add('mueve');
