const API_URL = 'http://localhost:3001';
const STORAGE_KEY = 'feriaRuralVisitantes';

const categorias = {
  alimentos: 'Alimentos',
  educacion: 'Educacion',
  artesanias: 'Artesanias',
  turismo: 'Turismo'
};

let productos = [];
let visitantes = [];
let grafico = null;
let apiActiva = false;

const elementos = {
  filtroCategoria: document.querySelector('#filtroCategoria'),
  btnRecargarProductos: document.querySelector('#btnRecargarProductos'),
  btnRecargarVisitantes: document.querySelector('#btnRecargarVisitantes'),
  formulario: document.querySelector('#formVisitante'),
  comentario: document.querySelector('#comentario')
};

iniciarAplicacion();

async function iniciarAplicacion() {
  registrarEventos();
  await cargarDatos();
  renderProductos(productos);
  renderVisitantes(visitantes);
  renderGraficoIntereses(visitantes);
}

function registrarEventos() {
  elementos.filtroCategoria?.addEventListener('change', () => {
    renderProductos(productos, elementos.filtroCategoria.value);
  });

  elementos.btnRecargarProductos?.addEventListener('click', async () => {
    await cargarDatos();
    renderProductos(productos, elementos.filtroCategoria?.value ?? 'todas');
  });

  elementos.btnRecargarVisitantes?.addEventListener('click', async () => {
    await cargarDatos();
    renderVisitantes(visitantes);
    renderGraficoIntereses(visitantes);
  });

  elementos.comentario?.addEventListener('input', actualizarContadorComentario);

  elementos.formulario?.addEventListener('reset', () => {
    setTimeout(() => {
      limpiarErroresFormulario(elementos.formulario);
      actualizarContadorComentario();
    }, 0);
  });

  elementos.formulario?.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    await manejarEnvioFormulario();
  });
}

async function cargarDatos() {
  try {
    productos = await requestApi('/productos');
    visitantes = ordenarVisitantes(await requestApi('/visitantes'));
    apiActiva = true;
    mostrarEstadoApi(true);
  } catch {
    apiActiva = false;
    mostrarEstadoApi(false);
    await cargarDatosLocales();
  }
}

async function requestApi(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    ...options
  });

  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return response.json();
}

async function cargarDatosLocales() {
  try {
    const response = await fetch('./db.json');
    if (!response.ok) throw new Error('No se pudo cargar db.json');
    const data = await response.json();
    productos = data.productos ?? [];
    visitantes = obtenerVisitantesLocales(data.visitantes ?? []);
  } catch {
    productos = [];
    visitantes = obtenerVisitantesLocales([]);
    mostrarErrorCarga('#productosContainer', 'No se pudo cargar db.json desde la carpeta del proyecto.');
  }
}

function obtenerVisitantesLocales(base) {
  const guardados = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  return ordenarVisitantes([...guardados, ...base]);
}

function ordenarVisitantes(listaVisitantes) {
  return [...listaVisitantes].sort((a, b) => new Date(b.fechaRegistro) - new Date(a.fechaRegistro));
}

async function manejarEnvioFormulario() {
  const datos = leerDatosFormulario(elementos.formulario);
  const errores = validarFormularioVisitante(datos);
  mostrarErroresFormulario(elementos.formulario, errores);

  if (tieneErrores(errores)) {
    await Swal.fire({
      icon: 'warning',
      title: 'Revisa el formulario',
      text: 'Hay campos que debes corregir antes de guardar el registro.',
      confirmButtonText: 'Entendido'
    });
    return;
  }

  let mensaje = 'El visitante fue registrado correctamente en esta sesion del navegador.';

  if (apiActiva) {
    await requestApi('/visitantes', {
      method: 'POST',
      body: JSON.stringify(datos)
    });
    await cargarDatos();
    mensaje = 'El visitante fue registrado correctamente en JSON Server.';
  } else {
    const visitante = {
      id: `local-${Date.now()}`,
      ...datos
    };
    guardarVisitanteLocal(visitante);
    visitantes = [visitante, ...visitantes];
  }

  elementos.formulario.reset();
  limpiarErroresFormulario(elementos.formulario);
  actualizarContadorComentario();
  renderVisitantes(visitantes);
  renderGraficoIntereses(visitantes);

  await Swal.fire({
    icon: 'success',
    title: 'Registro guardado',
    text: mensaje,
    confirmButtonText: 'Continuar'
  });
}

