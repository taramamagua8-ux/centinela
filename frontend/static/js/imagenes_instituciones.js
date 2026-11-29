
(function () {
    const IMAGENES = {
        "linea-sin-violencia": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJK9xYdhRtCpuNuZ5CRozbfXU87CxVrSUf2OgJzfw0Lw&s",
        "unidas": "https://scontent.fmex1-1.fna.fbcdn.net/v/t1.6435-9/43734260_2042813642449218_112343154618793984_n.jpg?stp=dst-jpg_tt6&cstp=mx369x369&ctp=s369x369&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=olTIN4ovOH4Q7kNvwFCNJjq&_nc_oc=AdozV5IXvBn9nQ0gBUIHFBQgsEnxQv4RM69s-pZ1QVC4rBLGqzasupD4IyoSY1KYqtw&_nc_zt=23&_nc_ht=scontent.fmex1-1.fna&_nc_gid=QzH-aiIadLXXVTljIMnhiA&_nc_ss=7b3a8&oh=00_AQWXraMA3lS7Ch70FrlqTdvcoUlDLJFyYKOvoVIQ73FnAg&oe=6B332A66",
        "direccion-mujeres": "https://www.neza.gob.mx/images/directorio/Direcciones%20Neza%20202223.png",
        "ceavem": "https://ceavem.edomex.gob.mx/sites/ceavem.edomex.gob.mx/files/images/Acerca%20de/Fachada_CEAVEM%202025.jpg",
        "ceavem-oriente": "https://lh3.googleusercontent.com/-Myg1GQymwY0/Vi_Xpjq4L6I/AAAAAAAAABw/2UMKfxDEem4Fwal5KXKOw_Dz19V8mxzEwCJkC/photo.jpg",
        "cjm-ecatepec": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM7fWpxbH6tUxy8-PZ2iVNhZpm-JFzMWQwJZsRfQM1rHyQXLccK-ge4BY&s=10",
        "cjm-toluca": "https://lh3.googleusercontent.com/proxy/s5R3CpSnwv3b_RA01rZnPe06TSyoen6XD5kerDvC6BumO4KSFi76u8tgKN_JHSy1NYe2rDdHoZXolVs4CUnkx_ZsdU8WSHofwls9vMybBj4qd0mtmwwZiFLBFylhVDvJ5SC2Z3r0Qo5ahHhcMpSMbLFo1z9m0FlrFvYUbA=s680-w680-h510-rw",
        "cjm-cuautitlan": "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TDLBV5UdZ_yYn10SIwhEjy75fVMbw4TkIEWgeF7tu9Qebqgf6DX3dppkvSpFxWJlG1Iv_3QNlce329XemyL-cwdjQxf7Qh1XUIbYrPydPKZZr0yCqsXAYaqsRWUZOMCifQ32hg=s680-w680-h510-rw",
        "cjm-amecameca": "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Q34qqVqv80-37KK786KidKvQNcsAVVhtiyg3cezrFte_SaGmusLnRxxjy_sHWnn_MWolJGiaM8n2jgWUmlXhdq38x4ot2ZpC8Htwl6fsODtA3z7iQ1CByqn6TGiG4otsFRTutk2m-0cMKb=s680-w680-h510-rw",
        "linea-vida": "https://www.rtv.org.mx/masnoticias/wp-content/uploads/sites/13/2024/06/Linea-de-la-Vida.jpg",
        "procuraduria-nna": "https://lajornadaestadodemexico.com/resizer/8eb9ofshtXFNwWltEUxVhB0F3IQ=/1200x900/filters:format(webp)/https://wp.lajornada.prod.andes.news/wp-content/uploads/2023/07/procuraduria-de-la-defensa-de-menores.jpg",
        "dif-edomex": "https://difteoloyucan.gob.mx/wp-content/uploads/2020/12/difem2024.png",
        "secretaria-mujeres": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRAywVnohcR57Hy1zg9DJJktzhWjMhBwIcBaYSKMiGlPfp-higvvQV0S8&s=10",
        "codhem": "https://i.scdn.co/image/ab6765630000ba8aa8c68ce549fbaef1ac27aae8",
        "fgjem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk6D3R0SaqKU1LBt4Gb72oZb0QD62QzOGGcNhoaRHMD6bIV05rrlVV230&s=10",
        "dif-nacional": "https://commons.wikimedia.org/wiki/Special:FilePath/SNDIF_Logo_%282018%29.svg",
        "red-refugios": "",
        "cacem": "",
        "sipinna-edomex": "",
        "imedis": "",
        "difem-adultos-mayores": "https://www.difver.gob.mx/wp-content/uploads/2021/05/Programa-adultomayor.png",
        "cclem": "",
        "profedet-toluca": "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_PROFEDET.svg",
        "profedet-naucalpan": "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_PROFEDET.svg",
        "uaemex-igualdad": "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_de_la_UAEMex.svg",
        "codhem-nna": "",
        "codhem-discapacidad": "",
        "codhem-trata": "",
        "codhem-migrantes": "",
        "codhem-indigenas": "",
        "codhem-igualdad": ""
    };

    const ICONO = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32" fill="none" stroke="#c56ed3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/></svg>'
    );

    // Prueba en orden: enlace, archivo local e icono.
    function ponerImagen(img, id) {
        const opciones = [];
        if (id) {
            if (Object.hasOwn(IMAGENES, id) && IMAGENES[id]) opciones.push(IMAGENES[id]);
            opciones.push("../img/" + encodeURIComponent(id) + ".png");
        }
        opciones.push(ICONO);

        let posicion = 0;
        img.onerror = function () {
            posicion++;
            if (posicion < opciones.length) img.src = opciones[posicion];
        };
        img.src = opciones[0];
    }

    // Tarjetas de resultados, directorio y mapa
    const TARJETAS = ".tarjeta-resultado, .tarjeta-institucion-directorio, .ficha-mapa";

    function agregarImagenes() {
        document.querySelectorAll(TARJETAS).forEach(function (tarjeta) {
            if (tarjeta.dataset.imagen) return;

            const enlace = tarjeta.querySelector('a[href*="detalle_institucion.html?id="]');
            if (!enlace) return;
            tarjeta.dataset.imagen = "1";

            const id = new URL(enlace.href).searchParams.get("id");

            // La imagen también es un enlace a los detalles
            const caja = document.createElement("a");
            caja.className = tarjeta.classList.contains("tarjeta-resultado")
                ? "imagen-resultado" : "imagen-tarjeta";
            caja.href = enlace.href;

            const titulo = tarjeta.querySelector("h2, h3");
            caja.setAttribute("aria-label", "Ver detalles de " + (titulo ? titulo.textContent : "la institución"));

            const img = document.createElement("img");
            img.alt = "";
            ponerImagen(img, id);

            caja.appendChild(img);
            tarjeta.prepend(caja);
        });
    }

    // Página de detalle
    const imagenDetalle = document.getElementById("imagenInstitucion");
    if (imagenDetalle) {
        ponerImagen(imagenDetalle, new URLSearchParams(location.search).get("id"));
    }

    // Detecta también las tarjetas que se crean después con JavaScript
    new MutationObserver(agregarImagenes).observe(document.body, { childList: true, subtree: true });
    agregarImagenes();
})();
