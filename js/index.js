// Claves compartidas en localStorage
const CLAVE_TEMA = "dashboard_tema"
const CLAVE_ENLACES = "dashboard_enlaces"

// Configuración del tiempo
const API_KEY = "21f1b971a7574c358b1200746261512"
const CIUDAD_CONSULTA = "Santa Cruz de Tenerife, Spain"
const BASE_URL = "https://api.weatherapi.com/v1"

// Elementos del DOM - Tema
const btnTema = document.querySelector("#btn-tema")

// Elementos del DOM - Reloj
const horaActualEl = document.querySelector("#hora-actual")
const fechaActualEl = document.querySelector("#fecha-actual")

// Elementos del DOM - Contraseñas
const formPassword = document.querySelector("#form-password")
const longitudInput = document.querySelector("#longitud-password")
const chkMayus = document.querySelector("#chk-mayus")
const chkMinus = document.querySelector("#chk-minus")
const chkNumeros = document.querySelector("#chk-numeros")
const chkSimbolos = document.querySelector("#chk-simbolos")
const avisoPassword = document.querySelector("#aviso-password")
const salidaPassword = document.querySelector("#salida-password")
const btnCopiarPassword = document.querySelector("#btn-copiar-password")

// Elementos del DOM - Enlaces
const formEnlace = document.querySelector("#form-enlace")
const inputTitulo = document.querySelector("#titulo-enlace")
const inputUrl = document.querySelector("#url-enlace")
const mensajeEnlaces = document.querySelector("#mensaje-enlaces")
const btnBorrarTodo = document.querySelector("#btn-borrar-todo")
const listaEnlaces = document.querySelector("#lista-enlaces")
const listaVacia = document.querySelector("#lista-vacia")

// Elementos del DOM - Tiempo
const estadoTiempo = document.querySelector("#estado-tiempo")
const bloqueTiempo = document.querySelector("#bloque-tiempo")
const ciudadPaisEl = document.querySelector("#ciudad-pais")
const condicionClimaEl = document.querySelector("#condicion-clima")
const iconoClimaEl = document.querySelector("#icono-clima")
const tempActualEl = document.querySelector("#temp-actual")
const precipActualEl = document.querySelector("#precip-actual")
const humedadActualEl = document.querySelector("#humedad-actual")
const vientoActualEl = document.querySelector("#viento-actual")
const listaHorasEl = document.querySelector("#lista-horas")

let enlaces = []

// ---------- Tema ----------

function actualizarIconoTema() {
  if (!btnTema) return
  btnTema.textContent = document.body.classList.contains("dark-theme") ? "☀️" : "🌙"
}

function aplicarTema(esOscuro) {
  document.body.classList.toggle("dark-theme", esOscuro)
  actualizarIconoTema()
  try {
    localStorage.setItem(CLAVE_TEMA, esOscuro ? "dark" : "light")
  } catch (error) {
    console.warn("Error guardando tema:", error)
  }
}

function cargarTemaGuardado() {
  try {
    const esOscuro = localStorage.getItem(CLAVE_TEMA) === "dark"
    document.body.classList.toggle("dark-theme", esOscuro)
  } catch (error) {
    console.warn("Error cargando tema:", error)
  }
  actualizarIconoTema()
}

// ---------- Reloj y Fecha ----------