function guardarVisitanteLocal(visitante) {
  const guardados = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  localStorage.setItem(STORAGE_KEY, JSON.stringify([visitante, ...guardados]));
}

function setTexto(selector, texto) {
  const elemento = document.querySelector(selector);
  if (elemento) elemento.textContent = texto;
}

function mostrarEstadoApi(estaActiva) {
  const estado = document.querySelector('#estadoApi');
  if (!estado) return;
  estado.textContent = estaActiva ? 'Activa' : 'Modo local';
  estado.classList.toggle('text-success', estaActiva);
  estado.classList.toggle('text-warning', !estaActiva);
}

function renderProductos(listaProductos, categoria = 'todas') {
  const contenedor = document.querySelector('#productosContainer');
  if (!contenedor) return;

  const filtrados = categoria === 'todas'
    ? listaProductos
    : listaProductos.filter((producto) => producto.categoria === categoria);

  if (!filtrados.length) {
    contenedor.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning">No hay productos para esta categoria.</div>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = filtrados.map((producto) => `
    <article class="col-md-6 col-xl-3">
      <div class="card product-card h-100">
        <div class="card-body">
          <div class="product-icon" aria-hidden="true">${iconoCategoria(producto.categoria)}</div>
          <span class="badge text-bg-light mb-3">${categorias[producto.categoria] ?? producto.categoria}</span>
          <h3 class="h5">${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <p class="fw-bold mb-1">${producto.precio === 0 ? 'Gratis' : `$${producto.precio.toLocaleString('es-CO')}`}</p>
          <span class="badge ${producto.disponible ? 'text-bg-success' : 'text-bg-secondary'}">
            ${producto.disponible ? 'Disponible' : 'No disponible'}
          </span>
        </div>
      </div>
    </article>
  `).join('');
}

function iconoCategoria(categoria) {
  const iconos = {
    alimentos: '<i class="bi bi-basket2" aria-hidden="true"></i>',
    educacion: '<i class="bi bi-book" aria-hidden="true"></i>',
    artesanias: '<i class="bi bi-brush" aria-hidden="true"></i>',
    turismo: '<i class="bi bi-tree" aria-hidden="true"></i>'
  };
  return iconos[categoria] ?? '<i class="bi bi-pin-angle" aria-hidden="true"></i>';
}

function renderVisitantes(listaVisitantes) {
  setTexto('#totalVisitantes', listaVisitantes.length);
  setTexto('#ultimoRegistro', listaVisitantes[0]?.nombre ?? 'Sin datos');

  const tabla = document.querySelector('#tablaVisitantes');
  if (!tabla) return;

  if (!listaVisitantes.length) {
    tabla.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-muted py-4">Aun no hay visitantes registrados.</td>
      </tr>
    `;
    return;
  }

  tabla.innerHTML = listaVisitantes.slice(0, 8).map((visitante) => `
    <tr>
      <td>${visitante.nombre}</td>
      <td><span class="badge text-bg-primary">${categorias[visitante.interes] ?? visitante.interes}</span></td>
      <td>${visitante.telefono}</td>
      <td>${formatearFecha(visitante.fechaRegistro)}</td>
    </tr>
  `).join('');
}

function renderGraficoIntereses(listaVisitantes) {
  const canvas = document.querySelector('#graficoIntereses');
  if (!canvas || !window.Chart) return;

  const conteo = listaVisitantes.reduce((acumulador, visitante) => {
    acumulador[visitante.interes] = (acumulador[visitante.interes] ?? 0) + 1;
    return acumulador;
  }, {});

  const labels = Object.keys(categorias).map((clave) => categorias[clave]);
  const data = Object.keys(categorias).map((clave) => conteo[clave] ?? 0);

  if (grafico) {
    grafico.data.labels = labels;
    grafico.data.datasets[0].data = data;
    grafico.update();
    return;
  }

  grafico = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: 'Visitantes por interes', data }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { precision: 0 }
        }
      }
    }
  });
}

