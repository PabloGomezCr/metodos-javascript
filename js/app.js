const $ = (selector) => document.querySelector(selector);

// Ejercicio 1: includes() y some()
function validarInventario(productos) {
  const contieneAgotado = productos.includes("agotado");
  const tieneNombreLargo = productos.some((producto) => producto.length > 15);

  return contieneAgotado || tieneNombreLargo;
}

$("#btn-inventario").addEventListener("click", () => {
  const productos = $("#inventario").value
    .split(",")
    .map((producto) => producto.trim())
    .filter(Boolean);

  const resultado = validarInventario(productos);

  $("#resultado-inventario").textContent = `Resultado: ${resultado}`;
});

// Ejercicio 2: find() y slice()
const usuarios = [
  { nombre: "Ana", edad: 15 },
  { nombre: "Carlos", edad: 21 },
  { nombre: "María", edad: 19 },
  { nombre: "Luis", edad: 17 }
];

$("#btn-usuarios").addEventListener("click", () => {
  const mayorEdad = usuarios.find((usuario) => usuario.edad >= 18);
  const primerosTres = usuarios.slice(0, 3);

  $("#resultado-usuarios").textContent =
    `Primer mayor de edad: ${mayorEdad.nombre} (${mayorEdad.edad} años)\n` +
    `Primeros tres: ${primerosTres.map((usuario) => usuario.nombre).join(", ")}`;
});

// Ejercicio 3: trim() y replace()
function normalizarTextoForma1(texto) {
  return texto
    .trim()
    .toLowerCase()
    .replace(/[,!]/g, "");
}

function normalizarTextoForma2(texto) {
  return texto
    .trim()
    .toLowerCase()
    .replace(",", "")
    .replace(/!+/g, "");
}

$("#btn-normalizar").addEventListener("click", () => {
  const texto = $("#texto-normalizar").value;

  $("#resultado-normalizar-1").textContent = normalizarTextoForma1(texto);
  $("#resultado-normalizar-2").textContent = normalizarTextoForma2(texto);
});

// Ejercicio 4: parseInt() y parseFloat()
const casosNumericos = [
  { codigo: 'parseInt("42")', esperado: 42, ejecutar: () => parseInt("42") },
  { codigo: 'parseInt("15.9")', esperado: 15, ejecutar: () => parseInt("15.9") },
  { codigo: 'parseInt("  27 px")', esperado: 27, ejecutar: () => parseInt("  27 px") },
  { codigo: 'parseInt("abc123")', esperado: NaN, ejecutar: () => parseInt("abc123") },
  { codigo: 'parseFloat("3.50 kg")', esperado: 3.5, ejecutar: () => parseFloat("3.50 kg") },
  { codigo: 'parseFloat("  8.75 ")', esperado: 8.75, ejecutar: () => parseFloat("  8.75 ") },
  { codigo: 'parseFloat("texto")', esperado: NaN, ejecutar: () => parseFloat("texto") },
  { codigo: 'parseInt("FF", 16)', esperado: 255, ejecutar: () => parseInt("FF", 16) }
];

function formatearValor(valor) {
  return Number.isNaN(valor) ? "NaN" : String(valor);
}

$("#btn-pruebas-numericas").addEventListener("click", () => {
  $("#tabla-pruebas").innerHTML = casosNumericos
    .map((caso, indice) => {
      const real = caso.ejecutar();
      const coincide =
        Number.isNaN(caso.esperado) && Number.isNaN(real)
          ? true
          : Object.is(caso.esperado, real);

      return `
        <tr>
          <td>${indice + 1}</td>
          <td><code>${caso.codigo}</code></td>
          <td>${formatearValor(caso.esperado)}</td>
          <td>${formatearValor(real)}</td>
          <td class="${coincide ? "ok" : "error"}">${coincide ? "Sí" : "No"}</td>
        </tr>
      `;
    })
    .join("");
});

