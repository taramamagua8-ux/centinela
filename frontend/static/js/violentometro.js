const flujo = JSON.parse(sessionStorage.getItem('centinela_flujo') || 'null');
const form = document.getElementById('form-violentometro');
const escala = document.getElementById('escala-violentometro');
const opciones = document.getElementById('opciones-violentometro');
const control = document.getElementById('control-violentometro');
const nombreSeleccion = document.getElementById('seleccion-violentometro');
const descripcion = document.getElementById('descripcion-violentometro');
const ejemplo = document.getElementById('ejemplo-violentometro');
const textoEjemplo = document.getElementById('texto-ejemplo-violentometro');
const identificacion = document.getElementById('identificacion-violentometro');
const listaIdentificacion = document.getElementById('lista-identificacion-violentometro');
const pregunta = document.getElementById('pregunta-violentometro');
const aviso = document.getElementById('aviso-violentometro');
const continuar = document.getElementById('continuar-violentometro');
const btnIdioma = document.getElementById('btn-idioma-violentometro');
const consulta = document.getElementById('consulta-violentometro');
const btnConsulta = document.getElementById('btn-consulta-violentometro');
const avisoConsulta = document.getElementById('aviso-consulta-violentometro');

const paletaViolentometro = [
    '#F9D94A', // Amarillo
    '#F5A623', // Amarillo naranja
    '#F07832', // Naranja
    '#E84B35', // Rojo anaranjado
    '#C62828'  // Rojo intenso
];

const TEXTOS = {
    es: {
        tituloPagina: 'Violentómetro | Centinela Digital',
        volver: 'Volver',
        titulo: 'Violentómetro',
        intro: 'Selecciona o desliza el indicador para conocer los diferentes tipos de violencia.',
        preguntaVictima: '¿Qué tipo de violencia estás viviendo?',
        preguntaTestigo: '¿Qué tipo de violencia observaste?',
        cargando: 'Cargando los tipos de violencia…',
        errorCarga: 'No se pudieron cargar los tipos de violencia.',
        sinTipos: 'Por el momento no hay tipos de violencia disponibles.',
        control: 'Tipo de violencia',
        sinSeleccionar: 'Sin seleccionar',
        comoIdentificar: '¿Cómo identificarla?',
        ejemplo: 'Ejemplo',
        continuar: 'Continuar al formulario',
        consultaPregunta: '¿Quieres consultar una institución con tu tipo de violencia?',
        consultar: 'Consultar',
        avisoConsulta: 'Si ingresas se perderán tus datos actuales de tu reporte. Da clic nuevamente para continuar.',
        cambiarIdioma: 'English'
    },
    en: {
        tituloPagina: 'Violence meter | Centinela Digital',
        volver: 'Back',
        titulo: 'Violence meter',
        intro: 'Select or slide the indicator to learn about the different types of violence.',
        preguntaVictima: 'What type of violence are you experiencing?',
        preguntaTestigo: 'What type of violence did you witness?',
        cargando: 'Loading the types of violence…',
        errorCarga: 'The types of violence could not be loaded.',
        sinTipos: 'There are no types of violence available at the moment.',
        control: 'Type of violence',
        sinSeleccionar: 'Not selected',
        comoIdentificar: 'How to identify it',
        ejemplo: 'Example',
        continuar: 'Continue to the form',
        consultaPregunta: 'Do you want to consult an institution for your type of violence?',
        consultar: 'Consult',
        avisoConsulta: 'If you continue, your current report data will be lost. Click again to continue.',
        cambiarIdioma: 'Español'
    }
};