function mostrarErrorCarga(contenedorSelector, mensaje) {
  const contenedor = document.querySelector(contenedorSelector);
  if (!contenedor) return;
  contenedor.innerHTML = `
    <div class="col-12">
      <div class="alert alert-danger">
        <strong>No se pudo cargar la informacion.</strong><br />
        ${mensaje}
      </div>
    </div>
  `;
}

function mostrarErroresFormulario(formulario, errores) {
  Object.entries(errores).forEach(([campo, mensaje]) => {
    const input = formulario.elements[campo];
    const error = document.querySelector(`#error${capitalizar(campo)}`);

    if (!input || !error) return;

    const tieneError = Boolean(mensaje);
    input.classList.toggle('is-invalid', tieneError);
    input.classList.toggle('is-valid', !tieneError && campo !== 'comentario');
    error.textContent = mensaje;
  });
}

function limpiarErroresFormulario(formulario) {
  [...formulario.elements].forEach((elemento) => {
    elemento.classList?.remove('is-invalid', 'is-valid');
  });

  formulario.querySelectorAll('.invalid-feedback').forEach((error) => {
    error.textContent = '';
  });
}

function leerDatosFormulario(formulario) {
  const formData = new FormData(formulario);

  return {
    nombre: formData.get('nombre'),
    correo: formData.get('correo'),
    telefono: String(formData.get('telefono') ?? '').replace(/\D/g, ''),
    interes: formData.get('interes'),
    comentario: formData.get('comentario'),
    aceptaContacto: Boolean(formData.get('aceptaContacto')),
    fechaRegistro: new Date().toISOString()
  };
}

function actualizarContadorComentario() {
  const textarea = document.querySelector('#comentario');
  const contador = document.querySelector('#contadorComentario');
  if (!textarea || !contador) return;
  contador.textContent = `${textarea.value.length}/180`;
}

function limpiarTexto(valor) {
  return String(valor ?? '').trim();
}

function validarNombre(nombre) {
  const texto = limpiarTexto(nombre);
  if (!texto) return 'El nombre es obligatorio.';
  if (texto.length < 3) return 'El nombre debe tener minimo 3 caracteres.';
  if (!/^[A-Za-z\u00c1\u00c9\u00cd\u00d3\u00da\u00e1\u00e9\u00ed\u00f3\u00fa\u00d1\u00f1\s]+$/.test(texto)) return 'El nombre solo debe contener letras y espacios.';
  return '';
}

function validarCorreo(correo) {
  const texto = limpiarTexto(correo);
  if (!texto) return 'El correo es obligatorio.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto)) return 'Escribe un correo valido. Ejemplo: nombre@correo.com';
  return '';
}

function validarTelefono(telefono) {
  const soloDigitos = limpiarTexto(telefono).replace(/\D/g, '');
  if (!soloDigitos) return 'El telefono es obligatorio.';
  if (soloDigitos.length !== 10) return 'El telefono debe tener exactamente 10 digitos.';
  return '';
}

function validarInteres(interes) {
  const texto = limpiarTexto(interes);
  if (!texto) return 'Selecciona un interes principal.';
  if (!Object.keys(categorias).includes(texto)) return 'Selecciona una opcion valida de la lista.';
  return '';
}

function validarComentario(comentario) {
  const texto = limpiarTexto(comentario);
  if (texto.length > 180) return 'El comentario no debe superar 180 caracteres.';
  if (texto && texto.length < 10) return 'Si escribes un comentario, debe tener al menos 10 caracteres.';
  return '';
}

function validarAceptaContacto(aceptaContacto) {
  if (!aceptaContacto) return 'Debes autorizar el contacto para continuar.';
  return '';
}

function validarFormularioVisitante(datos) {
  return {
    nombre: validarNombre(datos.nombre),
    correo: validarCorreo(datos.correo),
    telefono: validarTelefono(datos.telefono),
    interes: validarInteres(datos.interes),
    comentario: validarComentario(datos.comentario),
    aceptaContacto: validarAceptaContacto(datos.aceptaContacto)
  };
}

function tieneErrores(errores) {
  return Object.values(errores).some(Boolean);
}

function formatearFecha(fechaISO) {
  if (!fechaISO) return 'Sin fecha';
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(new Date(fechaISO));
}

function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
