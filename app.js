let casos = window.ESCUDO_CASOS || [];
let casosActivos = [];
let indice = 0;
let aciertos = 0;
let nombreUsuario = "";
let errores = [];

const pantallas = [
  document.getElementById("pantalla-inicio"),
  document.getElementById("pantalla-categorias"),
  document.getElementById("pantalla-juego"),
  document.getElementById("pantalla-guia"),
  document.getElementById("pantalla-final"),
];
const inicio = pantallas[0];
const categoriasPantalla = pantallas[1];
const juego = pantallas[2];
const guia = pantallas[3];
const final = pantallas[4];

const categoriasEl = document.getElementById("categorias");
const saludoBienvenida = document.getElementById("saludo-bienvenida");
const progreso = document.getElementById("progreso");
const categoria = document.getElementById("categoria");
const remitente = document.getElementById("remitente");
const mensaje = document.getElementById("mensaje");
const opcionesEl = document.getElementById("opciones");
const resultado = document.getElementById("resultado");
const resTitulo = document.getElementById("resultado-titulo");
const resTexto = document.getElementById("resultado-texto");
const resFuente = document.getElementById("resultado-fuente");
const puntajeFinal = document.getElementById("puntaje-final");
const repasoErrores = document.getElementById("repaso-errores");

function mostrarPantalla(pantalla, enfocar = true) {
  pantallas.forEach((elemento) => elemento.classList.toggle("oculto", elemento !== pantalla));
  if (enfocar) pantalla.focus();
}

function mezclar(opciones) {
  const resultadoMezclado = [...opciones];
  for (let i = resultadoMezclado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [resultadoMezclado[i], resultadoMezclado[j]] = [resultadoMezclado[j], resultadoMezclado[i]];
  }
  return resultadoMezclado;
}

function mostrarCategorias() {
  categoriasEl.replaceChildren();
  const grupos = [
    {
      nombre: "Pagos y compras",
      categorias: [
        "Pago Móvil Falso",
        "Anuncios Falsos",
        "Paquete retenido",
        "Código QR Falso",
        "Venta de divisas",
      ],
    },
    {
      nombre: "Mensajes y cuentas",
      categorias: [
        "Suplantación por WhatsApp",
        "Phishing Bancario",
        "Enlace de inicio de sesión falso",
        "Soporte Técnico Falso",
        "Mensajes legítimos",
        "Bono falso",
      ],
    },
    {
      nombre: "Trabajo e inversiones",
      categorias: [
        "Préstamo o Inversión Falsa",
        "Empleo Falso",
        "Criptomoneda Falsa",
        "Premio o Sorteo Falso",
      ],
    },
    {
      nombre: "Trámites y servicios",
      categorias: ["Gestores", "Impostor de Servicio Público", "Falso funcionario policial"],
    },
    {
      nombre: "Amenazas y extorsión",
      categorias: ["Extorsión Digital"],
    },
  ];
  const categoriasConGrupo = new Set(grupos.flatMap((grupo) => grupo.categorias));
  const gruposVisibles = grupos.map((grupo) => ({
    nombre: grupo.nombre,
    casos: casos.filter((caso) => grupo.categorias.includes(caso.categoria)),
  })).filter((grupo) => grupo.casos.length > 0);

  [...new Set(casos.filter((caso) => !categoriasConGrupo.has(caso.categoria))
    .map((caso) => caso.categoria))].forEach((categoriaSinGrupo) => {
    gruposVisibles.push({
      nombre: categoriaSinGrupo,
      casos: casos.filter((caso) => caso.categoria === categoriaSinGrupo),
    });
  });

  gruposVisibles.forEach((grupo) => {
    const boton = document.createElement("button");
    const nombre = document.createElement("span");
    const detalle = document.createElement("small");

    boton.className = "categoria-card";
    boton.type = "button";
    nombre.textContent = grupo.nombre;
    detalle.textContent = `${grupo.casos.length} ${grupo.casos.length === 1 ? "caso" : "casos"}`;
    boton.append(nombre, detalle);
    boton.addEventListener("click", () => iniciarPractica(grupo.casos));
    categoriasEl.appendChild(boton);
  });
}

function iniciarPractica(casosSeleccionados) {
  casosActivos = casosSeleccionados;
  indice = 0;
  aciertos = 0;
  errores = [];
  history.pushState({ pantalla: "juego" }, "");
  mostrarPantalla(juego);
  mostrarCaso();
}

function mostrarCaso() {
  const caso = casosActivos[indice];
  progreso.textContent = `Caso ${indice + 1} de ${casosActivos.length}`;
  categoria.textContent = caso.categoria;
  remitente.textContent = caso.remitente;
  mensaje.textContent = caso.mensaje;
  opcionesEl.replaceChildren();
  resultado.classList.add("oculto");
  resFuente.textContent = "";

  mezclar(caso.opciones).forEach((opcion) => {
    const boton = document.createElement("button");
    boton.className = "btn btn-opcion";
    boton.type = "button";
    boton.textContent = opcion.texto;
    boton.addEventListener("click", () => elegirOpcion(boton, opcion));
    opcionesEl.appendChild(boton);
  });
}

