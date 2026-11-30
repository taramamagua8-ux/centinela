// Recuadros con icono SVG centrado
(function () {
    const ICONO = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32" fill="none" stroke="#c56ed3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/></svg>'
    );

    function agregarIconos() {
        document.querySelectorAll(".tarjeta-resultado, .tarjeta-institucion-directorio, .ficha-mapa").forEach(function (tarjeta) {
            if (tarjeta.dataset.icono) return;
            tarjeta.dataset.icono = "1";

            const caja = document.createElement("div");
            caja.className = tarjeta.classList.contains("tarjeta-resultado")
                ? "imagen-resultado" : "imagen-tarjeta";

            const icono = document.createElement("img");
            icono.src = ICONO;
            icono.alt = "";

            caja.appendChild(icono);
            tarjeta.prepend(caja);
        });
    }

    // Página de detalle
    const iconoDetalle = document.getElementById("imagenInstitucion");
    if (iconoDetalle) {
        iconoDetalle.src = ICONO;
        iconoDetalle.alt = "";
    }

    // También agrega el icono a las tarjetas creadas con JavaScript
    new MutationObserver(agregarIconos).observe(document.body, { childList: true, subtree: true });
    agregarIconos();
})();
