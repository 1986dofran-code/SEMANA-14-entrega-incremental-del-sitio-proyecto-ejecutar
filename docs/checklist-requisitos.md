# Checklist de requisitos - Semana 14

Completa esta tabla antes de entregar. No escribas solo "si"; agrega evidencia concreta: archivo revisado, ruta probada, captura o resultado de terminal.

| Requisito | Cumple | Evidencia |
|---|---|---|
| El proyecto instala dependencias con `npm install`. | Cumple | Existe `node_modules` y `package-lock.json`; las dependencias estan declaradas en `package.json`. |
| El proyecto ejecuta con `npm run start`. | Cumple | `package.json` incluye `start` con `concurrently`, ejecutando JSON Server y Vite al mismo tiempo. |
| Vite abre el sitio en `http://localhost:5173`. | Cumple | Se verifico respuesta HTTP `200` en `http://localhost:5173`. |
| JSON Server responde en `http://localhost:3001`. | Cumple | Se verifico respuesta HTTP `200` en `http://localhost:3001/visitantes`. |
| La base local tiene la estructura esperada. | Cumple | `db.json` contiene los arreglos `productos`, `visitantes`, `requisitos` y `bugs`. |
| El catalogo se carga desde datos locales o desde JSON Server. | Cumple | `src/js/app-browser.js` consulta `/productos`; si la API falla, carga `./db.json`. |
| El filtro de categorias funciona. | Cumple | `renderProductos` filtra por `categoria` y el selector `#filtroCategoria` dispara el evento `change`. |
| El formulario valida nombre obligatorio y minimo 3 caracteres. | Cumple | `validarNombre` revisa campo obligatorio, longitud minima y solo letras/espacios. |
| El formulario valida correo con formato correcto. | Cumple | `validarCorreo` usa una expresion regular y muestra mensaje de ejemplo. |
| El formulario valida telefono con exactamente 10 digitos. | Cumple | `validarTelefono` limpia caracteres no numericos y exige `soloDigitos.length !== 10`. |
| El formulario exige seleccionar un interes valido. | Cumple | `validarInteres` acepta solo `alimentos`, `educacion`, `artesanias` o `turismo`. |
| El formulario valida el comentario. | Cumple | `validarComentario` limita a 180 caracteres y exige minimo 10 si se escribe. |
| El formulario exige autorizacion de contacto. | Cumple | `validarAceptaContacto` retorna error cuando el checkbox no esta marcado. |
| Los mensajes de error son claros para el usuario. | Cumple | `mostrarErroresFormulario` muestra mensajes especificos debajo de cada campo. |
| Los datos correctos se guardan en JSON Server. | Cumple | Cuando `apiActiva` es verdadera, `manejarEnvioFormulario` envia POST a `/visitantes`. |
| La aplicacion tiene respaldo si JSON Server no esta activo. | Cumple | `cargarDatosLocales` lee `./db.json` y combina visitantes locales desde `localStorage`. |
| La tabla de visitantes se actualiza despues de guardar. | Cumple | Despues de guardar, se llama `renderVisitantes(visitantes)` y `renderGraficoIntereses(visitantes)`. |
| El boton "Actualizar tabla" vuelve a consultar visitantes. | Cumple | `btnRecargarVisitantes` ejecuta `cargarDatos()`, vuelve a renderizar la tabla y actualiza el grafico. |
| La recarga evita datos viejos del navegador. | Cumple | `requestApi` y `request` usan `cache: 'no-store'` para pedir datos frescos. |
| Los visitantes se muestran ordenados por fecha reciente. | Cumple | `ordenarVisitantes` ordena por `fechaRegistro` de mayor a menor. |
| El grafico muestra datos segun intereses registrados. | Cumple | `renderGraficoIntereses` cuenta visitantes por interes y actualiza Chart.js. |
| La consola del navegador no muestra errores por imports. | Cumple | `index.html` carga librerias con scripts directos desde `node_modules` y usa `app-browser.js`. |
| El sitio se visualiza correctamente en modo movil. | Cumple | `src/css/styles.css` incluye reglas responsive con `@media (max-width: 767px)` y Bootstrap grid. |
| La interfaz tiene buen contraste y lectura clara. | Cumple | `src/css/styles.css` define paleta, botones, tarjetas, espaciado y estados visuales. |
| Las acciones principales son claras. | Cumple | La interfaz incluye botones como "Registrar visitante", "Recargar catalogo", "Limpiar" y "Actualizar tabla". |
| La ruta de turismo esta disponible. | Cumple | En `db.json`, "Ruta ambiental comunitaria" tiene `disponible: true`. |
| Se documentaron bugs y correcciones. | Cumple | `docs/bitacora-bugs.md` registra errores, causas, soluciones, evidencia y estado. |
| Se completo el informe de entrega. | Cumple | Existe `docs/informe-entrega.md` con incremento, cambios, pruebas y reflexion final. |
| Se agregaron fuentes consultadas. | Cumple | `docs/investigacion-previa.md` incluye enlaces a JSON Server, MDN y Bootstrap. |
| Se agregaron evidencias visuales. | Cumple | Existen archivos en `evidencias/antes`, `evidencias/despues` y `evidencias/pruebas`. |
| Se ejecuto revision automatica. | Cumple | `npm run check` mostro `16/16 verificaciones superadas`. |

## Pruebas finales realizadas

| Prueba | Resultado |
|---|---|
| Abrir sitio en `http://localhost:5173` | Respuesta HTTP `200`. |
| Consultar API en `http://localhost:3001/visitantes` | Respuesta HTTP `200`. |
| Ejecutar `npm run check` | `16/16 verificaciones superadas`. |
| Revisar boton "Actualizar tabla" | Recarga visitantes, actualiza tabla y grafico. |

## Conclusion personal

> El proyecto quedo funcional y mejor documentado. Se corrigieron errores de consola, validaciones del formulario, disponibilidad de Turismo y recarga de la tabla de visitantes. Ademas, la prueba automatica `npm run check` confirma que las verificaciones basicas fueron superadas con resultado `16/16`.
