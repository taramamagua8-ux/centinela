if (sessionStorage.getItem(sessionKey)) {
    const filters = byId('filtros-expediente');
    const panel = byId('detalle-expediente');
    const exportButton = byId('exportar-cierres');
    let records;
    let closureStats = [];
    const ratings = {
        buena: {label: 'Buena', icon: '👍\uFE0E'},
        regular: {label: 'Regular', icon: '👍\uFE0E'},
        mala: {label: 'Mala', icon: '👎\uFE0E'},
    };

    function ratingTone(score) {
        return score >= 4 ? 'buena' : score === 3 ? 'regular' : 'mala';
    }

    function ratingBadge(tone) {
        const badge = node('span');
        badge.className = 'respuesta-encuesta';
        if (!tone) {
            badge.textContent = 'Sin evaluación';
            return badge;
        }
        badge.classList.add('pulgar-' + tone);
        const icon = node('span', ratings[tone].icon);
        icon.className = 'icono-respuesta-encuesta';
        icon.setAttribute('aria-hidden', 'true');
        badge.append(icon, node('span', ratings[tone].label));
        return badge;
    }

    function matchesPeriod(value, from, to) {
        if (!from && !to) return true;
        return Boolean(value) && (!from || value >= from) && (!to || value <= to);
    }

    function calendarDate(value) {
        if (!value) return '';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return '';
        const parts = new Intl.DateTimeFormat('es-MX', {
            timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit'
        }).formatToParts(date);
        const {year, month, day} = Object.fromEntries(parts.map(({type, value}) => [type, value]));
        return [year, month, day].join('-');
    }

    function refreshLists() {
        const {folio, estado, tipo, responsable, desde, hasta, periodo} = values(filters);
        const query = folio.trim().toUpperCase();
        const matchingCases = records.casos.filter(item =>
            (!query || [item.folio, item.folio_canalizacion, item.folio_expediente].some(value => value?.includes(query))) &&
            (!estado || item.id_estado === Number(estado)) &&
            (!tipo || item.tipos.includes(Number(tipo))) &&
            (!responsable || item.responsable_id === Number(responsable))
        );
        const selected = matchingCases.filter(item =>
            matchesPeriod(periodo === 'cierre' ? calendarDate(item.cierre) : item.dia_registro, desde, hasta)
        );
        replaceList(byId('registro-expedientes'), selected, item => action(
            [item.folio_expediente, item.folio, item.estado || 'Sin estado', item.responsable].filter(Boolean).join(' · '),
            () => openCase(item.id_reporte)
        ), 'No hay reportes para los filtros elegidos.');

        const selectedFolios = new Set((periodo === 'cierre' ? matchingCases : selected).map(item => item.folio));
        const closures = records.cierres.filter(item =>
            selectedFolios.has(item.folio) && (periodo !== 'cierre' || matchesPeriod(calendarDate(item.fecha), desde, hasta))
        );
        const scores = closures.flatMap(item => item.calificacion == null ? [] : [item.calificacion]);
        const average = scores.length ? (scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1) : '';
        closureStats = [
            ['Cierres registrados', closures.length],
            ['Encuestas recibidas', scores.length],
            ['Satisfacción promedio de 5', average],
            ...Object.entries(ratings).map(([tone, rating]) => [
                rating.label, scores.filter(score => ratingTone(score) === tone).length,
            ]),
        ];
        const indicators = byId('indicadores-cierre');
        const tones = Object.keys(ratings);
        indicators.replaceChildren(...closureStats.map(([label, value], index) => {
            const item = node('div');
            item.className = index < 3 ? 'metrica-cierre' : 'metrica-respuesta pulgar-' + tones[index - 3];
            const term = node('dt');
            if (index < 3) term.textContent = label;
            else term.append(ratingBadge(tones[index - 3]));
            item.append(term, node('dd', value === '' ? 'Sin encuestas' : value));
            return item;
        }));
        exportButton.disabled = !closures.length;
        const evaluations = new Map(records.evaluaciones.map(row => [row.folio, row]));
        replaceList(byId('registro-cierres'), closures, item => {
            const entry = node('details');
            const summary = node('summary');
            summary.className = 'resumen-encuesta-cierre';
            const identification = node('span');
            identification.className = 'identificacion-cierre';
            identification.append(node('strong', item.folio),
                node('small', [calendarDate(item.fecha), item.estado].join(' · ')));
            summary.append(identification, ratingBadge(item.calificacion == null ? null : ratingTone(item.calificacion)));
            entry.append(summary);
            entry.className = 'registro-encuesta-cierre';
            appendField(entry, 'Lecciones aprendidas', item.lecciones || 'Sin registro');
            const survey = item.calificacion == null ? null : evaluations.get(item.folio);
            if (survey) {
                appendField(entry, 'Tema de la evaluación', survey.categoria);
                appendField(entry, 'Comentario', survey.comentario);
                appendField(entry, 'Propuesta de mejora', survey.sugerencia);
            }
            return entry;
        }, 'No hay cierres para los filtros elegidos.');

        const inbox = byId('avisos-global');
        inbox.replaceChildren();
        for (const item of records.avisos) appendField(inbox, item.folio, item.mensaje + ' · ' + item.fecha);
        if (!inbox.childElementCount) inbox.append(node('p', 'No hay avisos de nuevos reportes.'));
    }

    exportButton.addEventListener('click', () => {
        const csv = '\uFEFFIndicador,Valor\r\n' + closureStats.map(row => row.join(',')).join('\r\n');
        const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
        const link = node('a');
        link.href = url;
        link.download = 'estadisticas-de-cierre.csv';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    async function reloadRecords() {
        records = await api('/expedientes');
        refreshLists();
    }

    async function openCase(id) {
        const info = await api('/expedientes/' + id);
        const item = info.caso;
        const summary = records.casos.find(x => x.id_reporte === id);
        const heading = node('h2', item.folio_expediente || item.folio);
        heading.tabIndex = -1;
        panel.replaceChildren(heading);
        appendField(panel, 'Estado', item.estado);
        appendField(panel, 'Tipo de violencia', info.tipos.join(', '));
        appendField(panel, 'Responsable', summary?.responsable);
        appendField(panel, 'Reportante', [item.nombre_reportante, item.correo_reportante].filter(Boolean).join(' · '));
        const incident = {fecha: 'Fecha', hora: 'Hora', lugar: 'Lugar', ayudaInmediata: 'Ayuda inmediata', huboTestigos: 'Testigos', descripcion: 'Narración'};
        Object.entries(incident).forEach(([key, label]) => appendField(panel, label, item.detalle?.[key]));
        if (!item.detalle) appendField(panel, 'Narración', item.descripcion);
        for (const person of info.personas || []) appendField(panel, person.tipo_participacion,
            [person.nombre, person.descripcion].filter(Boolean).join(' · '));
        appendField(panel, 'Resultado del cierre', item.resultado_cierre);
        appendField(panel, 'Motivo del cierre', item.motivo_cierre);
        const evaluation = info.evaluacion;
        if (evaluation) {
            appendField(panel, 'Folio de canalización', evaluation.folio);
            appendField(panel, 'Valoración', evaluation.valoracion);
            appendField(panel, 'Propuesta', evaluation.propuesta);
            appendField(panel, 'Factores de riesgo', evaluation.evaluacion?.factores);
        }
        const history = node('details');
        history.append(node('summary', 'Historial de estados'));
        for (const entry of info.historial) appendField(history, entry.estado,
            [entry.fecha_actualizacion, entry.observaciones].filter(Boolean).join(' · '));
        panel.append(history);
        panel.hidden = false;
        heading.focus();
    }

    handle(filters, 'submit', async () => {
        if (filters.elements.desde.value && filters.elements.hasta.value && filters.elements.desde.value > filters.elements.hasta.value) {
            throw new Error('La fecha inicial debe ser anterior o igual a la final.');
        }
        refreshLists();
    });
    Promise.all([reloadRecords(), api('/estados-reporte')]).then(([, {estados}]) => {
        for (const item of estados) filters.elements.estado.add(new Option(item.nombre, item.id_estado));
        for (const item of records.tipos) {
            filters.elements.tipo.add(new Option(item.nombre, item.id_tipo_violencia));
        }
        for (const item of records.personal) filters.elements.responsable.add(new Option(item.nombre, item.id_autoridad));
    }).catch(error => { notice.textContent = error.message; });
}
