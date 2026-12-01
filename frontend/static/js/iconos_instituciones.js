// Recuadros de imagen para las instituciones.
//
// Cada institución busca su imagen en la carpeta img/instituciones/ usando su nombre
// convertido a nombre de archivo (ver nombreArchivo abajo). Por ejemplo:
//   "Centro de Justicia para las Mujeres de Toluca" -> centro-de-justicia-para-las-mujeres-de-toluca.png
// Se prueban las extensiones de EXTENSIONES_IMAGEN en orden. Si ninguna existe
// o no carga, se muestra el icono morado.

const CARPETA_IMAGENES_INSTITUCIONES = "../img/instituciones/";
const EXTENSIONES_IMAGEN = ["png", "jpg", "jpeg", "webp"];
const NOMBRE_PLACEHOLDER_DETALLE = "Nombre de la institución";

// Imágenes con nombre de archivo propio (no siguen el patrón automático).
const IMAGENES_ESPECIFICAS = {
    "Hospital General de Chimalhuacán (90 Camas)": "90-camas.png",
    "UNEME CISAME Chimalhuacán (Centro Integral de Salud Mental)": "cisame.jpg",
    "Dirección General de Seguridad Ciudadana y Tránsito Municipal de Chimalhuacán": "direccion-general-de-seguridad-ciudadana-y-transito-municipal-de-chimalhuacan.jpg",
    "Centro Comunitario de Salud Mental y Adicciones (UNEME-CECOSAMA) Chimalhuacán": "cecosama-chimalhuacan.jpg"
};

(function () {
    const ICONO = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32" fill="none" stroke="#c56ed3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/></svg>'
    );

    // "Centro de Justicia para las Mujeres de Toluca" -> "centro-de-justicia-para-las-mujeres-de-toluca"
    function nombreArchivo(nombre) {
        return String(nombre)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    function rutaImagen(nombre, indice) {
        return CARPETA_IMAGENES_INSTITUCIONES + nombreArchivo(nombre) + "." + EXTENSIONES_IMAGEN[indice];
    }

    function crearIcono() {
        const icono = document.createElement("img");
        icono.src = ICONO;
        icono.alt = "";
        return icono;
    }

    // Prueba cada extensión; si ninguna carga, llama a alFallar.
    function cargarImagen(imagen, nombre, alFallar) {
        const archivoEspecifico = IMAGENES_ESPECIFICAS[nombre];
        if (archivoEspecifico) {
            imagen.onerror = () => { imagen.onerror = null; alFallar(); };
            imagen.src = CARPETA_IMAGENES_INSTITUCIONES + archivoEspecifico;
            return;
        }
        let intento = 0;
        imagen.onerror = () => {
            intento += 1;
            if (intento < EXTENSIONES_IMAGEN.length) {
                imagen.src = rutaImagen(nombre, intento);
            } else {
                imagen.onerror = null;
                alFallar();
            }
        };
        imagen.src = rutaImagen(nombre, 0);
    }

    function nombreDeTarjeta(tarjeta) {
        const titulo = tarjeta.querySelector("h2, h3");
        return titulo ? titulo.textContent.trim() : "";
    }

    function contenidoDeTarjeta(tarjeta) {
        const nombre = nombreDeTarjeta(tarjeta);
        if (!nombreArchivo(nombre)) return crearIcono();

        const imagen = document.createElement("img");
        imagen.alt = "";
        cargarImagen(imagen, nombre, () => imagen.replaceWith(crearIcono()));
        return imagen;
    }

    function agregarIconos() {
        document.querySelectorAll(".tarjeta-resultado, .tarjeta-institucion-directorio, .ficha-mapa").forEach(function (tarjeta) {
            if (tarjeta.dataset.icono) return;
            tarjeta.dataset.icono = "1";

            const caja = document.createElement("div");
            caja.className = tarjeta.classList.contains("tarjeta-resultado")
                ? "imagen-resultado" : "imagen-tarjeta";
            caja.appendChild(contenidoDeTarjeta(tarjeta));
            tarjeta.prepend(caja);
        });
        actualizarDetalle();
    }

    // Página de detalle: el nombre se llena después con detalle_institucion.js,
    // así que la imagen se actualiza cuando cambia el nombre.
    function actualizarDetalle() {
        const imagen = document.getElementById("imagenInstitucion");
        if (!imagen) return;
        const nombre = (document.getElementById("nombreInstitucion")?.textContent || "").trim();
        if (imagen.dataset.origen === nombre) return;
        imagen.dataset.origen = nombre;
        imagen.alt = "";

        if (!nombreArchivo(nombre) || nombre === NOMBRE_PLACEHOLDER_DETALLE) {
            imagen.onerror = null;
            imagen.src = ICONO;
            return;
        }
        cargarImagen(imagen, nombre, () => { imagen.src = ICONO; });
    }

    new MutationObserver(agregarIconos).observe(document.body, { childList: true, subtree: true });
    agregarIconos();
})();
