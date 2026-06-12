# Bitacora de bugs y correcciones

Esta bitacora registra los errores encontrados durante el desarrollo, la causa probable, la solucion aplicada y la evidencia usada para comprobar la correccion.

| ID | Fecha | Error encontrado | Archivo o seccion | Causa probable | Solucion aplicada | Evidencia | Estado |
|---|---|---|---|---|---|---|---|
| 1 | 2026-06-12 | La pagina se veia sin diseno y la consola mostraba errores de modulos como Bootstrap, Chart.js y SweetAlert2. | `index.html` y `src/js/app-browser.js` | El navegador no podia resolver imports de librerias externas cuando se abria la pagina directamente o con servidor local. | Se cargaron Bootstrap, Bootstrap Icons, SweetAlert2 y Chart.js desde `index.html`; tambien se creo `src/js/app-browser.js` para usar esas librerias desde variables globales. | `index.html` carga los scripts en las lineas finales y usa `src/js/app-browser.js`. | Corregido |
| 2 | 2026-06-12 | La validacion del telefono aceptaba numeros con menos de 10 digitos. | `src/js/validaciones.js` y `src/js/app-browser.js` | La regla inicial no exigia longitud exacta. | Se ajusto `validarTelefono` para limpiar caracteres no numericos y exigir exactamente 10 digitos. | `npm run check` valida la regla y dio `16/16 verificaciones superadas`. | Corregido |
| 3 | 2026-06-12 | El formulario permitia enviar datos sin autorizar el contacto. | `src/js/validaciones.js` y `src/js/app-browser.js` | El checkbox no estaba marcado como condicion obligatoria dentro de las validaciones. | Se agrego `validarAceptaContacto` para mostrar error si el usuario no marca la autorizacion. | `npm run check` confirma la validacion de autorizacion de contacto. | Corregido |
| 4 | 2026-06-12 | La ruta de turismo aparecia como no disponible. | `db.json` y `db.original.json` | El producto "Ruta ambiental comunitaria" tenia la propiedad `disponible` en `false`. | Se cambio `disponible` a `true` para que Turismo aparezca activo en el catalogo. | La tarjeta de Turismo se muestra disponible en la interfaz y el dato queda actualizado en la base local. | Corregido |
| 5 | 2026-06-12 | Al presionar "Actualizar tabla" parecia que la tabla no se actualizaba. | `src/js/app-browser.js`, `src/js/api.js` y JSON Server | JSON Server no estaba activo y la recarga dependia de una consulta con parametros de ordenamiento; ademas el navegador podia reutilizar datos en cache. | Se verifico que JSON Server debe estar activo con `npm run start`; se cambio la consulta a `/visitantes`, se agrego `cache: 'no-store'` y se ordenaron los visitantes por `fechaRegistro` desde JavaScript. | `http://localhost:3001/visitantes` respondio `200`; `http://localhost:5173` respondio `200`; `npm run check` dio `16/16`. | Corregido |

## Resultado final

Los bugs principales quedaron corregidos. El proyecto ejecuta con Vite y JSON Server, guarda visitantes cuando la API esta activa, mantiene respaldo local si la API no responde, actualiza la tabla y el grafico, y supera la revision automatica.

## Recomendacion

No borres los errores encontrados. Documentar el problema, la causa, la solucion y la evidencia demuestra el proceso tecnico de la entrega.
