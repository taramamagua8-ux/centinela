
// Tipos de violencia del violentómetro y su clasificación por institución.
// Se carga antes de directorio.js, resultados_busqued.js y violentometro.js.

const TIPOS_VIOLENCIA = [
    { clave: "psicologica", es: "Psicológica", en: "Psychological", enLargo: "Psychological violence", largo: "Violencia psicológica" },
    { clave: "economica", es: "Económica", en: "Economic", enLargo: "Economic violence", largo: "Violencia económica" },
    { clave: "patrimonial", es: "Patrimonial", en: "Patrimonial", enLargo: "Patrimonial violence", largo: "Violencia patrimonial" },
    { clave: "fisica", es: "Física", en: "Physical", enLargo: "Physical violence", largo: "Violencia física" },
    { clave: "sexual", es: "Sexual", en: "Sexual", enLargo: "Sexual violence", largo: "Violencia sexual" }
];

const TODOS_LOS_TIPOS = TIPOS_VIOLENCIA.map(tipo => tipo.clave);
const PSICO_FISICA_SEXUAL = ["psicologica", "fisica", "sexual"];

// Clave: nombre de la institución tal como aparece en el catálogo y en las referencias.
const CLASIFICACION_INSTITUCIONES = {
    "Línea Sin Violencia - Estado de México": TODOS_LOS_TIPOS,
    "UNIDAS Chimalhuacán (UEPAVIG)": TODOS_LOS_TIPOS,
    "Dirección de las Mujeres de Chimalhuacán": TODOS_LOS_TIPOS,
    "Comisión Ejecutiva de Atención a Víctimas": TODOS_LOS_TIPOS,
    "CEAVEM - Subdirección Regional Oriente y Coordinación Regional Oriente I - CROSA": TODOS_LOS_TIPOS,
    "Centro de Justicia para las Mujeres de Ecatepec": TODOS_LOS_TIPOS,
    "Centro de Justicia para las Mujeres de Toluca": TODOS_LOS_TIPOS,
    "Centro de Justicia para las Mujeres de Cuautitlán Izcalli": TODOS_LOS_TIPOS,
    "Centro de Justicia para las Mujeres de Amecameca": TODOS_LOS_TIPOS,
    "Línea de la Vida": ["psicologica"],
    "Procuraduría Municipal de Protección de Niñas, Niños y Adolescentes (Nezahualcóyotl)": TODOS_LOS_TIPOS,
    "Sistema Municipal DIF Chimalhuacán": TODOS_LOS_TIPOS,
    "Secretaría de las Mujeres del Estado de México": TODOS_LOS_TIPOS,
    "Comisión de Derechos Humanos del Estado de México (CODHEM)": TODOS_LOS_TIPOS,
    "Fiscalía General de Justicia": TODOS_LOS_TIPOS,
    "Sistema Nacional DIF": TODOS_LOS_TIPOS,
    "Red Nacional de Refugios A.C.": TODOS_LOS_TIPOS,
    "CONVIVE. Consejo para la Convivencia Escolar": PSICO_FISICA_SEXUAL,
    "Secretaría Ejecutiva del SIPINNA Estado de México": TODOS_LOS_TIPOS,
    "Instituto Mexiquense para la Discapacidad (IMEDIS)": [],
    "Coordinación de Atención a Adultos Mayores del DIFEM": TODOS_LOS_TIPOS,
    "Centro de Conciliación Laboral del Estado de México (CCLEM)": ["economica"],
    "PROFEDET, sede Toluca": ["economica"],
    "Centro Federal de Conciliación y Registro Laboral (CFCRL) - PROFEDET": ["economica"],
    "Secretaría de Igualdad Sustantiva y Cuidados (UAEMéx)": PSICO_FISICA_SEXUAL,
    "CODHEM - Visitaduría Adjunta de Atención Integral a Niñas, Niños y Adolescentes": TODOS_LOS_TIPOS,
    "CODHEM - Visitaduría Adjunta de Atención a Personas con Discapacidad, Adultos Mayores y Atención Empresarial": TODOS_LOS_TIPOS,
    "CODHEM - Visitaduría Adjunta de Atención a la Trata de Personas y Desaparición Forzada": ["psicologica", "economica", "fisica", "sexual"],
    "CODHEM - Visitaduría Adjunta de Atención a Personas Migrantes, Periodistas y Defensores": ["psicologica", "patrimonial", "fisica", "sexual"],
    "CODHEM - Visitaduría Adjunta de Atención a Pueblos Indígenas y Afrodescendientes": TODOS_LOS_TIPOS,
    "CODHEM - Visitaduría Adjunta de Igualdad de Género y No Discriminación": TODOS_LOS_TIPOS,
    "Hospital General de Chimalhuacán (90 Camas)": ["fisica", "sexual"],
    "UNEME CISAME Chimalhuacán (Centro Integral de Salud Mental)": ["psicologica"],
    "Dirección General de Seguridad Ciudadana y Tránsito Municipal de Chimalhuacán": TODOS_LOS_TIPOS,
    "Centro Comunitario de Salud Mental y Adicciones (UNEME-CECOSAMA) Chimalhuacán": ["psicologica"]
};

