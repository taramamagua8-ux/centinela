const instituciones = [
    {
        id: "linea-sin-violencia",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["maltrato", "acoso", "intimidación", "mujeres en situación de violencia"],
        nombre: "Línea Sin Violencia - Estado de México",
        descripcion: "Servicio estatal de orientación para mujeres en situación de violencia.",
        ubicacion: "Estado de México",
        servicios: ["Psicológico", "Jurídico", "Orientación"],
        palabras: "mujeres violencia apoyo asesoría emergencia"
    },
    {
        id: "unidas",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia física", "Violencia sexual"],
        etiquetas: ["violencia de género", "atención a mujeres", "emergencia"],
        nombre: "UNIDAS Chimalhuacán (UEPAVIG)",
        descripcion: "Atención y orientación para mujeres.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Mujeres", "Orientación", "Atención"],
        palabras: "violencia genero mujeres apoyo uepavig chimalhuacan"
    },
    {
        id: "direccion-mujeres",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia física"],
        etiquetas: ["atención municipal", "orientación jurídica", "mujeres"],
        nombre: "Dirección de las Mujeres de Chimalhuacán",
        descripcion: "Área municipal de atención y orientación para mujeres.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Mujeres", "Orientación", "Apoyo"],
        palabras: "violencia psicología jurídica social"
    },
    {
        id: "ceavem",
        violencias: ["Violencia física", "Violencia sexual", "Violencia psicológica", "Violencia patrimonial"],
        etiquetas: ["víctimas de delito", "reparación integral", "carpetas"],
        nombre: "Comisión Ejecutiva de Atención a Víctimas",
        descripcion: "Institución estatal de atención a víctimas.",
        ubicacion: "Metepec, Estado de México",
        servicios: ["Víctimas", "Jurídico", "Psicológico"],
        palabras: "delitos violencia asesoría apoyo ceavem"
    },
    {
        id: "ceavem-oriente",
        violencias: ["Violencia física", "Violencia sexual", "Violencia patrimonial"],
        etiquetas: ["víctimas de delito", "canalización", "reparación"],
        nombre: "CEAVEM - Subdirección Regional Oriente y Coordinación Regional Oriente I - CROSA",
        descripcion: "Unidad regional de la Comisión Ejecutiva de Atención a Víctimas del Estado de México.",
        ubicacion: "Nezahualcóyotl, Estado de México",
        servicios: ["Atención a víctimas", "Orientación", "Canalización"],
        palabras: "delitos violencia atención orientación nezahualcoyotl"
    },
    {
        id: "cjm-ecatepec",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["denuncia", "medidas de protección", "acompañamiento"],
        nombre: "Centro de Justicia para las Mujeres de Ecatepec",
        descripcion: "Centro especializado en atención y orientación para mujeres.",
        ubicacion: "Ecatepec, Estado de México",
        servicios: ["Jurídico", "Psicológico", "Justicia"],
        palabras: "violencia mujeres protección denuncia"
    },
    {
        id: "cjm-toluca",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["denuncia", "medidas de protección", "acompañamiento"],
        nombre: "Centro de Justicia para las Mujeres de Toluca",
        descripcion: "Centro especializado en atención a mujeres.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Jurídico", "Psicológico", "Justicia"],
        palabras: "violencia mujeres protección denuncia"
    },
    {
        id: "cjm-cuautitlan",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["denuncia", "medidas de protección", "acompañamiento"],
        nombre: "Centro de Justicia para las Mujeres de Cuautitlán Izcalli",
        descripcion: "Centro de atención y orientación para mujeres.",
        ubicacion: "Cuautitlán Izcalli, Estado de México",
        servicios: ["Jurídico", "Psicológico", "Justicia"],
        palabras: "violencia mujeres protección denuncia"
    },
    {
        id: "cjm-amecameca",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["denuncia", "medidas de protección", "acompañamiento"],
        nombre: "Centro de Justicia para las Mujeres de Amecameca",
        descripcion: "Centro de atención especializada para mujeres.",
        ubicacion: "Amecameca, Estado de México",
        servicios: ["Jurídico", "Psicológico", "Justicia"],
        palabras: "violencia mujeres protección denuncia"
    },
    {
        id: "linea-vida",
        violencias: ["Violencia psicológica"],
        etiquetas: ["crisis emocional", "ansiedad", "depresión", "apoyo emocional"],
        nombre: "Línea de la Vida",
        descripcion: "Servicio de orientación en temas de salud mental y bienestar emocional.",
        ubicacion: "Servicio nacional",
        servicios: ["Salud mental", "Orientación", "Apoyo emocional"],
        palabras: "psicología emocional crisis bienestar"
    },
    {
        id: "procuraduria-nna",
        violencias: ["Violencia física", "Violencia sexual", "Violencia psicológica"],
        etiquetas: ["niñez", "adolescencia", "maltrato infantil", "acoso"],
        nombre: "Procuraduría Municipal de Protección de Niñas, Niños y Adolescentes (Nezahualcóyotl)",
        descripcion: "Protección de los derechos de niñas, niños y adolescentes.",
        ubicacion: "Nezahualcóyotl, Estado de México",
        servicios: ["Protección", "Infancia", "Adolescencia"],
        palabras: "menores familia derechos violencia protección"
    },
    {
        id: "dif-edomex",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia económica"],
        etiquetas: ["familia", "maltrato infantil", "asistencia alimentaria"],
        nombre: "Sistema Municipal DIF Chimalhuacán",
        descripcion: "Asistencia social y atención a las familias del municipio.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Asistencia social", "Familias", "Protección"],
        palabras: "niños adolescentes familia apoyo social"
    },
    {
        id: "secretaria-mujeres",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["igualdad", "políticas de género", "atención a mujeres"],
        nombre: "Secretaría de las Mujeres del Estado de México",
        descripcion: "Dependencia estatal relacionada con la atención y los derechos de las mujeres.",
        ubicacion: "Estado de México",
        servicios: ["Mujeres", "Orientación", "Igualdad"],
        palabras: "violencia género apoyo psicológico jurídico"
    },
    {
        id: "codhem",
        violencias: ["Violencia física", "Violencia psicológica", "Violencia patrimonial"],
        etiquetas: ["queja", "autoridades", "derechos humanos"],
        nombre: "Comisión de Derechos Humanos del Estado de México (CODHEM)",
        descripcion: "Organismo público relacionado con la protección de los derechos humanos.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Derechos humanos", "Orientación", "Quejas"],
        palabras: "discriminación abuso derechos denuncia"
    },
    {
        id: "fgjem",
        violencias: ["Violencia física", "Violencia sexual", "Violencia patrimonial", "Violencia económica"],
        etiquetas: ["denuncia penal", "delitos", "carpeta de investigación"],
        nombre: "Fiscalía General de Justicia",
        descripcion: "Institución encargada de la procuración de justicia en el Estado de México.",
        ubicacion: "Estado de México",
        servicios: ["Justicia", "Denuncias", "Delitos"],
        palabras: "violencia denuncia delitos investigación"
    },
    {
        id: "dif-nacional",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia económica"],
        etiquetas: ["familia", "protección", "asistencia social"],
        nombre: "Sistema Nacional DIF",
        descripcion: "Sistema nacional relacionado con la asistencia y protección familiar.",
        ubicacion: "Ciudad de México",
        servicios: ["Asistencia social", "Familias", "Protección"],
        palabras: "niños adolescentes familia apoyo"
    },
    {
        id: "red-refugios",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia sexual", "Violencia económica"],
        etiquetas: ["refugio", "albergue", "mujeres"],
        nombre: "Red Nacional de Refugios A.C.",
        descripcion: "Organización que trabaja para brindar apoyo y protección a mujeres en situación de violencia.",
        ubicacion: "México",
        servicios: ["Orientación", "Protección", "Información sobre refugios"],
        palabras: "mujeres violencia apoyo protección refugios"
    }
    ,{
        id: "cacem",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia sexual"],
        etiquetas: ["escuela", "bullying", "acoso escolar", "alumnos"],
        nombre: "CONVIVE. Consejo para la Convivencia Escolar",
        descripcion: "Convivencia escolar y atención ante la violencia en las escuelas.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Violencia escolar", "Mediación", "Orientación"],
        palabras: "escuela escolar estudiantes alumnos bullying acoso convivencia convive cacem toluca"
    }
    ,{
        id: "sipinna-edomex",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia sexual"],
        etiquetas: ["niñas y niños", "infancia", "protección de derechos"],
        nombre: "Secretaría Ejecutiva del SIPINNA Estado de México",
        descripcion: "Coordina la protección de los derechos de la infancia y la adolescencia.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Coordinación", "Infancia", "Orientación"],
        palabras: "niñas niños adolescentes menores familias derechos sipinna toluca politicas publicas"
    }
    ,{
        id: "imedis",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial"],
        etiquetas: ["discapacidad", "cuidadoras", "accesibilidad"],
        nombre: "Instituto Mexiquense para la Discapacidad (IMEDIS)",
        descripcion: "Orientación y promoción de derechos de las personas con discapacidad.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Discapacidad", "Orientación", "Vinculación"],
        palabras: "discapacidad inclusion accesibilidad cuidadoras familias derechos salud imedis toluca"
    }
    ,{
        id: "difem-adultos-mayores",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física"],
        etiquetas: ["adultos mayores", "negligencia", "abandono"],
        nombre: "Coordinación de Atención a Adultos Mayores del DIFEM",
        descripcion: "Atención, orientación y canalización para personas adultas mayores.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Adultos mayores", "Trabajo social", "Canalización"],
        palabras: "adultos mayores abandono negligencia familias cuidadoras difem asistencia social toluca"
    }
    ,{
        id: "cclem",
        violencias: ["Violencia económica", "Violencia patrimonial", "Violencia psicológica"],
        etiquetas: ["laboral", "despido", "salario", "conciliación"],
        nombre: "Centro de Conciliación Laboral del Estado de México (CCLEM)",
        descripcion: "Conciliación en conflictos laborales antes de llegar a juicio.",
        ubicacion: "Toluca, Tlalnepantla, Ecatepec y Texcoco, Estado de México",
        servicios: ["Laboral", "Conciliación", "Orientación"],
        palabras: "trabajo laboral trabajadores empleadores conflicto conciliacion despido toluca tlalnepantla ecatepec texcoco"
    }
    ,{
        id: "profedet-toluca",
        violencias: ["Violencia económica", "Violencia patrimonial"],
        etiquetas: ["laboral", "defensa gratuita", "salario"],
        nombre: "PROFEDET, sede Toluca",
        descripcion: "Asesoría jurídica y representación legal gratuita en asuntos laborales federales.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Jurídico", "Laboral", "Gratuito"],
        palabras: "trabajo laboral trabajadores asesoria juridica defensa gratuita profedet toluca federal"
    }
    ,{
        id: "profedet-naucalpan",
        violencias: ["Violencia económica", "Violencia patrimonial"],
        etiquetas: ["laboral", "conciliación", "trabajadores"],
        nombre: "Centro Federal de Conciliación y Registro Laboral (CFCRL) - PROFEDET",
        descripcion: "Referencia para asuntos laborales de competencia federal.",
        ubicacion: "Ciudad de México",
        servicios: ["Laboral", "Conciliación", "Orientación"],
        palabras: "trabajo laboral trabajadores conflicto conciliacion cfcrl profedet federal"
    }
    ,{
        id: "uaemex-igualdad",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia sexual", "Violencia económica"],
        etiquetas: ["comunidad universitaria", "acoso", "igualdad"],
        nombre: "Secretaría de Igualdad Sustantiva y Cuidados (UAEMéx)",
        descripcion: "Prevención y acompañamiento por violencia de género en la comunidad universitaria.",
        ubicacion: "Ciudad Universitaria, Toluca, Estado de México",
        servicios: ["Violencia de género", "Acompañamiento", "Comunidad UAEMéx"],
        palabras: "universidad uaemex alumnado docentes genero igualdad inclusion acompañamiento prevencion violencia toluca"
    }
    ,{
        id: "codhem-nna",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia sexual"],
        etiquetas: ["niñez", "queja", "derechos humanos"],
        nombre: "CODHEM - Visitaduría Adjunta de Atención Integral a Niñas, Niños y Adolescentes",
        descripcion: "Quejas por violaciones a derechos humanos de niñas, niños y adolescentes.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Quejas", "Niñez y adolescencia", "Derechos humanos"],
        palabras: "codhem derechos humanos quejas visitaduria autoridades servidores publicos toluca niñas niños adolescentes menores infancia cuidadoras"
    }
    ,{
        id: "codhem-discapacidad",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia económica", "Violencia patrimonial"],
        etiquetas: ["discapacidad", "adultos mayores", "queja"],
        nombre: "CODHEM - Visitaduría Adjunta de Atención a Personas con Discapacidad, Adultos Mayores y Atención Empresarial",
        descripcion: "Quejas por violaciones a derechos humanos de personas con discapacidad y adultas mayores.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Quejas", "Discapacidad", "Adultos mayores"],
        palabras: "codhem derechos humanos quejas visitaduria autoridades servidores publicos toluca discapacidad adultos mayores empresas"
    }
    ,{
        id: "codhem-trata",
        violencias: ["Violencia sexual", "Violencia física", "Violencia psicológica"],
        etiquetas: ["trata de personas", "desaparición", "queja"],
        nombre: "CODHEM - Visitaduría Adjunta de Atención a la Trata de Personas y Desaparición Forzada",
        descripcion: "Acompañamiento en derechos humanos a víctimas y familiares de trata o desaparición forzada.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Quejas", "Trata de personas", "Desaparición forzada"],
        palabras: "codhem derechos humanos quejas visitaduria autoridades servidores publicos toluca trata desaparicion forzada victimas familiares"
    }
    ,{
        id: "codhem-migrantes",
        violencias: ["Violencia psicológica", "Violencia física"],
        etiquetas: ["migrantes", "periodistas", "defensores", "queja"],
        nombre: "CODHEM - Visitaduría Adjunta de Atención a Personas Migrantes, Periodistas y Defensores",
        descripcion: "Quejas por violaciones a derechos humanos de migrantes, periodistas y personas defensoras.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Quejas", "Migrantes", "Periodistas y defensores"],
        palabras: "codhem derechos humanos quejas visitaduria autoridades servidores publicos toluca migrantes periodistas defensores huehuetoca"
    }
    ,{
        id: "codhem-indigenas",
        violencias: ["Violencia psicológica", "Violencia física", "Violencia económica", "Violencia patrimonial"],
        etiquetas: ["pueblos indígenas", "afrodescendientes", "queja"],
        nombre: "CODHEM - Visitaduría Adjunta de Atención a Pueblos Indígenas y Afrodescendientes",
        descripcion: "Quejas por violaciones a derechos humanos de pueblos indígenas y afrodescendientes.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Quejas", "Pueblos indígenas", "Afrodescendientes"],
        palabras: "codhem derechos humanos quejas visitaduria autoridades servidores publicos toluca indigenas pueblos originarios comunidades afrodescendientes"
    }
    ,{
        id: "codhem-igualdad",
        violencias: ["Violencia psicológica", "Violencia económica", "Violencia patrimonial", "Violencia física", "Violencia sexual"],
        etiquetas: ["mujeres", "no discriminación", "diversidad", "queja"],
        nombre: "CODHEM - Visitaduría Adjunta de Igualdad de Género y No Discriminación",
        descripcion: "Quejas por violaciones a derechos humanos y discriminación hacia mujeres y diversidad sexogenérica.",
        ubicacion: "Toluca, Estado de México",
        servicios: ["Quejas", "Igualdad de género", "No discriminación"],
        palabras: "codhem derechos humanos quejas visitaduria autoridades servidores publicos toluca mujeres genero igualdad discriminacion diversidad sexogenerica lgbt violencia"
    }
    ,{
        id: "hospital-chimalhuacan",
        etiquetas: ["urgencias", "hospitalización", "atención médica", "sin seguridad social"],
        nombre: "Hospital General de Chimalhuacán (90 Camas)",
        descripcion: "Hospital público de segundo nivel con urgencias las 24 horas.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Urgencias", "Hospitalización", "Cirugía"],
        palabras: "hospital urgencias salud medico medica emergencia lesiones golpes chimalhuacan isem 90 camas"
    }
    ,{
        id: "cisame-chimalhuacan",
        etiquetas: ["salud mental", "ansiedad", "depresión", "psiquiatría"],
        nombre: "UNEME CISAME Chimalhuacán (Centro Integral de Salud Mental)",
        descripcion: "Atención ambulatoria en salud mental.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Psicología", "Psiquiatría", "Psicoterapia"],
        palabras: "uneme salud mental psicologia psiquiatria ansiedad depresion emocional chimalhuacan isem"
    }
    ,{
        id: "cecosama-chimalhuacan",
        etiquetas: ["adicciones", "salud mental", "prevención"],
        nombre: "Centro Comunitario de Salud Mental y Adicciones (UNEME-CECOSAMA) Chimalhuacán",
        descripcion: "Prevención y tratamiento ambulatorio de adicciones y salud mental.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Adicciones", "Psicoterapia", "Seguimiento médico"],
        palabras: "uneme cecosama capa adicciones drogas alcohol tabaco salud mental psicologia chimalhuacan"
    }
    ,{
        id: "seguridad-chimalhuacan",
        etiquetas: ["emergencias", "denuncia", "policía de proximidad", "violencia de género"],
        nombre: "Dirección General de Seguridad Ciudadana y Tránsito Municipal de Chimalhuacán",
        descripcion: "Vigilancia, prevención del delito y atención de emergencias en el municipio.",
        ubicacion: "Chimalhuacán, Estado de México",
        servicios: ["Emergencias", "Patrullaje", "Policía de Género"],
        palabras: "policia seguridad emergencia patrullaje cuadrantes puntos violeta chimalerta c4 genero denuncia chimalhuacan"
    }
];

