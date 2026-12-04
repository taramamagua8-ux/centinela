const formulario = document.getElementById("formularioBusqueda");
const busqueda = document.getElementById("busqueda");
const sugerencias = document.getElementById("sugerenciasBusqueda");

const instituciones = [
    "Línea Sin Violencia - Estado de México",
    "Unidad Especializada de la Policía para la Atención a Víctimas de Violencia Intrafamiliar y de Género (UEPAVIG / UNIDAS Chimalhuacán)",
    "Dirección de las Mujeres de Chimalhuacán",
    "Comisión Ejecutiva de Atención a Víctimas",
    "CEAVEM - Subdirección Regional Oriente y Coordinación Regional Oriente I - CROSA",
    "Centro de Justicia para las Mujeres de Ecatepec",
    "Centro de Justicia para las Mujeres de Toluca",
    "Centro de Justicia para las Mujeres de Cuautitlán Izcalli",
    "Centro de Justicia para las Mujeres de Amecameca",
    "Línea de la Vida",
    "Procuraduría Municipal de Protección de Niñas, Niños y Adolescentes (Nezahualcóyotl)",
    "Sistema Municipal para el Desarrollo Integral de la Familia (SMDIF) Chimalhuacán",
    "Secretaría de las Mujeres del Estado de México",
    "Comisión de Derechos Humanos del Estado de México",
    "Fiscalía General de Justicia",
    "Sistema Nacional para el Desarrollo Integral de la Familia",
    "Red Nacional de Refugios, A.C.",
    "Consejo Escolar para el Bienestar (CONEBI, antes CONVIVE)",
    "Secretaría Ejecutiva del Sistema de Protección Integral de Niñas, Niños y Adolescentes del Estado de México (SE-SIPINNA)",
    "Instituto Mexiquense para la Discapacidad (IMEDIS)",
    "Área de Atención a Adultos Mayores del DIFEM",
    "Centro de Conciliación Laboral del Estado de México (CCLEM)",
    "Procuraduría Federal de la Defensa del Trabajo (Sede Toluca)",
    "Centro Federal de Conciliación y Registro Laboral (CFCRL) - PROFEDET",
    "Secretaría de Igualdad Sustantiva y Cuidados de la UAEMéx",
    "Visitaduría Adjunta de Atención Integral a Niñas, Niños y Adolescentes (CODHEM)",
    "Visitaduría Adjunta de Atención a Personas con Discapacidad, Personas Adultas Mayores y de Atención Empresarial (CODHEM)",
    "Visitaduría Adjunta de Atención a la Trata de Personas y Desaparición Forzada (CODHEM)",
    "Visitaduría Adjunta de Atención a Personas Migrantes, Periodistas y Defensores de Derechos Humanos (CODHEM)",
    "Visitaduría Adjunta de Atención a Personas Migrantes, Periodistas y Defensores de Derechos Humanos (Sede Huehuetoca)",
    "Visitaduría Adjunta de Atención a Pueblos Indígenas y Afrodescendientes (CODHEM)",
    "Visitaduría Adjunta de Igualdad de Género y No Discriminación (CODHEM)",
    "Hospital General de Chimalhuacán (90 Camas)",
    "UNEME CISAME Chimalhuacán (Centro Integral de Salud Mental)",
    "Dirección General de Seguridad Ciudadana y Tránsito Municipal de Chimalhuacán",
    "Centro Comunitario de Salud Mental y Adicciones (UNEME-CECOSAMA) Chimalhuacán"
];

function normalizar(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

let catalogo = [];
catalogoInstituciones.listar().then(items => {
    catalogo = items;
    if (document.activeElement === busqueda) mostrarSugerencias();
}).catch(() => { /* Las instituciones de referencia siguen disponibles sin la API. */ });

function mostrarSugerencias() {

    const texto = normalizar(busqueda.value.trim());
    const tipos = tiposSeleccionados(formulario);

    sugerencias.innerHTML = "";

    if (texto === "") {
        sugerencias.hidden = true;
        return;
    }

    const catalogNames = new Set(catalogo.map(item => normalizar(item.nombre)));
    const referencias = instituciones.filter(name => !catalogNames.has(normalizar(name)));
    const coincidencias = [
        ...catalogo.filter(item => normalizar(item.nombre + ' ' + item.ubicacion).includes(texto) && coincideTipos(item.nombre, tipos)).map(item => item.nombre),
        ...referencias.filter(name => normalizar(name).includes(texto) && coincideTipos(name, tipos)),
    ];

    coincidencias.slice(0, 8).forEach(function(institucion) {

        const elemento = document.createElement("li");
        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = institucion;

        boton.addEventListener("click", function() {
            busqueda.value = institucion;
            formulario.requestSubmit();
        });

        elemento.appendChild(boton);
        sugerencias.appendChild(elemento);
    });

    sugerencias.hidden = coincidencias.length === 0;
}
busqueda.addEventListener("input", mostrarSugerencias);

document.querySelectorAll(".tarjeta-categoria").forEach(function(categoria) {

    categoria.addEventListener("click", function() {
        busqueda.value = categoria.dataset.busqueda;
        formulario.requestSubmit();
    });

});

document.addEventListener("click", function(evento) {

    if (!formulario.contains(evento.target)) {
        sugerencias.hidden = true;
    }

});
formulario.addEventListener("keydown", function(evento) {
    if (evento.key !== "Escape" || sugerencias.hidden) return;
    sugerencias.hidden = true;
    busqueda.focus();
});

montarFiltroViolencia(document.getElementById("filtroViolencia"), { alCambiar: mostrarSugerencias });