const identificacionPorTipo = new Map([
    [1, {
        es: {
            lista: [
                'Insultos, burlas o humillaciones constantes.',
                'Amenazas, intimidación o chantaje emocional.',
                'Control de amistades, actividades o decisiones personales.',
                'Hacer sentir culpable a la persona o minimizar sus emociones.'
            ],
            ejemplo: 'Una persona ridiculiza a su pareja frente a otras personas y la insulta para hacerla sentir menos.'
        },
        en: {
            lista: [
                'Constant insults, mockery or humiliation.',
                'Threats, intimidation or emotional blackmail.',
                'Control over friendships, activities or personal decisions.',
                'Making the person feel guilty or minimizing their emotions.'
            ],
            ejemplo: 'A person ridicules their partner in front of others and insults them to make them feel small.'
        }
    }],

    [2, {
        es: {
            lista: [
                'Empujones, golpes o bofetadas.',
                'Sujetar a alguien por la fuerza.',
                'Lanzar objetos contra una persona.',
                'Impedir físicamente que alguien se retire de un lugar.'
            ],
            ejemplo: 'Durante una discusión, una persona empuja a otra o la sujeta del brazo para impedir que se aleje.'
        },
        en: {
            lista: [
                'Pushing, hitting or slapping.',
                'Grabbing someone by force.',
                'Throwing objects at a person.',
                'Physically preventing someone from leaving a place.'
            ],
            ejemplo: 'During an argument, a person pushes another or grabs their arm to keep them from walking away.'
        }
    }],

    [3, {
        es: {
            lista: [
                'Tocar el cuerpo de alguien sin su consentimiento.',
                'Presionar o forzar a una persona a realizar actos sexuales.',
                'Realizar comentarios o insinuaciones sexuales no deseadas.',
                'Ignorar o no respetar los límites personales.'
            ],
            ejemplo: 'Una persona toca íntimamente a otra sin su consentimiento.'
        },
        en: {
            lista: [
                'Touching someone\'s body without their consent.',
                'Pressuring or forcing a person into sexual acts.',
                'Making unwanted sexual comments or innuendos.',
                'Ignoring or disrespecting personal boundaries.'
            ],
            ejemplo: 'A person touches another intimately without their consent.'
        }
    }],

    [4, {
        es: {
            lista: [
                'Controlar el dinero o el sueldo de la pareja.',
                'Impedir que alguien trabaje o estudie para obtener ingresos.',
                'Negar dinero para necesidades básicas.',
                'Obligar a entregar ingresos o controlar los gastos personales.'
            ],
            ejemplo: 'Una persona controla el sueldo de su pareja y le impide usar su propio dinero para gastos básicos.'
        },
        en: {
            lista: [
                'Controlling a partner\'s money or salary.',
                'Preventing someone from working or studying to earn an income.',
                'Denying money for basic needs.',
                'Forcing someone to hand over their income or controlling their personal spending.'
            ],
            ejemplo: 'A person controls their partner\'s salary and prevents them from using their own money for basic expenses.'
        }
    }],

    [5, {
        es: {
            lista: [
                'Retener documentos personales sin autorización.',
                'Destruir, esconder o dañar pertenencias.',
                'Apropiarse de objetos o bienes de otra persona.',
                'Impedir que alguien utilice sus pertenencias o propiedades.'
            ],
            ejemplo: 'Una persona retiene los documentos personales de su pareja o destruye sus pertenencias.'
        },
        en: {
            lista: [
                'Keeping someone\'s personal documents without authorization.',
                'Destroying, hiding or damaging belongings.',
                'Taking objects or property that belong to another person.',
                'Preventing someone from using their belongings or property.'
            ],
            ejemplo: 'A person keeps their partner\'s personal documents or destroys their belongings.'
        }
    }]
]);

let idioma = 'es';
let avisoClave = 'cargando';
let tipos = [];
let segmentos = [];
let puntero = null;
let indiceSeleccionado = -1;
let ultimaPosicion;
let confirmandoConsulta = false;