function elegirOpcion(btnElegido, opcionElegida) {
  const caso = casosActivos[indice];
  const correcta = caso.opciones.find((opcion) => opcion.esCorrecta);
  if (!correcta) throw new Error(`El caso ${caso.id} no tiene una opción correcta.`);

  opcionesEl.querySelectorAll("button").forEach((boton) => {
    boton.disabled = true;
    const opcionCorrecta = boton.textContent === correcta.texto;
    if (opcionCorrecta) {
      boton.classList.add("btn-correcta");
      boton.setAttribute("aria-label", `${boton.textContent} Respuesta correcta.`);
    }
  });

  const acierto = opcionElegida.esCorrecta;
  if (acierto) {
    aciertos++;
    btnElegido.setAttribute("aria-label", `${btnElegido.textContent} Tu respuesta, correcta.`);
    resultado.className = "resultado ok";
    resTitulo.textContent = "Buena decisión";
    resTexto.textContent = opcionElegida.explicacion.replace(
      /¡Has caído en la estafa!/g,
      "Esta acción te expondría a una estafa.",
    );
  } else {
    btnElegido.classList.add("btn-incorrecta");
    btnElegido.setAttribute("aria-label", `${btnElegido.textContent} Tu respuesta.`);
    resultado.className = "resultado mal";
    resTitulo.textContent = "Revisa las señales";
    resTexto.textContent = opcionElegida.explicacion.replace(
      /¡Has caído en la estafa!/g,
      "Esta acción podría exponerte a una estafa.",
    );
    errores.push({ caso, respuesta: opcionElegida, correcta });
  }

  resFuente.textContent = caso.fuente ? `Referencia: ${caso.fuente}` : "";
  document.getElementById("btn-siguiente").textContent =
    indice === casosActivos.length - 1 ? "Ver resultado" : "Siguiente caso";
  resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
  resTitulo.focus();
}

function terminarPractica() {
  mostrarPantalla(final);
  progreso.textContent = "Finalizado";
  puntajeFinal.textContent = `${nombreUsuario}, acertaste ${aciertos} de ${casosActivos.length} casos.`;
  repasoErrores.replaceChildren();
  if (errores.length) {
    const titulo = document.createElement("h3");
    const lista = document.createElement("ul");
    titulo.textContent = "Repasa estas respuestas";
    errores.forEach(({ caso, respuesta, correcta }) => {
      const elemento = document.createElement("li");
      elemento.textContent = `${caso.categoria}: elegiste «${respuesta.texto}». Una alternativa más segura era: «${correcta.texto}».`;
      lista.appendChild(elemento);
    });
    repasoErrores.append(titulo, lista);
  } else {
    repasoErrores.textContent = "¡No tuviste errores en esta práctica!";
  }
}

document.getElementById("form-inicio").addEventListener("submit", (event) => {
  event.preventDefault();
  const campoNombre = document.getElementById("nombre-usuario");
  nombreUsuario = campoNombre.value.trim();
  if (!nombreUsuario) {
    campoNombre.setCustomValidity("Escribe tu nombre para continuar.");
    campoNombre.reportValidity();
    return;
  }
  campoNombre.setCustomValidity("");

  if (!Array.isArray(casos) || casos.length === 0) {
    alert("No se pudieron cargar los casos. Comprueba que casos.js esté junto a index.html.");
    return;
  }

  history.replaceState({ pantalla: "categorias" }, "");
  mostrarPantalla(categoriasPantalla);
  saludoBienvenida.textContent = `¡Bienvenido, ${nombreUsuario}!`;
  progreso.textContent = "Elige una categoría";
  mostrarCategorias();
});

document.getElementById("btn-todos").addEventListener("click", () => iniciarPractica(casos));
document.getElementById("btn-salir").addEventListener("click", () => history.back());
document.getElementById("btn-guia").addEventListener("click", () => mostrarPantalla(guia));
document.getElementById("btn-guia-volver").addEventListener("click", () => {
  mostrarPantalla(categoriasPantalla);
});
document.getElementById("btn-siguiente").addEventListener("click", () => {
  indice++;
  if (indice < casosActivos.length) {
    mostrarCaso();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    terminarPractica();
  }
});
document.getElementById("btn-reiniciar").addEventListener("click", () => {
  mostrarPantalla(categoriasPantalla);
  progreso.textContent = "Elige una categoría";
});

window.addEventListener("popstate", (event) => {
  if (event.state && event.state.pantalla === "categorias") {
    mostrarPantalla(categoriasPantalla);
    progreso.textContent = "Elige una categoría";
  } else if (event.state && event.state.pantalla === "juego") {
    mostrarPantalla(juego);
  } else {
    mostrarPantalla(inicio);
  }
});

history.replaceState({ pantalla: "inicio" }, "");

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((error) => console.error(error));
  });
}