function normalizar(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

const parametros = new URLSearchParams(window.location.search);
const busqueda = parametros.get("q") || "";
let tiposFiltro = leerTiposUrl(parametros);
let catalogoActual = [];

const textoBusqueda = document.getElementById("textoBusqueda");
const campoBusqueda = document.getElementById("nuevaBusqueda");
const listaResultados = document.getElementById("listaResultados");
const mensaje = document.getElementById("mensajeSinResultados");
const cantidad = document.getElementById("cantidadResultados");

textoBusqueda.textContent = busqueda
    ? 'Resultados para: "' + busqueda + '"'
    : "Todas las instituciones disponibles";

campoBusqueda.value = busqueda;

montarFiltroViolencia(document.getElementById("filtroViolencia"), {
    seleccionados: tiposFiltro,
    alCambiar: alCambiarFiltro
});

const palabrasBusqueda = normalizar(busqueda)
    .trim()
    .split(/\s+/)
    .filter(Boolean);

const categorias = {
    psicologica: ["psicolog", "emocional", "mental"],
    juridica: ["juridic", "justicia", "denuncia", "abogad"],
    medica: ["salud", "medic"],
    proteccion: ["proteccion", "refugio", "seguridad"],
    social: ["social", "comunit", "familia"]
};

function coincide(contenido, palabra) {
    const raices = categorias[palabra];
    if (raices) {
        return raices.some(function(raiz) {
            return contenido.includes(raiz);
        });
    }
    return contenido.includes(palabra);
}

function enriquecer(item) {
    // Las violencias salen de la clasificación compartida (violencias.js);
    // las etiquetas extra, de la referencia con el mismo nombre.
    const referencia = instituciones.find(r => normalizar(r.nombre) === normalizar(item.nombre));
    return {
        ...item,
        violencias: violenciasDe(item.nombre),
        etiquetas: referencia ? referencia.etiquetas : (item.etiquetas || [])
    };
}

function renderizarResultados(catalogoOriginal) {
    catalogoActual = catalogoOriginal;
    listaResultados.replaceChildren();
    const catalogo = catalogoOriginal.map(enriquecer);
    const nombresCatalogo = new Set(catalogo.map(item => normalizar(item.nombre)));
    const referencias = instituciones.filter(item => !nombresCatalogo.has(normalizar(item.nombre)));
    const encontrados = [...catalogo, ...referencias.map(enriquecer)].filter(function(institucion) {

        if (!coincideTipos(institucion.nombre, tiposFiltro)) return false;

        const contenido = normalizar(
            institucion.nombre + " " +
            institucion.descripcion + " " +
            institucion.ubicacion + " " +
            institucion.servicios.join(" ") + " " +
            (institucion.violencias || []).join(" ") + " " +
            (institucion.etiquetas || []).join(" ") + " " +
            institucion.palabras
        );

        return palabrasBusqueda.every(function(palabra) {
            return coincide(contenido, palabra);
        });

    });

    cantidad.textContent = encontrados.length === 1
        ? "1 institución encontrada"
        : encontrados.length + " instituciones encontradas";

    if (encontrados.length === 0) {

        mensaje.hidden = false;

    } else {

        mensaje.hidden = true;

        encontrados.forEach(function(institucion) {

            const tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta-resultado";

            const informacion = document.createElement("div");
            informacion.className = "informacion";

            const nombre = document.createElement("h2");
            nombre.textContent = institucion.nombre;

            const descripcion = document.createElement("p");
            descripcion.textContent = institucion.descripcion;

            const ubicacion = document.createElement("p");
            ubicacion.textContent = "Ubicación: " + institucion.ubicacion;

            const etiquetas = document.createElement("div");

            [...institucion.servicios, ...(institucion.violencias || [])].forEach(function(servicio) {

                const etiqueta = document.createElement("span");
                etiqueta.className = "etiqueta";
                etiqueta.textContent = servicio;

                etiquetas.appendChild(etiqueta);

            });

            const boton = document.createElement("a");
            boton.className = "boton-ver";
            boton.href = "detalle_institucion.html?id=" + institucion.id;
            boton.textContent = "Ver más";

            informacion.appendChild(nombre);
            informacion.appendChild(descripcion);
            informacion.appendChild(ubicacion);
            informacion.appendChild(etiquetas);

            tarjeta.appendChild(informacion);
            tarjeta.appendChild(boton);

            listaResultados.appendChild(tarjeta);

        });

    }

}
// Al cambiar el desplegable: actualiza la URL sin recargar y vuelve a filtrar.
function alCambiarFiltro(tipos) {
    tiposFiltro = tipos;
    const destino = new URLSearchParams();
    if (busqueda) destino.set("q", busqueda);
    tipos.forEach(tipo => destino.append("tipo", tipo));
    const query = destino.toString();
    history.replaceState(null, "", "resultados_busqued.html" + (query ? "?" + query : ""));
    renderizarResultados(catalogoActual);
}

renderizarResultados([]);
catalogoInstituciones.listar().then(renderizarResultados).catch(() => {
    /* Mostrar las referencias incluso si la API del catálogo está fuera de servicio. */
});

document.getElementById("formularioResultados").addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nuevaBusqueda = campoBusqueda.value.trim();

    if (nuevaBusqueda !== "") {
        const destino = new URLSearchParams({ q: nuevaBusqueda });
        tiposFiltro.forEach(tipo => destino.append("tipo", tipo));
        window.location.href = "resultados_busqued.html?" + destino.toString();
    }

});