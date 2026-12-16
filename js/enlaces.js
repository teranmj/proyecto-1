// Clave para guardar el tema en localStorage
const CLAVE_TEMA = "dashboard_tema"
const CLAVE_ENLACES = "dashboard_enlaces"

// DOM
const btnTema = document.querySelector("#btn-tema")
const formEnlace = document.querySelector("#form-enlace")
const inputTitulo = document.querySelector("#titulo-enlace")
const inputUrl = document.querySelector("#url-enlace")
const mensajeEstado = document.querySelector("#mensaje-estado")
const btnBorrarTodo = document.querySelector("#btn-borrar-todo")
const listaEnlaces = document.querySelector("#lista-enlaces")
const listaVacia = document.querySelector("#lista-vacia")

let enlaces = []

//  Funciones de Tema 

function actualizarIconoTema() {
  const esOscuro = document.body.classList.contains("dark-theme")
  btnTema.textContent = esOscuro ? "☀️" : "🌙"
}

function aplicarTema(esOscuro) {
  document.body.classList.toggle("dark-theme", esOscuro)
  actualizarIconoTema()

  try {
    localStorage.setItem(CLAVE_TEMA, esOscuro ? "dark" : "light")
  } catch (error) {
    console.warn("No se pudo guardar el tema en localStorage:", error)
  }

  console.log("Tema aplicado:", esOscuro ? "dark" : "light")
}

function cargarTemaGuardado() {
  try {
    const temaGuardado = localStorage.getItem(CLAVE_TEMA)
    const esOscuro = temaGuardado === "dark"
    document.body.classList.toggle("dark-theme", esOscuro)
    actualizarIconoTema()
    console.log("Tema cargado al iniciar:", esOscuro ? "dark" : "light")
  } catch (error) {
    console.warn("No se pudo leer el tema de localStorage:", error)
    actualizarIconoTema()
  }
}

// Funciones de Enlaces 

function mostrarEstado(texto) {
  mensajeEstado.textContent = texto
  mensajeEstado.classList.remove("hidden")
}

function ocultarEstado() {
  mensajeEstado.textContent = ""
  mensajeEstado.classList.add("hidden")
}

// Añade https:// automáticamente si el usuario no indicó http:// o https://
function completarUrl(valorUrl) {
  const limpia = valorUrl.trim()
  if (!limpia) {
    return ""
  }

  if (limpia.startsWith("http://") || limpia.startsWith("https://")) {
    return limpia
  }

  return `https://${limpia}`
}

function guardarEnlaces() {
  try {
    localStorage.setItem(CLAVE_ENLACES, JSON.stringify(enlaces))
    console.log("Enlaces guardados en localStorage:", enlaces.length)
  } catch (error) {
    console.warn("No se pudieron guardar los enlaces:", error)
  }
}

function cargarEnlacesGuardados() {
  try {
    const guardados = localStorage.getItem(CLAVE_ENLACES)
    if (guardados) {
      enlaces = JSON.parse(guardados)
    }
    console.log("Enlaces cargados al iniciar:", enlaces.length)
  } catch (error) {
    console.warn("No se pudieron cargar los enlaces de localStorage:", error)
    enlaces = []
  }
}

function eliminarEnlace(id) {
  enlaces = enlaces.filter((enlace) => enlace.id !== id)
  guardarEnlaces()
  renderizarEnlaces()
  mostrarEstado("Enlace eliminado.")
}

function borrarTodosLosEnlaces() {
  enlaces = []
  guardarEnlaces()
  renderizarEnlaces()
  mostrarEstado("Se han eliminado todos los enlaces.")
}

function crearElementoEnlace(enlace) {
  const item = document.createElement("li")
  item.className = "item-enlace"

  const info = document.createElement("div")
  info.className = "info-enlace"

  const ancla = document.createElement("a")
  ancla.className = "enlace-titulo"
  ancla.href = enlace.url
  ancla.textContent = enlace.titulo
  ancla.target = "_blank"
  ancla.rel = "noopener noreferrer"

  const textoUrl = document.createElement("span")
  textoUrl.className = "enlace-url"
  textoUrl.textContent = enlace.url

  const btnEliminar = document.createElement("button")
  btnEliminar.className = "btn-eliminar"
  btnEliminar.type = "button"
  btnEliminar.textContent = "Eliminar"
  btnEliminar.addEventListener("click", () => {
    eliminarEnlace(enlace.id)
  })

  info.appendChild(ancla)
  info.appendChild(textoUrl)
  item.appendChild(info)
  item.appendChild(btnEliminar)

  return item
}

function renderizarEnlaces() {
  listaEnlaces.innerHTML = ""

  if (enlaces.length === 0) {
    listaVacia.classList.remove("hidden")
    btnBorrarTodo.classList.add("hidden")
    return
  }

  listaVacia.classList.add("hidden")
  btnBorrarTodo.classList.remove("hidden")

  for (let i = 0; i < enlaces.length; i++) {
    const elemento = crearElementoEnlace(enlaces[i])
    listaEnlaces.appendChild(elemento)
  }
}

function manejarAgregarEnlace(evento) {
  evento.preventDefault()
  ocultarEstado()

  const titulo = inputTitulo.value.trim()
  const urlCompleta = completarUrl(inputUrl.value)

  if (!titulo || !urlCompleta) {
    mostrarEstado("Escribe tanto el título como la URL del enlace.")
    return
  }

  const nuevoEnlace = {
    id: Date.now(),
    titulo,
    url: urlCompleta,
  }

  enlaces.push(nuevoEnlace)
  guardarEnlaces()
  renderizarEnlaces()

  formEnlace.reset()
  inputTitulo.focus()
  mostrarEstado("Enlace guardado.")
}

//  Eventos e Inicio 

btnTema.addEventListener("click", () => {
  const seraOscuro = !document.body.classList.contains("dark-theme")
  aplicarTema(seraOscuro)
})

formEnlace.addEventListener("submit", manejarAgregarEnlace)
btnBorrarTodo.addEventListener("click", borrarTodosLosEnlaces)

cargarTemaGuardado()
cargarEnlacesGuardados()
renderizarEnlaces()