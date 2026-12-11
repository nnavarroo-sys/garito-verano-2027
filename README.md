# Liga El Garito · Temporada de Verano 2027

Página de la Temporada de Verano 2027 de la Liga El Garito: fechas con su torneo completo, jugadores y estadísticas. **No tiene puntos ni ranking.**

- Página: https://nnavarroo-sys.github.io/garito-verano-2027/
- La página del Clausura 2026 sigue en https://nnavarroo-sys.github.io/liga-el-garito/ y no se toca.

## Qué tiene

- **Fechas sin número.** Cada fecha tiene un nombre (por ejemplo «Open de Verano») y un día. El organizador las agrega con «Agregar fecha» y puede cambiar el nombre y el día cuando quiera. Una fecha que todavía no se juega se puede borrar.
- **Torneos en los mismos formatos del Clausura:**
  - 8 parejas en 4 canchas
  - 10 parejas en 5 canchas
  - 12 parejas en 6 canchas
  - 16 parejas en 8 canchas
  - 22 parejas en 11 canchas
  - 24 parejas en 12 canchas
- **Torneo completo:** registro, tómbola en vivo, grupos, canchas, resultados partido a partido, copas y clasificación final. Al cerrar la fecha quedan los puestos del 1° al último y sus estadísticas.
- **Jugadores:** la misma lista del Clausura 2026, con sus nombres y lados. Se pueden agregar, editar y quitar.
- **Estadísticas** de la temporada y de cada fecha.

## Cómo se usa (organizador)

1. Al final de la página, toca **Soy el organizador** y escribe el PIN.
2. En **Fechas**, toca **Agregar fecha**. Escribe el nombre y elige el día y el formato.
3. El día de la fecha, toca **Armar torneo**, completa el registro y haz la tómbola en vivo.
4. Carga los resultados. Cuando termine el torneo, ve a **Final** y toca **Cerrar fecha**.

Los cambios se guardan solos en Google y los jugadores los ven al momento.

## Registro e Inscripción

El registro trae las parejas desde la app de Inscripción, buscando la fecha que tenga el mismo día. Si Inscripción no tiene una fecha ese día, las parejas se eligen a mano en el registro.

## Instalación (una vez)

El servidor es un proyecto de Google Apps Script aparte del Clausura, con su propia planilla, **El Garito · Verano 2027 · Datos**.

1. En https://script.google.com crea un proyecto nuevo, llámalo *Liga El Garito · Verano 2027* y pega el contenido de `Codigo.gs`.
2. En el editor, cambia `PIN_ORGANIZADOR` por tu PIN. No lo subas a GitHub.
3. Ejecuta `setup()` una vez y acepta los permisos. Se crea la planilla.
4. Ve a **Implementar → Nueva implementación → Aplicación web**, con «Ejecutar como: Yo» y «Quién tiene acceso: Cualquier usuario».
5. Copia la dirección que termina en `/exec` y pégala en `config.js`, en `window.LIGA_API`.
6. Abre la página y entra como organizador. La primera vez se suben solos los jugadores.

## La planilla

- **Resultados:** una fila por jugador y fecha cerrada, con el día, el nombre de la fecha, el puesto y el compañero.
- **Jugadores:** fechas jugadas, fechas ganadas, podios y mejor puesto de cada jugador.
- **Registro:** qué se cambió y cuándo.
- **Respaldos:** copias de seguridad. Se restauran desde Ajustes → Datos en Google.
- **Datos:** los datos de la página. No editar.