function normalizarTexto(texto) {
    return String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const clasificacionNormalizada = new Map(
    Object.entries(CLASIFICACION_INSTITUCIONES).map(([nombre, tipos]) => [normalizarTexto(nombre), tipos])
);

// Claves de tipo que atiende una institución (vacío si no tiene clasificación).
function tiposDeInstitucion(nombre) {
    return clasificacionNormalizada.get(normalizarTexto(nombre)) || [];
}

// Convierte un nombre de tipo de la API (p. ej. "Violencia física") en su clave.
function claveDeTipo(nombre) {
    const texto = normalizarTexto(nombre);
    const raices = [
        ["psicolog", "psicologica"],
        ["econom", "economica"],
        ["patrimon", "patrimonial"],
        ["fisic", "fisica"],
        ["sexual", "sexual"]
    ];
    const encontrado = raices.find(([raiz]) => texto.includes(raiz));
    return encontrado ? encontrado[1] : null;
}

// Nombres ("Violencia psicológica", ...) de los tipos que atiende una institución.
// resultados_busqued.js los muestra como etiquetas en cada tarjeta.
function violenciasDe(nombre) {
    return tiposDeInstitucion(nombre)
        .map(clave => TIPOS_VIOLENCIA.find(tipo => tipo.clave === clave))
        .filter(Boolean)
        .map(tipo => tipo.largo);
}

// Una institución pasa el filtro si atiende al menos uno de los tipos elegidos.
// Sin tipos elegidos (o "Todas") no se filtra nada.
function coincideTipos(nombre, seleccionados) {
    if (!seleccionados || !seleccionados.length) return true;
    const tipos = tiposDeInstitucion(nombre);
    return seleccionados.some(clave => tipos.includes(clave));
}

function tiposSeleccionados(raiz = document) {
    return [...raiz.querySelectorAll('input[name="tipo"]:checked')].map(input => input.value);
}

// Lee ?tipo=psicologica&tipo=fisica de la URL, descartando valores no válidos.
function leerTiposUrl(parametros) {
    return parametros.getAll("tipo").filter(clave => TODOS_LOS_TIPOS.includes(clave));
}

function estilosFiltroViolencia() {
    if (document.getElementById("estilos-filtro-violencia")) return;
    const estilo = document.createElement("style");
    estilo.id = "estilos-filtro-violencia";
    estilo.textContent = `
        .filtro-violencia-contenedor { margin-top: 12px; }
        .filtro-violencia { border: 1px solid #d5b6dd; border-radius: 12px; background: #fff; }
        .filtro-violencia > summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 50px; padding: 12px 16px; color: #5e3b69; font-weight: 800; cursor: pointer; list-style: none; }
        .filtro-violencia > summary::-webkit-details-marker { display: none; }
        .filtro-violencia > summary span { color: #702283; font-weight: 600; text-align: right; }
        .opciones-filtro-violencia { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; padding: 0 16px 16px; }
        .opciones-filtro-violencia label { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; background: #fdf3fb; color: #4e444f; font-weight: 600; cursor: pointer; }
        .opciones-filtro-violencia input { width: 18px; height: 18px; accent-color: #923b61; }
    `;
    document.head.append(estilo);
}

// Crea el desplegable de tipos de violencia dentro de "contenedor".
// Los casillas tienen name="tipo", así que se envían solas con el formulario GET.
// "Todas" no tiene name: cuando está marcada, ninguna casilla de tipo se envía.
function montarFiltroViolencia(contenedor, { seleccionados = [], alCambiar = () => {} } = {}) {
    if (!contenedor) return;
    estilosFiltroViolencia();
    contenedor.replaceChildren();

    const desplegable = document.createElement("details");
    desplegable.className = "filtro-violencia";

    const resumen = document.createElement("summary");
    resumen.textContent = "Tipo de violencia";
    const valorResumen = document.createElement("span");
    resumen.append(valorResumen);

    const opciones = document.createElement("div");
    opciones.className = "opciones-filtro-violencia";

    const todas = document.createElement("input");
    todas.type = "checkbox";
    todas.dataset.todas = "1";
    todas.checked = seleccionados.length === 0;
    const etiquetaTodas = document.createElement("label");
    etiquetaTodas.append(todas, " Todas");
    opciones.append(etiquetaTodas);

    const casillas = TIPOS_VIOLENCIA.map(tipo => {
        const casilla = document.createElement("input");
        casilla.type = "checkbox";
        casilla.name = "tipo";
        casilla.value = tipo.clave;
        casilla.checked = seleccionados.includes(tipo.clave);
        const etiqueta = document.createElement("label");
        etiqueta.append(casilla, " " + tipo.es);
        opciones.append(etiqueta);
        return casilla;
    });

    function actualizarResumen() {
        const marcadas = casillas.filter(casilla => casilla.checked);
        valorResumen.textContent = marcadas.length === 0
            ? "Todas"
            : marcadas.map(casilla => TIPOS_VIOLENCIA.find(tipo => tipo.clave === casilla.value).es).join(", ");
    }

    todas.addEventListener("change", () => {
        if (todas.checked) {
            casillas.forEach(casilla => { casilla.checked = false; });
        } else {
            todas.checked = true;
        }
        actualizarResumen();
        alCambiar(tiposSeleccionados(contenedor));
    });

    casillas.forEach(casilla => {
        casilla.addEventListener("change", () => {
            todas.checked = !casillas.some(item => item.checked);
            actualizarResumen();
            alCambiar(tiposSeleccionados(contenedor));
        });
    });

    actualizarResumen();
    desplegable.append(resumen, opciones);
    contenedor.append(desplegable);
}