// Ejercicio 5: split() y repeat()
function crearFactura(productos) {
  const listaProductos = productos.split(",");
  const separador = "-".repeat(40);

  let factura = "FACTURA\n";
  factura += `${separador}\n`;

  listaProductos.forEach((producto, indice) => {
    factura += `${indice + 1}. ${producto.trim()}\n`;
  });

  factura += separador;

  return factura;
}

$("#btn-factura").addEventListener("click", () => {
  const productos = $("#productos-factura").value;
  $("#resultado-factura").textContent = crearFactura(productos);
});

// Ejercicio 6: trim() y split()
function contarPalabras(frase) {
  const fraseLimpia = frase.trim();

  if (fraseLimpia === "") {
    return 0;
  }

  return fraseLimpia.split(/\s+/).length;
}

$("#btn-palabras").addEventListener("click", () => {
  const resultado = contarPalabras($("#frase-palabras").value);
  $("#resultado-palabras").textContent = `Cantidad de palabras: ${resultado}`;
});

// Ejercicio 7: find()
$("#btn-aprobado").addEventListener("click", () => {
  const notas = [3, 5, 4, 8, 6];
  const primerAprobado = notas.find((nota) => nota >= 6);

  $("#resultado-aprobado").textContent =
    `Primera nota aprobada: ${primerAprobado}`;
});

// Ejercicio 8: includes() y some()
function esSegura(clave) {
  const digitos = "0123456789".split("");

  return (
    clave.includes("#") &&
    digitos.some((digito) => clave.includes(digito))
  );
}

$("#btn-clave").addEventListener("click", () => {
  const clave = $("#clave").value;
  const resultado = esSegura(clave);

  $("#resultado-clave").textContent = `Resultado: ${resultado}`;
});

// Ejercicio 9: slice() y replace()
function procesarFecha(fecha) {
  const anio = fecha.slice(0, 4);
  const mes = fecha.slice(5, 7);
  const dia = fecha.slice(8, 10);

  const fechaFormateada = `${dia}-${mes}-${anio}`.replace(/-/g, "/");

  return { anio, fechaFormateada };
}

$("#btn-fecha").addEventListener("click", () => {
  const resultado = procesarFecha($("#fecha").value);

  $("#resultado-fecha").textContent =
    `Año: ${resultado.anio}\nFecha formateada: ${resultado.fechaFormateada}`;
});

// Ejercicio 10: parseInt(), parseFloat() y toString()
function convertirYSumar(unidadesTexto, pesoTexto) {
  // parseInt() se usa en "15 unidades" porque necesitamos un valor entero.
  const unidades = parseInt(unidadesTexto);

  // parseFloat() se usa en "3.50 kg" porque necesitamos conservar los decimales.
  const peso = parseFloat(pesoTexto);

  const suma = unidades + peso;

  return suma.toString();
}

$("#btn-suma").addEventListener("click", () => {
  const resultado = convertirYSumar(
    $("#unidades").value,
    $("#peso").value
  );

  $("#resultado-suma").textContent = `Resultado como cadena: "${resultado}"`;
});

