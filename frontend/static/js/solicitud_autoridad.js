(() => {
    const tokenKey = 'centinela_solicitud_autoridad';
    const markerKey = 'centinela_consultar_solicitud';
    const endpoint = '/api/auth/autoridades/solicitud';
    const panel = document.getElementById('solicitud-autoridad-cuenta');
    const errorMessage = document.getElementById('error-solicitud-autoridad');
    const enlaces = document.querySelectorAll('.btn-nav-cuenta');
    let consultando = false;

    async function actualizarSolicitud() {
        const token = localStorage.getItem(markerKey) ? null : sessionStorage.getItem(tokenKey);
        if (document.hidden || consultando) return;
        if (!token && !localStorage.getItem(markerKey)) {
            if (panel) panel.hidden = true;
            for (const enlace of enlaces) actualizarAviso(enlace, false);
            return;
        }
        consultando = true;
        try {
            const respuesta = await fetch(endpoint, {
                headers: token ? { Authorization: 'Bearer ' + token } : {}
            });
            if (token !== (localStorage.getItem(markerKey) ? null : sessionStorage.getItem(tokenKey)) ||
                (!token && !localStorage.getItem(markerKey))) return;
            if (respuesta.status === 401) {
                sessionStorage.removeItem(tokenKey);
                localStorage.removeItem(markerKey);
                if (panel) panel.hidden = true;
                for (const enlace of enlaces) actualizarAviso(enlace, false);
                return;
            }
            if (!respuesta.ok) throw new Error('No se pudo consultar la solicitud institucional.');
            const { solicitud } = await respuesta.json();
            if (token !== (localStorage.getItem(markerKey) ? null : sessionStorage.getItem(tokenKey)) ||
                (!token && !localStorage.getItem(markerKey))) return;
            const aprobada = solicitud.estado === 'aprobada';
            const avisoVisto = 'centinela_aprobacion_vista:' + solicitud.correo;
            if (panel) {
                errorMessage.textContent = '';
                panel.hidden = false;
                for (const campo of panel.querySelectorAll('[data-solicitud]')) {
                    campo.textContent = solicitud[campo.dataset.solicitud];
                }
                const mensajes = {
                    pendiente: 'Tu solicitud de autoridad está en proceso de revisión.',
                    aprobada: 'Tu solicitud fue aprobada. Ya puedes ingresar a tu cuenta de autoridad.',
                    rechazada: 'Tu solicitud de autoridad fue rechazada.'
                };
                document.getElementById('estado-solicitud-autoridad').textContent = mensajes[solicitud.estado];
                document.getElementById('ingresar-como-autoridad').hidden = !aprobada;
                if (aprobada) localStorage.setItem(avisoVisto, solicitud.fecha_revision);
            }
            const mostrarAviso = aprobada && localStorage.getItem(avisoVisto) !== solicitud.fecha_revision;
            for (const enlace of enlaces) actualizarAviso(enlace, mostrarAviso);
        } catch (error) {
            if (errorMessage) errorMessage.textContent = error.message;
        } finally {
            consultando = false;
        }
    }

    function actualizarAviso(enlace, mostrar) {
        const etiqueta = mostrar ? 'Mi cuenta, solicitud de autoridad aprobada' : 'Mi cuenta';
        enlace.classList.toggle('aviso-aprobacion-autoridad', mostrar);
        enlace.setAttribute('aria-label', etiqueta);
        enlace.title = etiqueta;
    }

    document.getElementById('cerrar-solicitud-autoridad')?.addEventListener('click', async (event) => {
        const token = localStorage.getItem(markerKey) ? null : sessionStorage.getItem(tokenKey);
        const button = event.currentTarget;
        button.disabled = true;
        try {
            const response = await fetch(endpoint, {
                method: 'DELETE', headers: token ? { Authorization: 'Bearer ' + token } : {}
            });
            if (!response.ok) throw new Error('No se pudo cerrar la sesión institucional.');
            sessionStorage.removeItem(tokenKey);
            localStorage.removeItem(markerKey);
            errorMessage.textContent = '';
            panel.hidden = true;
        } catch (error) {
            errorMessage.textContent = error.message;
        } finally {
            button.disabled = false;
        }
    });

    if (panel || enlaces.length) {
        actualizarSolicitud();
        window.addEventListener('pageshow', event => {
            if (event.persisted) actualizarSolicitud();
        });
        document.addEventListener('visibilitychange', actualizarSolicitud);
        window.addEventListener('storage', event => {
            if (event.key === markerKey) actualizarSolicitud();
        });
        window.setInterval(actualizarSolicitud, 120_000);
    }
})();
