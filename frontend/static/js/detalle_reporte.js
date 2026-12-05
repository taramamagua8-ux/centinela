const aviso = document.getElementById('aviso-seguimiento');
const resumen = document.getElementById('detalle-seguimiento');
const respuestaInstitucion = document.getElementById('respuesta-institucion');
const folio = location.hash.slice(1) || new URLSearchParams(location.search).get('folio');
let ultimaConsulta;
let consultando = false;

function mostrarDato(etiqueta, valor, anchoCompleto = false, lista = resumen) {
    if (!valor) return;
    const fila = document.createElement('div');
    fila.classList.toggle('dato-reporte-ancho', anchoCompleto);
    const termino = document.createElement('dt');
    termino.textContent = etiqueta;
    const dato = document.createElement('dd');
    dato.textContent = valor;
    fila.append(termino, dato);
    lista.append(fila);
}

function parrafo(texto, clase) {
    const elemento = document.createElement('p');
    elemento.textContent = texto;
    if (clase) elemento.className = clase;
    return elemento;
}

function mostrarOrientacion(reporte) {
    const evaluacion = reporte.orientacion_institucional;
    if (evaluacion) {
        const lista = document.createElement('dl');
        lista.className = 'datos-detalle-reporte';
        const campos = [
            ['Valoración del caso', evaluacion.valoracion, true],
            ['Propuesta de atención', evaluacion.propuesta, true],
            ['Nivel de riesgo', evaluacion.nivel_riesgo],
            ['Prioridad', evaluacion.prioridad],
            ['Nivel de atención', evaluacion.nivel_atencion],
            ['Vencimiento', evaluacion.vence?.split('-').reverse().join('/')],
            ['Riesgo inmediato', evaluacion.riesgo_inmediato == null ? null : evaluacion.riesgo_inmediato ? 'Sí' : 'No'],
            ['Factores de riesgo', evaluacion.factores, true],
            ['Observaciones de la evaluación', evaluacion.observaciones_evaluacion, true],
        ];
        for (const [etiqueta, valor, anchoCompleto] of campos) {
            mostrarDato(etiqueta, valor, anchoCompleto, lista);
        }
        respuestaInstitucion.append(lista);
    }
    if (reporte.respuesta_institucion) {
        respuestaInstitucion.append(parrafo(reporte.respuesta_institucion, 'respuesta-publicada-reporte'));
        document.getElementById('directorio-reporte').hidden = true;
        return;
    }

    respuestaInstitucion.append(parrafo('Pendiente de respuesta institucional.', 'espera-institucional-reporte'));
    for (const tipo of reporte.tipos || []) {
        const recurso = document.createElement('article');
        recurso.className = 'recurso-institucional-reporte';
        const titulo = document.createElement('h3');
        titulo.textContent = tipo.nombre;
        recurso.append(titulo);
        if (tipo.orientacion) recurso.append(parrafo(tipo.orientacion));
        const contacto = [tipo.institucion, tipo.telefono].filter(Boolean).join(' · ');
        if (contacto) recurso.append(parrafo(contacto, 'contacto-institucional-reporte'));
        respuestaInstitucion.append(recurso);
    }
}

async function consultar() {
    if (!folio) throw new Error('Ingresa un folio para consultar tu reporte.');
    const token = sessionStorage.getItem('centinela_token');
    const headers = {'Content-Type': 'application/json'};
    if (token) headers.Authorization = 'Bearer ' + token;
    const respuesta = await fetch('/api/reportes/consulta', {
        method: 'POST', headers, body: JSON.stringify({folio: decodeURIComponent(folio)})
    });
    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) throw new Error(datos.error || 'No se pudo consultar el reporte.');
    const nuevaConsulta = JSON.stringify(datos.reporte);
    if (nuevaConsulta === ultimaConsulta) return;
    mostrarReporte(datos.reporte, headers);
    ultimaConsulta = nuevaConsulta;
}

