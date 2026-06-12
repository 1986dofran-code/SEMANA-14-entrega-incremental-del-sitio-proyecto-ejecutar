# Informe de entrega - Semana 14

## 1. Datos generales

- Nombre del estudiante o equipo: mallerli quintana

- Integrantes: Mallerli quintana, Yesica velez ,doralba franco

- Fecha: 2026-06-12

- Nombre del proyecto: Feria Rural Digital

---

## 2. Incremento funcional entregado

Explica que mejora o funcionalidad entregaste en esta version.

Respuesta:
Se entrego una version mejorada del sitio Feria Rural Digital. El incremento permite consultar productos desde `db.json`, registrar visitantes interesados, validar el formulario, actualizar la tabla de visitantes y mostrar un grafico con los intereses registrados. Tambien se mejoro el diseno visual para que la pagina se vea mas profesional.

---

## 3. Instalacion y ejecucion

Explica que comandos usaste para instalar y ejecutar el proyecto.

Comandos usados:

```bash
npm install
npm run start
npm run check
```

Resultado obtenido:
El proyecto instalo dependencias correctamente. La revision automatica `npm run check` mostro `16/16 verificaciones superadas`.

---

## 4. Cambios realizados

Describe los cambios realizados en cada parte del proyecto.

### HTML

Se ajusto `index.html` para cargar correctamente Bootstrap, Bootstrap Icons, SweetAlert2, Chart.js y el archivo `src/js/app-browser.js`. Tambien se retiro la seccion visible de checklist para dejar la pagina mas limpia.

### CSS

Se mejoro `src/css/styles.css` con una paleta mas profesional, mejor espaciado, botones mas claros, tarjetas con sombras suaves, formulario mas ordenado, secciones responsive y mejor contraste visual.

### JavaScript

Se agrego `src/js/app-browser.js` para que la pagina funcione sin errores de modulos en el navegador. Tambien se conserva el uso de JSON Server cuando esta activo y se usa modo local como respaldo si la API no esta disponible.

### Base de datos `db.json`

Se actualizo la ruta de turismo para que aparezca como disponible. Tambien se mantienen productos, visitantes, requisitos y bugs dentro de la estructura esperada por JSON Server.

---

## 5. Validaciones implementadas

Las validaciones implementadas se resumen en la siguiente tabla.

| Campo | Regla aplicada | Evidencia |
|---|---|---|
| Nombre | Obligatorio, minimo 3 caracteres y solo letras/espacios. | `src/js/validaciones.js`, funcion `validarNombre`. |
| Correo | Obligatorio y con formato de correo valido. | `src/js/validaciones.js`, funcion `validarCorreo`. |
| Telefono | Obligatorio y exactamente 10 digitos. | `src/js/validaciones.js`, funcion `validarTelefono`. |
| Interes | Debe seleccionar una opcion valida. | `src/js/validaciones.js`, funcion `validarInteres`. |
| Comentario | Maximo 180 caracteres; si se escribe, minimo 10 caracteres. | `src/js/validaciones.js`, funcion `validarComentario`. |
| Autorizacion | El checkbox de contacto es obligatorio. | `src/js/validaciones.js`, funcion `validarAceptaContacto`. |

---

## 6. Pruebas realizadas

| Prueba | Resultado | Evidencia |
|---|---|---|
| Enviar formulario vacio | Muestra errores en campos obligatorios. | Validaciones en `src/js/validaciones.js`. |
| Escribir correo incorrecto | Muestra mensaje para corregir el correo. | Funcion `validarCorreo`. |
| Escribir telefono invalido | Rechaza telefonos diferentes a 10 digitos. | Funcion `validarTelefono`. |
| Guardar registro correcto | Guarda el visitante si los datos son validos. | Flujo de `manejarEnvioFormulario`. |
| Ver registro en JSON Server | Cuando la API esta activa, se envia POST a `/visitantes`. | `src/js/app-browser.js`, funcion `requestApi`. |
| Revisar consola del navegador | Se eliminaron errores de imports de modulos. | Librerias cargadas desde `index.html`. |
| Probar vista movil | El diseno se adapta con Bootstrap y media queries. | `src/css/styles.css`. |
| Ejecutar `npm run check` | Resultado exitoso: 16/16 verificaciones. | Salida de terminal de `npm run check`. |

---

## 7. Mejoras de usabilidad

Explica minimo tres mejoras de usabilidad.

1. Se mejoro el diseno de botones, tarjetas y formularios para que las acciones sean mas claras.
2. Se agregaron mensajes de validacion mas especificos para que el usuario sepa como corregir cada campo.
3. Se organizo la informacion por secciones: catalogo, registro y panel de resultados.

---

## 8. Mejoras de accesibilidad

Explica minimo tres mejoras de accesibilidad.

1. Los campos del formulario conservan etiquetas visibles asociadas a cada input.
2. Se mantiene el enlace para saltar al contenido principal.
3. Se mejoro el contraste visual y la lectura de textos, botones y tarjetas.

---

## 9. Optimizacion y organizacion

Explica como mejoraste el orden, la estructura o el rendimiento del proyecto.

Respuesta:
Se separo la presentacion en `styles.css`, los datos en `db.json` y la logica principal en JavaScript. Tambien se evito que el navegador cargara imports de modulos externos que generaban errores en consola. La aplicacion ahora intenta usar JSON Server y, si no esta disponible, mantiene un respaldo local para no romper la interfaz.

---

## 10. Dificultades encontradas

Describe los problemas tecnicos que tuviste y como los solucionaste.

Respuesta:
Se encontraron errores en consola porque el navegador no podia resolver imports de Bootstrap, Chart.js y SweetAlert2. Se soluciono cargando las librerias desde `index.html`. Tambien se corrigieron validaciones incompletas del formulario y la ruta de turismo, que estaba marcada como no disponible.

---

## 11. Reflexion final

Que aprendiste sobre validar, corregir, mejorar y entregar una version funcional de un proyecto web?

Respuesta:
Aprendi que una entrega funcional no solo consiste en que la pagina se vea bien, sino tambien en validar los datos, probar la consola, revisar la base de datos, documentar los errores y demostrar con evidencias que el proyecto funciona correctamente.
