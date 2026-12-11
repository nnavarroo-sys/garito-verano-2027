// Dirección del servidor de la Temporada de Verano 2027 en Google Apps Script (Implementar > Gestionar implementaciones). Termina en /exec.
// Es un servidor aparte del Clausura: cada temporada guarda sus datos en su propia planilla.
// Si se deja vacía, la página muestra la copia de datos que trae index.html y no tiene modo organizador.
window.LIGA_API = 'https://script.google.com/macros/s/AKfycbx1IqDb89C85L4Yug33Uwy9Gm5JYuFlRtdysWCUQ8j0OhLs1NVhMPAkQ2cA6k-T93xC/exec';

// Dirección del servidor de Inscripción (la misma de su config.js). El registro de cada fecha trae de ahí las parejas
// anotadas para el mismo día. Si Inscripción no tiene una fecha ese día, o si se deja vacía, las parejas se eligen a mano.
window.INSCRIPCION_API = 'https://script.google.com/macros/s/AKfycbw70KTop37h2qgeGTTvL_Fy-ho-gCNxD9RaJIXeBVSXNB91NCjFhy7qtN-bgRJc6c8/exec';