function actualizarReloj() {
  if (!horaActualEl || !fechaActualEl) return
  const ahora = new Date()
  horaActualEl.textContent = ahora.toLocaleTimeString("es-ES", { hour12: false })
  fechaActualEl.textContent = ahora.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

// ---------- Generador de Contraseñas ----------

function mostrarAvisoPassword(texto) {
  if (!avisoPassword) return
  avisoPassword.textContent = texto
  avisoPassword.classList.remove("hidden")
}

function ocultarAvisoPassword() {
  if (!avisoPassword) return
  avisoPassword.textContent = ""
  avisoPassword.classList.add("hidden")
}

function generarPassword(evento) {
  evento.preventDefault()
  ocultarAvisoPassword()

  const longitud = Number(longitudInput?.value)
  if (Number.isNaN(longitud) || longitud < 12 || longitud > 50) {
    mostrarAvisoPassword("La longitud debe estar entre 12 y 50 caracteres.")
    return
  }

  let pool = ""
  if (chkMayus?.checked) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  if (chkMinus?.checked) pool += "abcdefghijklmnopqrstuvwxyz"
  if (chkNumeros?.checked) pool += "0123456789"
  if (chkSimbolos?.checked) pool += "!@#$%^&*()-_=+[]{}"

  if (!pool) {
    mostrarAvisoPassword("Selecciona al menos un tipo de carácter.")
    return
  }

  let resultado = ""
  for (let i = 0; i < longitud; i++) {
    const indice = Math.floor(Math.random() * pool.length)
    resultado += pool[indice]
  }

  if (salidaPassword) {
    salidaPassword.value = resultado
  }
}

async function copiarPassword() {
  if (!salidaPassword || !salidaPassword.value) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(salidaPassword.value)
      mostrarAvisoPassword("Contraseña copiada al portapapeles.")
      return
    }
  } catch (error) {
    console.warn("Clipboard API no disponible:", error)
  }

  salidaPassword.select()
  document.execCommand("copy")
  mostrarAvisoPassword("Contraseña seleccionada para copiar.")
}

// ---------- Enlaces de Interés ----------

function mostrarMensajeEnlaces(texto) {
  if (!mensajeEnlaces) return
  mensajeEnlaces.textContent = texto
  mensajeEnlaces.classList.remove("hidden")
}

function ocultarMensajeEnlaces() {
  if (!mensajeEnlaces) return
  mensajeEnlaces.textContent = ""
  mensajeEnlaces.classList.add("hidden")
}

function completarUrl(valor) {
  const limpia = valor.trim()
  if (!limpia) return ""
  if (limpia.startsWith("http://") || limpia.startsWith("https://")) return limpia
  return `https://${limpia}`
}

function guardarEnlaces() {
  try {
    localStorage.setItem(CLAVE_ENLACES, JSON.stringify(enlaces))
  } catch (error) {
    console.warn("Error guardando enlaces:", error)
  }
}

function cargarEnlaces() {
  try {
    const datos = localStorage.getItem(CLAVE_ENLACES)
    if (datos) {
      const parseados = JSON.parse(datos)
      enlaces = Array.isArray(parseados) ? parseados : []
    }
  } catch (error) {
    console.warn("Error cargando enlaces:", error)
    enlaces = []
  }
}

function eliminarEnlace(id) {
  enlaces = enlaces.filter((item) => item.id !== id)
  guardarEnlaces()
  renderizarEnlaces()
  mostrarMensajeEnlaces("Enlace eliminado.")
}

function borrarTodosEnlaces() {
  enlaces = []
  guardarEnlaces()
  renderizarEnlaces()
  mostrarMensajeEnlaces("Todos los enlaces eliminados.")
}

function renderizarEnlaces() {
  if (!listaEnlaces || !listaVacia || !btnBorrarTodo) return
  listaEnlaces.innerHTML = ""

  if (enlaces.length === 0) {
    listaVacia.classList.remove("hidden")
    btnBorrarTodo.classList.add("hidden")
    return
  }

  listaVacia.classList.add("hidden")
  btnBorrarTodo.classList.remove("hidden")

  for (let i = 0; i < enlaces.length; i++) {
    const enlace = enlaces[i]
    const li = document.createElement("li")
    li.className = "item-enlace"

    const info = document.createElement("div")
    info.className = "info-enlace"

    const a = document.createElement("a")
    a.className = "enlace-titulo"
    a.href = enlace.url
    a.textContent = enlace.titulo
    a.target = "_blank"
    a.rel = "noopener noreferrer"

    const spanUrl = document.createElement("span")
    spanUrl.className = "enlace-url"
    spanUrl.textContent = enlace.url

    const btnDel = document.createElement("button")
    btnDel.className = "btn-eliminar"
    btnDel.type = "button"
    btnDel.textContent = "Eliminar"
    btnDel.addEventListener("click", () => eliminarEnlace(enlace.id))

    info.appendChild(a)
    info.appendChild(spanUrl)
    li.appendChild(info)
    li.appendChild(btnDel)
    listaEnlaces.appendChild(li)
  }
}