// Administrador de código de los ejercicios
const codigosOriginales = {
  1: `function validarInventario(productos) {
  const contieneAgotado = productos.includes("agotado");
  const tieneNombreLargo = productos.some((producto) => producto.length > 15);
  return contieneAgotado || tieneNombreLargo;
}`,
  2: `const mayorEdad = usuarios.find((usuario) => usuario.edad >= 18);
const primerosTres = usuarios.slice(0, 3);`,
  3: `function normalizarTexto(texto) {
  return texto.trim().toLowerCase().replace(/[,!]/g, "");
}`,
  4: `const entero = parseInt("15.9");
const decimal = parseFloat("3.50 kg");`,
  5: `function crearFactura(productos) {
  const lista = productos.split(",");
  const separador = "-".repeat(40);
  return lista.map((producto, i) => \`${'${i + 1}'}. ${'${producto.trim()}'}\`).join("\\n") + "\\n" + separador;
}`,
  6: `function contarPalabras(frase) {
  const fraseLimpia = frase.trim();
  return fraseLimpia === "" ? 0 : fraseLimpia.split(/\\s+/).length;
}`,
  7: `const notas = [3, 5, 4, 8, 6];
const primerAprobado = notas.find((nota) => nota >= 6);`,
  8: `function esSegura(clave) {
  const digitos = "0123456789".split("");
  return clave.includes("#") && digitos.some((digito) => clave.includes(digito));
}`,
  9: `function procesarFecha(fecha) {
  const anio = fecha.slice(0, 4);
  const fechaFormateada = \`${'${fecha.slice(8, 10)}'}-${'${fecha.slice(5, 7)}'}-${'${anio}'}\`.replace(/-/g, "/");
  return { anio, fechaFormateada };
}`,
  10: `function convertirYSumar(unidadesTexto, pesoTexto) {
  const unidades = parseInt(unidadesTexto);
  const peso = parseFloat(pesoTexto);
  return (unidades + peso).toString();
}`
};

const editorCodigo = $("#editor-codigo");
const areaCodigo = $("#codigo-ejercicio");
const estadoCodigo = $("#estado-codigo");
let ejercicioActivo = null;

function claveCodigo(numero) {
  return `codigo-ejercicio-${numero}`;
}

function obtenerCodigo(numero) {
  const guardado = localStorage.getItem(claveCodigo(numero));
  return guardado === null ? codigosOriginales[numero] : guardado;
}

function abrirEditor(numero, titulo) {
  ejercicioActivo = numero;
  $("#editor-titulo").textContent = `Ejercicio ${numero}: ${titulo}`;
  areaCodigo.value = obtenerCodigo(numero);
  areaCodigo.placeholder = "El código de este ejercicio fue eliminado.";
  estadoCodigo.textContent = areaCodigo.value ? "Puedes observar o editar este fragmento." : "Este ejercicio no tiene código guardado.";
  editorCodigo.showModal();
}

document.querySelectorAll(".exercise-card").forEach((tarjeta, indice) => {
  const numero = indice + 1;
  const encabezado = tarjeta.querySelector(".card-head");
  const etiquetaMetodos = encabezado.querySelector(".methods");
  const herramientas = document.createElement("div");
  herramientas.className = "card-tools";
  etiquetaMetodos.replaceWith(herramientas);
  herramientas.append(etiquetaMetodos);

  const botonCodigo = document.createElement("button");
  botonCodigo.type = "button";
  botonCodigo.className = "code-button";
  botonCodigo.textContent = "Ver / editar código";
  botonCodigo.addEventListener("click", () => {
    abrirEditor(numero, encabezado.querySelector("h2").textContent);
  });
  herramientas.append(botonCodigo);
});

$("#btn-guardar-codigo").addEventListener("click", () => {
  localStorage.setItem(claveCodigo(ejercicioActivo), areaCodigo.value);
  estadoCodigo.textContent = "Cambios guardados en este navegador.";
});

$("#btn-eliminar-codigo").addEventListener("click", () => {
  if (!window.confirm(`¿Eliminar el código del ejercicio ${ejercicioActivo}?`)) return;
  localStorage.setItem(claveCodigo(ejercicioActivo), "");
  areaCodigo.value = "";
  estadoCodigo.textContent = "Código eliminado. Puedes restaurar el original.";
});

$("#btn-restaurar-codigo").addEventListener("click", () => {
  areaCodigo.value = codigosOriginales[ejercicioActivo];
  localStorage.removeItem(claveCodigo(ejercicioActivo));
  estadoCodigo.textContent = "Código original restaurado.";
});

editorCodigo.addEventListener("click", (evento) => {
  if (evento.target === editorCodigo) editorCodigo.close();
});
