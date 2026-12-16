// Clave para guardar el tema en localStorage
const CLAVE_TEMA = "dashboard_tema"

// Configuración de WeatherAPI (usando HTTPS)
const API_KEY = "21f1b971a7574c358b1200746261512"
const CIUDAD_CONSULTA = "Santa Cruz de Tenerife, Spain"
const BASE_URL = "https://api.weatherapi.com/v1"

// DOM
const btnTema = document.querySelector("#btn-tema")
const mensajeEstado = document.querySelector("#mensaje-estado")
const tarjetaActual = document.querySelector("#tarjeta-actual")
const tarjetaHoras = document.querySelector("#tarjeta-horas")
const ciudadPaisEl = document.querySelector("#ciudad-pais")
const estadoClimaEl = document.querySelector("#estado-clima")
const iconoActualEl = document.querySelector("#icono-actual")
const tempActualEl = document.querySelector("#temp-actual")
const precipitacionesEl = document.querySelector("#precipitaciones")
const humedadEl = document.querySelector("#humedad")
const vientoEl = document.querySelector("#viento")
const listaHorasEl = document.querySelector("#lista-horas")

// Funciones de Tema 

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

// Funciones del Tiempo 

function normalizarIcono(urlIcono) {
  if (!urlIcono) {
    return ""
  }
  return urlIcono.startsWith("//") ? `https:${urlIcono}` : urlIcono
}

function mostrarEstado(texto) {
  mensajeEstado.textContent = texto
  mensajeEstado.classList.remove("hidden")
}

function ocultarEstado() {
  mensajeEstado.textContent = ""
  mensajeEstado.classList.add("hidden")
}

function pintarTiempoActual(datos) {
  const { location, current } = datos

  ciudadPaisEl.textContent = `${location.name}, ${location.country}`
  estadoClimaEl.textContent = current.condition.text
  iconoActualEl.src = normalizarIcono(current.condition.icon)
  iconoActualEl.alt = current.condition.text
  tempActualEl.textContent = `${Math.round(current.temp_c)} °C`

  precipitacionesEl.textContent = `${current.precip_mm} mm`
  humedadEl.textContent = `${current.humidity} %`
  vientoEl.textContent = `${current.wind_kph} km/h`

  tarjetaActual.classList.remove("hidden")
}

function pintarPrevisionHoras(horas) {
  listaHorasEl.innerHTML = ""

  for (let i = 0; i < horas.length; i++) {
    const tramo = horas[i]
    // tramo.time viene como "YYYY-MM-DD HH:MM"; nos quedamos con "HH:MM"
    const horaTexto = tramo.time.split(" ")[1]

    const tarjetaHora = document.createElement("div")
    tarjetaHora.className = "item-hora"

    const horaEl = document.createElement("span")
    horaEl.className = "hora-texto"
    horaEl.textContent = horaTexto

    const iconoEl = document.createElement("img")
    iconoEl.className = "hora-icono"
    iconoEl.src = normalizarIcono(tramo.condition.icon)
    iconoEl.alt = tramo.condition.text

    const tempEl = document.createElement("span")
    tempEl.className = "hora-temp"
    tempEl.textContent = `${Math.round(tramo.temp_c)} °C`

    tarjetaHora.appendChild(horaEl)
    tarjetaHora.appendChild(iconoEl)
    tarjetaHora.appendChild(tempEl)
    listaHorasEl.appendChild(tarjetaHora)
  }

  tarjetaHoras.classList.remove("hidden")
}

async function obtenerTiempo() {
  if (!API_KEY || API_KEY === "TU_API_KEY_AQUI") {
    mostrarEstado("Añade tu API Key de WeatherAPI en js/tiempo.js para cargar los datos.")
    return
  }

  const url = `${BASE_URL}/forecast.json?key=${encodeURIComponent(API_KEY)}&q=${encodeURIComponent(CIUDAD_CONSULTA)}&aqi=no&lang=es`

  try {
    mostrarEstado("Cargando previsión meteorológica...")
    const respuesta = await fetch(url)

    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`)
    }

    const datos = await respuesta.json()
    console.log("Datos del tiempo recibidos:", datos.location.name, datos.current.temp_c)

    ocultarEstado()
    pintarTiempoActual(datos)
    pintarPrevisionHoras(datos.forecast.forecastday[0].hour)
  } catch (error) {
    console.error("Error al obtener el tiempo:", error)
    tarjetaActual.classList.add("hidden")
    tarjetaHoras.classList.add("hidden")
    mostrarEstado("No se pudo cargar el tiempo. Revisa tu API Key o tu conexión.")
  }
}

// Eventos e Inicio 

btnTema.addEventListener("click", () => {
  const seraOscuro = !document.body.classList.contains("dark-theme")
  aplicarTema(seraOscuro)
})

cargarTemaGuardado()
obtenerTiempo()