function ordenarTiposViolencia(lista) {
    const orden = [
        'psicologica',
        'economica',
        'patrimonial',
        'fisica',
        'sexual'
    ];

    function normalizar(texto) {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    return [...lista].sort((a, b) => {
        const nombreA = normalizar(a.nombre);
        const nombreB = normalizar(b.nombre);

        const posicionA = orden.findIndex(tipo => nombreA.includes(tipo));
        const posicionB = orden.findIndex(tipo => nombreB.includes(tipo));

        return (posicionA === -1 ? 999 : posicionA) -
               (posicionB === -1 ? 999 : posicionB);
    });
}

function colorCategoria(indice) {
    const avance = Math.max(0, indice) / Math.max(1, tipos.length - 1);
    return paletaViolentometro[Math.round(avance * (paletaViolentometro.length - 1))];
}

function etiquetaSegmento(tipo) {
    const info = TIPOS_VIOLENCIA.find(item => item.clave === claveDeTipo(tipo.nombre));
    return info ? info[idioma] : tipo.nombre;
}

function etiquetaLarga(tipo) {
    if (idioma === 'es') return tipo.nombre;
    const info = TIPOS_VIOLENCIA.find(item => item.clave === claveDeTipo(tipo.nombre));
    return info ? info.enLargo : tipo.nombre;
}

function pintar() {
    const t = TEXTOS[idioma];
    const indice = indiceSeleccionado;
    const tipo = tipos[indice];
    const posicionCentro = (Math.max(0, indice) + .5) / tipos.length;

    continuar.disabled = !tipo;
    control.value = Math.max(0, indice);
    control.setAttribute('aria-valuetext', tipo ? etiquetaSegmento(tipo) : t.sinSeleccionar);
    nombreSeleccion.textContent = tipo ? etiquetaLarga(tipo) : '';
    nombreSeleccion.hidden = !tipo;
    descripcion.textContent = tipo?.descripcion || '';
    descripcion.hidden = !descripcion.textContent;

    const informacion = identificacionPorTipo.get(Number(tipo?.id_tipo_violencia));
    listaIdentificacion.replaceChildren();

    if (informacion) {
        const datos = informacion[idioma];
        datos.lista.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            listaIdentificacion.append(li);
        });
        identificacion.hidden = false;
        textoEjemplo.textContent = datos.ejemplo;
        ejemplo.hidden = false;
    } else {
        identificacion.hidden = true;
        ejemplo.hidden = true;
        textoEjemplo.textContent = '';
    }

    consulta.hidden = !tipo;
    escala.style.setProperty('--color-violentometro', colorCategoria(indice));
    escala.style.setProperty('--posicion-violentometro', (ultimaPosicion ?? posicionCentro) * 100 + '%');
    segmentos.forEach((segmento, index) => segmento.classList.toggle('seleccionado', index === indice));
}

function aplicarIdioma() {
    const t = TEXTOS[idioma];
    document.documentElement.lang = idioma;
    document.title = t.tituloPagina;
    document.querySelectorAll('[data-i18n]').forEach(elemento => {
        elemento.textContent = t[elemento.dataset.i18n];
    });
    btnIdioma.textContent = t.cambiarIdioma;
    control.setAttribute('aria-label', t.control);
    pregunta.textContent = flujo?.rol === 'victima' ? t.preguntaVictima : t.preguntaTestigo;
    segmentos.forEach((segmento, index) => {
        segmento.textContent = etiquetaSegmento(tipos[index]);
    });
    if (tipos.length) {
        pintar();
    } else {
        aviso.textContent = t[avisoClave];
    }
    avisoConsulta.textContent = confirmandoConsulta ? t.avisoConsulta : '';
}

function actualizarSeleccion(indice, posicion) {
    indiceSeleccionado = indice;
    ultimaPosicion = posicion;
    confirmandoConsulta = false;
    avisoConsulta.hidden = true;
    avisoConsulta.textContent = '';
    pintar();
}