function mostrarReporte(reporte, headers) {
    resumen.replaceChildren();
    respuestaInstitucion.replaceChildren();
    document.getElementById('directorio-reporte').hidden = false;
    document.getElementById('folio-reporte').textContent = reporte.folio;
    const fechaRegistro = document.getElementById('fecha-registro-reporte');
    fechaRegistro.hidden = !reporte.fecha_registro;
    if (reporte.fecha_registro) fechaRegistro.textContent = 'Registrado el ' + reporte.fecha_registro;
    document.getElementById('estatus-reporte').textContent = reporte.estado || 'Recibido';
    const riesgo = document.getElementById('riesgo-reporte');
    riesgo.textContent = reporte.nivel_riesgo || 'Por evaluar';
    riesgo.parentElement.dataset.riesgo = riesgo.textContent.toLowerCase();

    mostrarDato('Tipo de violencia', reporte.tipos?.map(tipo => tipo.nombre).join(', '));
    mostrarDato('Fecha del incidente', reporte.detalle?.fecha);
    mostrarDato('Hora aproximada', reporte.detalle?.hora);
    if (reporte.ocurrio_en_escuela != null) mostrarDato('Ocurrió en una escuela', reporte.ocurrio_en_escuela ? 'Sí' : 'No');
    mostrarDato('Hubo testigos', reporte.detalle?.huboTestigos);
    mostrarDato('Lugar', reporte.detalle?.lugar);
    mostrarDato('Ayuda inmediata', reporte.detalle?.ayudaInmediata);
    mostrarDato('¿Había ocurrido anteriormente?', reporte.detalle?.haOcurrido);
    mostrarDato('Descripción', reporte.detalle?.descripcion, true);
    document.getElementById('panel-detalle-reporte').hidden = !resumen.childElementCount;

    riesgo.parentElement.hidden = Boolean(reporte.requiere_sesion || reporte.seguimiento_interno);
    if (reporte.seguimiento_interno) {
        respuestaInstitucion.append(parrafo('La institución que registró el expediente gestiona los detalles de este seguimiento.'));
    } else if (reporte.requiere_sesion) {
        const link = document.createElement('a');
        link.href = 'cuenta.html';
        link.textContent = 'Inicia sesión con la cuenta que registró el reporte para ver sus detalles.';
        respuestaInstitucion.append(link);
    } else {
        mostrarOrientacion(reporte);
    }
    const destinos = reporte.instituciones_canalizadas || [];
    const lista = document.getElementById('destinos-canalizacion');
    lista.replaceChildren();
    document.getElementById('folio-canalizacion').textContent = '';
    document.getElementById('canalizacion-reporte').hidden = !reporte.canalizacion && !destinos.length;
    if (reporte.canalizacion || destinos.length) {
        document.getElementById('estado-canalizacion').textContent = reporte.estado;
        if (reporte.canalizacion) {
            const {folio, fecha_solicitud} = reporte.canalizacion;
            document.getElementById('folio-canalizacion').textContent = [
                folio && 'Folio de canalización ' + folio, fecha_solicitud && 'Solicitada el ' + new Date(fecha_solicitud).toLocaleString('es-MX')
            ].filter(Boolean).join(' · ');
        }
        for (const item of destinos) {
            const destino = document.createElement('li');
            destino.textContent = [
                item.nombre, item.telefono,
                item.fecha_envio && 'Enviada el ' + new Date(item.fecha_envio).toLocaleString('es-MX')
            ].filter(Boolean).join(' · ');
            lista.append(destino);
        }
    }
    const history = document.getElementById('historial-folio');
    const list = history.querySelector('ol');
    list.replaceChildren();
    history.hidden = !reporte.historial?.length;
    if (reporte.historial?.length) {
        for (const event of reporte.historial) {
            const row = document.createElement('li');
            row.textContent = [event.estado, new Date(event.fecha_actualizacion).toLocaleString('es-MX'), event.observaciones]
                .filter(Boolean).join(' · ');
            list.append(row);
        }
    }
    document.getElementById('cierre-seguimiento').hidden = Boolean(reporte.requiere_sesion || reporte.seguimiento_interno);
    const estadoCierre = document.getElementById('estado-cierre');
    estadoCierre.textContent = reporte.cierre
        ? 'Caso concluido el ' + new Date(reporte.cierre).toLocaleDateString('es-MX') + '.'
        : 'El cierre está pendiente. La encuesta se habilitará cuando concluya la atención.';
    const closure = document.getElementById('comprobante-cierre');
    closure.hidden = !reporte.comprobante;
    closure.onclick = null;
    if (reporte.comprobante) {
        closure.onclick = () => {
            const {folio, estado, fecha, codigo} = reporte.comprobante;
            const verification = new URL('/api/comprobantes/' + codigo, location.origin);
            const doc = 'Centinela Digital\nComprobante de conclusión\n' + folio + '\n' +
                estado + '\n' + new Date(fecha).toLocaleString('es-MX') + '\nCódigo de verificación: ' +
                codigo + '\nVerificar en ' + verification.href + '\n';
            const url = URL.createObjectURL(new Blob([doc], {type: 'text/plain;charset=utf-8'}));
            const link = document.createElement('a');
            link.href = url;
            link.download = folio + '-cierre.txt';
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        };
    }
    const supplemental = document.getElementById('ampliar-reporte');
    supplemental.hidden = !reporte.puede_ampliar;
    supplemental.onsubmit = null;
    if (reporte.puede_ampliar) {
        supplemental.onsubmit = async event => {
            event.preventDefault();
            const status = document.getElementById('aviso-ampliacion');
            try {
                const detail = new FormData(supplemental).get('detalle');
                event.submitter.disabled = true;
                const response = await fetch('/api/reportes/consulta/ampliacion', {
                    method: 'POST', headers, body: JSON.stringify({folio: reporte.folio, detalle: detail})
                });
                if (!response.ok) throw new Error((await response.json()).error);
                supplemental.reset();
                status.textContent = 'Información adicional enviada.';
            } catch (error) {
                status.textContent = error.message || 'No se pudo enviar la información.';
            } finally {
                event.submitter.disabled = false;
            }
        };
    }
    const feedback = document.getElementById('evaluar-servicio');
    const feedbackStatus = document.getElementById('aviso-evaluacion');
    feedback.hidden = !reporte.puede_evaluar;
    feedbackStatus.textContent = reporte.evaluacion_registrada ? 'Gracias. Tu evaluación quedó registrada.' : '';
    feedback.onsubmit = null;
    if (reporte.puede_evaluar) {
        feedback.onsubmit = async event => {
            event.preventDefault();
            const status = feedbackStatus;
            const button = event.submitter;
            button.disabled = true;
            try {
                const fields = Object.fromEntries(new FormData(feedback));
                const response = await fetch('/api/reportes/consulta/evaluacion', {
                    method: 'POST', headers, body: JSON.stringify({...fields, folio: reporte.folio, calificacion: Number(fields.calificacion)})
                });
                if (!response.ok) throw new Error((await response.json()).error);
                status.textContent = 'Gracias. Tu evaluación quedó registrada.';
                feedback.reset();
                feedback.hidden = true;
                await actualizarSeguimiento();
            } catch (error) {
                status.textContent = error.message || 'No se pudo registrar la evaluación.';
            } finally {
                button.disabled = false;
            }
        };
    }
    aviso.hidden = true;
    document.getElementById('contenido-seguimiento').hidden = false;
}

async function actualizarSeguimiento() {
    if (consultando || document.hidden) return;
    consultando = true;
    try {
        await consultar();
    } catch (error) {
        if (!ultimaConsulta) aviso.textContent = error.message || 'No se pudo consultar el reporte.';
    } finally {
        consultando = false;
    }
}

actualizarSeguimiento();
if (folio) {
    window.addEventListener('pageshow', event => {
        if (event.persisted) actualizarSeguimiento();
    });
    document.addEventListener('visibilitychange', actualizarSeguimiento);
    window.setInterval(actualizarSeguimiento, 120_000);
}
