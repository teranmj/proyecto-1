// Clave para guardar el tema en localStorage
const CLAVE_TEMA = "dashboard_tema"


const MAYUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const MINUSCULAS = "abcdefghijklmnopqrstuvwxyz"
const NUMEROS = "0123456789"
const SIMBOLOS = "!@#$%^&*()-_=+"

const LONGITUD_MINIMA = 12
const LONGITUD_MAXIMA = 50

//  DOM
const btnTema = document.querySelector("#btn-tema")
const inputLongitud = document.querySelector("#longitud")
const btnGenerar = document.querySelector("#btn-generar")
const cajaResultado = document.querySelector("#caja-resultado")
const resultadoPassword = document.querySelector("#resultado-password")
const btnCopiar = document.querySelector("#btn-copiar")
const mensajeEstado = document.querySelector("#mensaje-estado")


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

//  Funciones de Contraseña 

// carácter aleatorio 
function caracterAleatorio(texto) {
  const indice = Math.floor(Math.random() * texto.length)
  return texto[indice]
}

// Mezcla  array 
function mezclarArray(array) {
  const copia = array.slice()

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temporal = copia[i]
    copia[i] = copia[j]
    copia[j] = temporal
  }

  return copia
}

function mostrarEstado(texto) {
  mensajeEstado.textContent = texto
  mensajeEstado.classList.remove("hidden")
}

function ocultarEstado() {
  mensajeEstado.textContent = ""
  mensajeEstado.classList.add("hidden")
}

function crearPassword(longitud) {
  const grupos = [MAYUSCULAS, MINUSCULAS, NUMEROS, SIMBOLOS]
  const todosLosCaracteres = MAYUSCULAS + MINUSCULAS + NUMEROS + SIMBOLOS
  const caracteresElegidos = []

  // Garantiza al menos un carácter de cada grupo con un bucle
  for (let i = 0; i < grupos.length; i++) {
    caracteresElegidos.push(caracterAleatorio(grupos[i]))
  }

  // Completa el resto de la longitud con un bucle y condicional
  for (let i = caracteresElegidos.length; i < longitud; i++) {
    if (longitud >= LONGITUD_MINIMA && longitud <= LONGITUD_MAXIMA) {
      caracteresElegidos.push(caracterAleatorio(todosLosCaracteres))
    }
  }

  const mezclada = mezclarArray(caracteresElegidos)
  return mezclada.join("")
}

function manejarGenerar() {
  const longitud = Number(inputLongitud.value)
  ocultarEstado()

  if (!Number.isInteger(longitud) || longitud < LONGITUD_MINIMA || longitud > LONGITUD_MAXIMA) {
    cajaResultado.classList.add("hidden")
    mostrarEstado("Introduce un número entero entre 12 y 50.")
    console.log("Longitud no válida:", inputLongitud.value)
    return
  }

  const nuevaPassword = crearPassword(longitud)
  resultadoPassword.textContent = nuevaPassword
  cajaResultado.classList.remove("hidden")
  console.log("Contraseña generada con longitud:", nuevaPassword.length)
}

function manejarCopiar() {
  const texto = resultadoPassword.textContent
  if (!texto) {
    return
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(
      () => mostrarEstado("Contraseña copiada al portapapeles."),
      () => mostrarEstado("No se pudo copiar automáticamente; cópiala a mano."),
    )
  } else {
    mostrarEstado("Tu navegador no soporta copiar automáticamente.")
  }
}

//  Eventos e Inicio 

btnTema.addEventListener("click", () => {
  const seraOscuro = !document.body.classList.contains("dark-theme")
  aplicarTema(seraOscuro)
})

btnGenerar.addEventListener("click", manejarGenerar)
btnCopiar.addEventListener("click", manejarCopiar)

cargarTemaGuardado()