async function cargarViolentometro() {
    if (!flujo?.terminos || !['victima', 'testigo'].includes(flujo.rol)) {
        location.replace('formulario_reporte.html');
        return;
    }

    const respuesta = await fetch('/api/tipos-violencia');
    if (!respuesta.ok) {
        avisoClave = 'errorCarga';
        aplicarIdioma();
        return;
    }

    const datos = await respuesta.json();
    tipos = ordenarTiposViolencia(datos.tipos || []);
    if (!tipos.length) {
        avisoClave = 'sinTipos';
        aplicarIdioma();
        return;
    }

    segmentos = tipos.map((tipo, indice) => {
        const segmento = document.createElement('span');
        segmento.className = 'opcion-violentometro';
        segmento.style.setProperty('--color-opcion', colorCategoria(indice));
        segmento.textContent = etiquetaSegmento(tipo);
        opciones.append(segmento);
        return segmento;
    });
    control.max = tipos.length - 1;
    escala.style.setProperty('--categorias-violentometro', tipos.length);
    escala.hidden = false;
    aviso.textContent = '';
    actualizarSeleccion(tipos.findIndex(tipo => String(tipo.id_tipo_violencia) === String(flujo.tipoViolencia)));
}

function seleccionarConPuntero(evento) {
    const rect = control.getBoundingClientRect();
    const posicion = Math.min(1, Math.max(0, (evento.clientX - rect.left) / rect.width));
    const indice = Math.min(tipos.length - 1, Math.floor(posicion * tipos.length));
    actualizarSeleccion(indice, posicion);
}

control.addEventListener('pointerdown', evento => {
    if (!evento.isPrimary || evento.button !== 0 || !tipos.length) return;
    evento.preventDefault();
    control.focus({preventScroll: true});
    control.setPointerCapture(evento.pointerId);
    puntero = evento.pointerId;
    escala.classList.add('arrastrando-violentometro');
    seleccionarConPuntero(evento);
});
control.addEventListener('pointermove', evento => {
    if (evento.pointerId === puntero) seleccionarConPuntero(evento);
});
control.addEventListener('lostpointercapture', evento => {
    if (evento.pointerId !== puntero) return;
    puntero = null;
    escala.classList.remove('arrastrando-violentometro');
    actualizarSeleccion(indiceSeleccionado);
});
control.addEventListener('input', () => actualizarSeleccion(Number(control.value)));
control.addEventListener('keydown', evento => {
    if (evento.key === ' ' || evento.key === 'Enter') {
        evento.preventDefault();
        actualizarSeleccion(Number(control.value));
    }
});

form.addEventListener('submit', evento => {
    evento.preventDefault();
    if (indiceSeleccionado < 0) return;
    const seleccionado = String(tipos[indiceSeleccionado].id_tipo_violencia);
    flujo.tipoViolencia = seleccionado;
    sessionStorage.setItem('centinela_flujo', JSON.stringify(flujo));
    location.assign(flujo.rol === 'victima' ? 'ReporteVicAno.html' : 'ReporteTesAno.html');
});

// Consultar institución: primer clic avisa; el segundo borra el borrador y redirige al directorio filtrado.
btnConsulta.addEventListener('click', () => {
    const tipo = tipos[indiceSeleccionado];
    if (!tipo) return;

    if (!confirmandoConsulta) {
        confirmandoConsulta = true;
        avisoConsulta.textContent = TEXTOS[idioma].avisoConsulta;
        avisoConsulta.hidden = false;
        return;
    }

    const clave = claveDeTipo(tipo.nombre);
    if (!clave) return;
    sessionStorage.removeItem('centinela_flujo');
    location.assign('resultados_busqued.html?tipo=' + encodeURIComponent(clave));
});

btnIdioma.addEventListener('click', () => {
    idioma = idioma === 'es' ? 'en' : 'es';
    aplicarIdioma();
});

aplicarIdioma();
cargarViolentometro().catch(() => {
    avisoClave = 'errorCarga';
    aplicarIdioma();
});