function agregarEnlace(evento) {
  evento.preventDefault()
  ocultarMensajeEnlaces()

  const titulo = inputTitulo?.value.trim() || ""
  const url = completarUrl(inputUrl?.value || "")

  if (!titulo || !url) {
    mostrarMensajeEnlaces("Completa el título y la URL.")
    return
  }

  enlaces.push({ id: Date.now(), titulo, url })
  guardarEnlaces()
  renderizarEnlaces()
  formEnlace?.reset()
  mostrarMensajeEnlaces("Enlace guardado.")
}

// ---------- El Tiempo ----------

function normalizarIcono(url) {
  if (!url) return ""
  return url.startsWith("//") ? `https:${url}` : url
}

function pintarHoras(horas) {
  if (!listaHorasEl || !Array.isArray(horas)) return
  listaHorasEl.innerHTML = ""

  for (let i = 0; i < horas.length; i++) {
    const h = horas[i]
    const card = document.createElement("div")
    card.className = "item-hora"

    const hora = document.createElement("span")
    hora.textContent = (h.time || "").split(" ")[1] || ""

    const img = document.createElement("img")
    img.className = "hora-icono"
    img.src = normalizarIcono(h.condition?.icon)
    img.alt = h.condition?.text || "Clima"

    const temp = document.createElement("strong")
    temp.textContent = `${Math.round(h.temp_c)} °C`

    card.appendChild(hora)
    card.appendChild(img)
    card.appendChild(temp)
    listaHorasEl.appendChild(card)
  }
}

async function cargarTiempo() {
  if (!estadoTiempo || !bloqueTiempo) return
  const url = `${BASE_URL}/forecast.json?key=${encodeURIComponent(API_KEY)}&q=${encodeURIComponent(CIUDAD_CONSULTA)}&aqi=no&lang=es`

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()

    if (ciudadPaisEl) ciudadPaisEl.textContent = `${data.location.name}, ${data.location.country}`
    if (condicionClimaEl) condicionClimaEl.textContent = data.current.condition.text
    if (iconoClimaEl) {
      iconoClimaEl.src = normalizarIcono(data.current.condition.icon)
      iconoClimaEl.alt = data.current.condition.text
    }
    if (tempActualEl) tempActualEl.textContent = `${Math.round(data.current.temp_c)} °C`
    if (precipActualEl) precipActualEl.textContent = `${data.current.precip_mm} mm`
    if (humedadActualEl) humedadActualEl.textContent = `${data.current.humidity} %`
    if (vientoActualEl) vientoActualEl.textContent = `${data.current.wind_kph} km/h`

    const horasHoy = data.forecast?.forecastday?.[0]?.hour || []
    pintarHoras(horasHoy)

    estadoTiempo.classList.add("hidden")
    bloqueTiempo.classList.remove("hidden")
  } catch (error) {
    console.error("Error cargando el tiempo:", error)
    estadoTiempo.textContent = "No se pudo cargar el tiempo."
  }
}

// ---------- Inicio ----------

function iniciarDashboard() {
  cargarTemaGuardado()
  actualizarReloj()
  setInterval(actualizarReloj, 1000)
  cargarEnlaces()
  renderizarEnlaces()
  cargarTiempo()

  btnTema?.addEventListener("click", () => {
    aplicarTema(!document.body.classList.contains("dark-theme"))
  })
  formPassword?.addEventListener("submit", generarPassword)
  btnCopiarPassword?.addEventListener("click", copiarPassword)
  formEnlace?.addEventListener("submit", agregarEnlace)
  btnBorrarTodo?.addEventListener("click", borrarTodosEnlaces)
}

iniciarDashboard()