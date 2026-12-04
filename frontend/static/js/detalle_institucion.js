const INFO_UNEME = {
    institucion: "Instituto de Salud del Estado de México (ISEM) / Servicios de Salud IMSS-Bienestar",
    jurisdiccion: "Jurisdicción Sanitaria Texcoco",
    poblacion: "Población abierta sin seguridad social",
    referencia: {
        texto: "Consulta la red de unidades en el portal de Unidades Médicas del ISEM",
        url: "https://salud.edomex.gob.mx/isem/at_unidades_medicas?cveunidad=MCSSA018856"
    },
    descripcionExtensa: "Las Unidades de Especialidades Médicas (UNEME) son un modelo público de atención ambulatoria que acerca servicios especializados sin internamiento hospitalario. En Chimalhuacán funcionan a través del ISEM, en transición al esquema IMSS-Bienestar, y atienden a habitantes sin seguridad social con equipos multidisciplinarios de médicos, psicólogos, trabajo social y otras especialidades."
};

const instituciones = {

    "linea-sin-violencia": {
        nombre: "Línea Sin Violencia - Estado de México",
        resumen: "Línea telefónica gratuita 24/7 de atención a violencia familiar y género.",
        ubicacion: "Estado de México",
        descripcion: "Es un servicio público de atención telefónica gratuita, confidencial y permanente operado por la Secretaría de las Mujeres del Estado de México (SeMujeres). Brinda intervención en crisis, contención emocional, asesoría jurídica inicial y canalización inmediata hacia unidades territoriales UNIDAS, refugios confidenciales o servicios de emergencia. No realiza despacho directo de patrullas ni ambulancias (para riesgo inminente debe contactarse a los servicios de emergencia) ni inicia carpetas de investigación penales. Atiende las 24 horas a mujeres, niñas, niños, adolescentes y cualquier persona afectada por violencia familiar o de género en los 125 municipios de la entidad.",
        servicios: ["Intervención psicológica en crisis y contención emocional vía telefónica","Orientación y asesoría jurídica gratuita en materia familiar y penal","Valoración de riesgo y elaboración de planes de seguridad personal","Canalización e ingreso a refugios confidenciales y Casas de Transición","Vinculación directa con unidades territoriales UNIDAS y Centros de Justicia","Coordinación con servicios de emergencia policial y médica en casos urgentes"],
        telefono: "800 108 4053 · 722 934 2700",
        correo: "semujeres.contacto@edomex.gob.mx",
        horario: "Abierto las 24 horas, todos los días.",
        sitio: "semujeres.edomex.gob.mx"
    },

    "unidas": {
        nombre: "Unidad Especializada de la Policía para la Atención a Víctimas de Violencia Intrafamiliar y de Género (UEPAVIG / UNIDAS Chimalhuacán)",
        resumen: "Unidad policial y multidisciplinaria de atención inmediata ante violencia familiar y género.",
        ubicacion: "Calle Gregorio Melero s/n, Barrio Saraperos, C.P. 56353, Chimalhuacán, Estado de México",
        descripcion: "Es una unidad operativa de la Dirección General de Seguridad Ciudadana y Tránsito Municipal de Chimalhuacán que trabaja en coordinación con la Secretaría de las Mujeres (SeMujeres) mediante el modelo UNIDAS. Brinda auxilio policial inmediato en emergencias, traslado seguro, asesoría jurídica inicial, contención psicológica y trabajo social. No inicia carpetas de investigación penales (competencia de la Fiscalía y el Ministerio Público) ni opera como refugio residencial permanente. Atiende de manera gratuita a mujeres, niñas, niños, adolescentes y familias en situación de violencia en el municipio de Chimalhuacán.",
        servicios: ["Intervención policial de emergencia y auxilio inmediato ante violencia familiar o de género","Acompañamiento y traslado seguro al Ministerio Público, hospitales o refugios","Orientación y asesoría jurídica inicial con perspectiva de género","Contención emocional y atención psicológica de primer contacto","Valoración de riesgo, trabajo social y seguimiento de medidas de protección","Búsqueda y localización inmediata de personas reportadas como extraviadas en el municipio"],
        telefono: "55 2634 3384 · 56 3623 9257 · 55 9315 2454 · emergency services",
        horario: "Atención policial y emergencias las 24 horas, todos los días (servicios multidisciplinarios UNIDAS de lunes a viernes, de 9:00 a 18:00 h.).",
        sitio: "https://edomex.gob.mx"
    },

    "direccion-mujeres": {
        nombre: "Dirección de las Mujeres de Chimalhuacán",
        resumen: "Dependencia municipal que previene violencia de género y promueve derechos femeninos.",
        ubicacion: "Calle 16 de Septiembre No. 31, Cabecera Municipal, C.P. 56330, Chimalhuacán, Estado de México",
        descripcion: "Es una dependencia administrativa del H. Ayuntamiento de Chimalhuacán encargada de impulsar la igualdad sustantiva y prevenir, atender y erradicar la violencia contra las mujeres. Brinda orientación jurídica inicial, acompañamiento psicológico, talleres de empoderamiento económico, prevención comunitaria y vinculación con redes municipales de protección como los Puntos Violeta. No inicia carpetas de investigación penales (competencia del Ministerio Público y Fiscalía), no realiza operativos policiales de emergencia (a cargo de la UEPAVIG y Policía de Género) ni opera como albergue permanente. Atiende de manera gratuita a mujeres, niñas y adolescentes residentes en el municipio de Chimalhuacán.",
        servicios: ["Orientación y asesoría jurídica gratuita con perspectiva de género","Atención y contención psicológica individual","Talleres de capacitación para el empleo y empoderamiento económico","Pláticas y jornadas comunitarias de prevención de la violencia de género","Vinculación y canalización con Puntos Violeta, Centro Naranja y UEPAVIG"],
        telefono: "55 9208 6308 · 55 9208 6302 · 55 5852 5773",
        correo: "mujer@chimalhuacan.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 16:00 h. (Sábados de 9:00 a 14:00 h.).",
        sitio: "chimalhuacan.gob.mx/direccion-general-de-la-mujer"
    },

    "ceavem": {
        nombre: "Comisión Ejecutiva de Atención a Víctimas",
        resumen: "Institución estatal de atención a víctimas.",
        ubicacion: "Paseo de los Cisnes núm. 49, col. La Asunción, C.P. 52172, Metepec, Estado de México",
        descripcion: "Organismo estatal encargado de brindar atención a víctimas de delitos y de violaciones a derechos humanos, conforme a sus atribuciones.",
        servicios: ["Atención a víctimas","Orientación jurídica","Atención psicológica","Canalización"],
        telefono: "722 275 8664",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "ceavem.edomex.gob.mx"
    },

    "ceavem-oriente": {
        nombre: "CEAVEM - Subdirección Regional Oriente y Coordinación Regional Oriente I - CROSA",
        resumen: "Unidad regional de atención a víctimas.",
        ubicacion: "CROSA \"Josefa Ortiz de Domínguez\", planta baja, interior I, Av. Sor Juana Inés de la Cruz núm. 100, esq. Indio Triste, col. Metropolitana, C.P. 57740, Nezahualcóyotl, Estado de México",
        descripcion: "Unidad regional de la Comisión Ejecutiva de Atención a Víctimas del Estado de México. Se recomienda confirmar su dirección y disponibilidad antes de acudir.",
        servicios: ["Orientación jurídica","Atención psicológica","Atención a víctimas","Canalización"],
        telefono: "722 167 0203",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "Comisión Ejecutiva de Atención a Víctimas del Estado de México."
    },

    "cjm-ecatepec": {
        nombre: "Centro de Justicia para las Mujeres de Ecatepec",
        resumen: "Centro especializado en atención para mujeres.",
        ubicacion: "Calle Noche Buena, col. Chula Vista, C.P. 55030, Ecatepec, Estado de México",
        descripcion: "Centro relacionado con la atención y orientación especializada para mujeres. Consulta sus canales oficiales para conocer los servicios disponibles.",
        servicios: ["Orientación jurídica","Atención psicológica","Orientación institucional"],
        telefono: "722 955 6370, ext. 77206 y 77204",
        horario: "Lunes a viernes, de 9:00 a 18:00 h, con guardia de 24 horas para recepción.",
        sitio: "Fiscalía General de Justicia del Estado de México."
    },

    "cjm-toluca": {
        nombre: "Centro de Justicia para las Mujeres de Toluca",
        resumen: "Centro integral gratuito para mujeres víctimas de violencia de género en Toluca.",
        ubicacion: "Paseo Matlatzincas No. 1100, Col. La Teresona, C.P. 50040, Toluca de Lerdo, Estado de México",
        descripcion: "Es una instancia especializada dependiente de la Fiscalía General de Justicia del Estado de México (FGJEM) que concentra servicios multidisciplinarios bajo un mismo techo para garantizar el acceso a la justicia. Brinda atención médica, psicológica, jurídica, trabajo social, área lúdica y recepción de denuncias con perspectiva de género. No atiende delitos patrimoniales o civiles ajenos a la violencia de género ni funge como refugio permanente de larga estancia. Atiende de manera gratuita a mujeres, niñas y adolescentes en situación de violencia, así como a sus hijas e hijos.",
        servicios: ["Inicio de carpetas de investigación y Ministerio Público especializado","Asesoría y orientación jurídica en materia penal y familiar","Solicitud y trámite de medidas de protección","Intervención en crisis y atención psicológica","Valoración médica de primer nivel y anticoncepción de emergencia","Gestión de albergue temporal y atención de trabajo social","Área lúdica infantil durante la atención de la madre","Talleres de empoderamiento económico y capacitación para el trabajo"],
        telefono: "722 955 7681 · 800 108 4053 (Línea Sin Violencia Edoméx)",
        horario: "Lunes a viernes, de 9:00 a 18:00 h (atención de urgencias y Ministerio Público disponible las 24 horas; se recomienda confirmar disponibilidad previa por vía telefónica).",
        sitio: "https://www.fiscaliaedomex.gob.mx/difusion_dir_ce_jus/centro-de-justicia-para-las-mujeres-de-toluca/"
    },

    "cjm-cuautitlan": {
        nombre: "Centro de Justicia para las Mujeres de Cuautitlán Izcalli",
        resumen: "Centro de atención y orientación para mujeres.",
        ubicacion: "Andador Rotterdam núm. 9, col. Centro Urbano, C.P. 54700, Cuautitlán Izcalli, Estado de México",
        descripcion: "Centro relacionado con la atención especializada para mujeres. Los datos de atención deben confirmarse mediante sus canales oficiales.",
        servicios: ["Orientación jurídica","Atención psicológica","Orientación institucional"],
        telefono: "722 955 6370, ext. 71008 y 77370",
        horario: "Lunes a viernes, de 9:00 a 18:00 h, con guardia de 24 horas para recepción.",
        sitio: "Fiscalía General de Justicia del Estado de México."
    },

    "cjm-amecameca": {
        nombre: "Centro de Justicia para las Mujeres de Amecameca",
        resumen: "Centro de atención especializada para mujeres.",
        ubicacion: "Carretera federal México–Cuautla, km 58.5, San Miguel Panoaya, C.P. 56000, Amecameca, Estado de México",
        descripcion: "Referencia de un centro de atención para mujeres. Se recomienda verificar su ubicación y disponibilidad actual.",
        servicios: ["Orientación jurídica","Atención psicológica","Orientación institucional"],
        telefono: "722 955 6370, ext. 74008 · 597 978 4985",
        horario: "Lunes a viernes, de 9:00 a 18:00 h, con guardia de 24 horas para recepción.",
        sitio: "Fiscalía General de Justicia del Estado de México."
    },

    "linea-vida": {
        nombre: "Línea de la Vida",
        resumen: "Servicio de orientación en salud mental y bienestar emocional.",
        ubicacion: "Servicio nacional",
        descripcion: "Servicio de orientación relacionado con la salud mental y el bienestar emocional. No sustituye la atención especializada de las instituciones de justicia o atención a víctimas.",
        servicios: ["Orientación emocional","Salud mental","Información y apoyo"],
        telefono: "800 911 2000",
        horario: "24 horas, los 365 días del año.",
        sitio: "Gobierno de México."
    },

    "procuraduria-nna": {
        nombre: "Procuraduría Municipal de Protección de Niñas, Niños y Adolescentes (Nezahualcóyotl)",
        resumen: "Protección de los derechos de niñas, niños y adolescentes.",
        ubicacion: "Calle Aviación Civil s/n, col. Vicente Villada, C.P. 57710, Nezahualcóyotl, Estado de México",
        descripcion: "Instancia municipal relacionada con la protección de los derechos de niñas, niños y adolescentes.",
        servicios: ["Protección de derechos","Orientación","Atención a menores"],
        telefono: "55 9338 6161",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "dif.neza.gob.mx"
    },

    "dif-edomex": {
        nombre: "Sistema Municipal para el Desarrollo Integral de la Familia (SMDIF) Chimalhuacán",
        resumen: "Organismo municipal de asistencia social, salud y protección familiar en Chimalhuacán.",
        ubicacion: "Av. Morelos No. 15, Barrio San Pedro, C.P. 56335, Chimalhuacán, Estado de México",
        descripcion: "Es un organismo público descentralizado de asistencia social del municipio de Chimalhuacán encargado de promover el bienestar integral y la protección de los derechos de las familias. Brinda atención médica de primer nivel, psicología, nutrición, odontología, rehabilitación física (CRIS), asesoría jurídica familiar mediante su Procuraduría de Protección y talleres en Centros de Desarrollo Comunitario. No ofrece atención médica hospitalaria de urgencias, investigaciones penales (competencia de la Fiscalía) ni otorga pensiones federales del Bienestar. Atiende de manera gratuita o con cuotas de recuperación mínimas a niñas, niños, adolescentes, personas adultas mayores, personas con discapacidad y familias de Chimalhuacán.",
        servicios: ["Asesoría y representación jurídica familiar (pensión alimenticia, guarda y custodia, divorcio)","Atención a reportes de vulneración de derechos de niñas, niños y adolescentes","Consulta médica general, odontología y orientación nutricional","Atención psicológica individual y terapia familiar","Rehabilitación física e integración social (CRIS) y gestión de ayudas funcionales","Estancias infantiles, Casas de Día para adultos mayores y talleres comunitarios"],
        telefono: "55 9207 7457 · 55 7264 9387 · 55 5853 7474",
        correo: "areamedica.dif.chimalhuacan@gmail.com",
        horario: "Lunes a viernes, de 9:00 a 16:00 h. (Sábados de 9:00 a 14:00 h.).",
        sitio: "chimalhuacan.gob.mx/dif"
    },

    "secretaria-mujeres": {
        nombre: "Secretaría de las Mujeres del Estado de México",
        resumen: "Dependencia estatal que promueve igualdad sustantiva y previene violencia de género.",
        ubicacion: "Av. Miguel Hidalgo Poniente No. 1031, Barrio San Bernardino, C.P. 50080, Toluca de Lerdo, Estado de México",
        descripcion: "Es una dependencia centralizada del Poder Ejecutivo del Estado de México creada en 2020 para diseñar y ejecutar políticas públicas de igualdad sustantiva, empoderamiento y erradicación de la violencia contra las mujeres. Opera la Línea Sin Violencia 24/7, unidades territoriales de atención (UNIDAS y Centros LIBRE), refugios confidenciales, casas de transición, programas de apoyo económico y asesoría jurídica y psicológica. No sustituye al Ministerio Público en la investigación de delitos (competencia de la Fiscalía) ni otorga directamente pensiones federales del Bienestar. Atiende de manera gratuita a mujeres, niñas y adolescentes residentes o en tránsito por los 125 municipios de la entidad.",
        servicios: ["Atención telefónica gratuita de emergencia y contención emocional (Línea Sin Violencia 24/7)","Asesoría jurídica gratuita con perspectiva de género en unidades UNIDAS","Terapia y atención psicológica individual para mujeres en situación de violencia","Canalización e ingreso a refugios confidenciales y Casas de Transición","Gestión de trabajo social y apoyos económicos para mujeres en proceso terapéutico","Talleres de empoderamiento, autonomía económica y prevención comunitaria"],
        telefono: "722 934 2700 · 800 108 4053",
        correo: "semujeres.contacto@edomex.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Línea Sin Violencia abierta las 24 horas, todos los días).",
        sitio: "semujeres.edomex.gob.mx"
    },

    "codhem": {
        nombre: "Comisión de Derechos Humanos del Estado de México",
        resumen: "Organismo autónomo que protege y promueve los derechos humanos en Edomex.",
        ubicacion: "Av. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es un organismo público autónomo encargado de proteger, promover y difundir la cultura de los derechos humanos en la entidad. Recibe e investiga quejas por presuntas violaciones cometidas por autoridades o personas servidoras públicas estatales y municipales, además de emitir recomendaciones y medidas precautorias. No resuelve conflictos entre particulares, asuntos jurisdiccionales de fondo ni actúa como abogado defensor en juicios penales o civiles. Atiende de manera gratuita a todas las personas que se encuentren en el territorio del Estado de México.",
        servicios: ["Recepción y trámite de quejas por violaciones a derechos humanos","Orientación y asesoría jurídica gratuita","Solicitud y seguimiento de medidas precautorias","Atención especializada a grupos en situación de vulnerabilidad","Canalización y acompañamiento ante instituciones competentes","Capacitación y formación académica en derechos humanos"],
        telefono: "722 236 0560 · 800 999 4000 · 800 999 4002",
        correo: "quejas@codhem.org.mx",
        horario: "Asesoría y orientación jurídica las 24 horas, los 365 días del año.",
        sitio: "codhem.org.mx"
    },

    "fgjem": {
        nombre: "Fiscalía General de Justicia",
        resumen: "Institución encargada de la procuración de justicia.",
        ubicacion: "Estado de México",
        descripcion: "Institución encargada de investigar y perseguir delitos dentro de sus atribuciones legales.",
        servicios: ["Orientación sobre denuncias","Procuración de justicia","Atención institucional"],
        telefono: "Consultar medios oficiales.",
        horario: "Consultar disponibilidad.",
        sitio: "Fiscalía General de Justicia del Estado de México."
    },

    "dif-nacional": {
        nombre: "Sistema Nacional para el Desarrollo Integral de la Familia",
        resumen: "Organismo federal rector de la asistencia social y protección familiar en México.",
        ubicacion: "Av. Emiliano Zapata No. 340, Col. Santa Cruz Atoyac, Alcaldía Benito Juárez, C.P. 03310, Ciudad de México",
        descripcion: "Es un organismo público descentralizado sectorizado a la Secretaría de Salud encargado de conducir las políticas públicas de asistencia social y coordinar a los sistemas DIF estatales y municipales en todo el país. Opera programas nacionales de atención a población vulnerable, rehabilitación, alimentación, casas hogar, adopciones federales y la Procuraduría Federal de Protección de Niñas, Niños y Adolescentes. No sustituye a los sistemas DIF locales en trámites cotidianos municipales (como despensas locales o juicios familiares estatales) ni opera hospitales de urgencias médico-quirúrgicas. Atiende a niñas, niños, adolescentes, personas adultas mayores, personas con discapacidad y familias en situación de vulnerabilidad a nivel nacional.",
        servicios: ["Protección integral y restitución de derechos de niñas, niños y adolescentes a nivel federal","Trámite de adopciones nacionales e internacionales y centros asistenciales","Expedición de la Credencial Nacional para Personas con Discapacidad y rehabilitación","Atención, rehabilitación y casas hogar para personas adultas mayores","Orientación ciudadana y canalización a los 32 sistemas DIF estatales y municipales","Capacitación y profesionalización en materia de asistencia social pública y privada"],
        telefono: "55 3003 2200 ext. 1210, 3701 y 7220 · 55 9315 3003",
        correo: "atencion_ciudadana@dif.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 16:00 h. (Oficinas administrativas de 9:00 a 18:00 h.).",
        sitio: "https://www.gob.mx/difnacional"
    },

    "red-refugios": {
        nombre: "Red Nacional de Refugios, A.C.",
        resumen: "Organización civil que opera refugios confidenciales y atención contra violencia machista.",
        ubicacion: "Ubicación confidencial por protocolo de seguridad (Cobertura nacional desde Ciudad de México)",
        descripcion: "Es una organización de la sociedad civil feminista sin fines de lucro que articula más de 75 espacios de prevención, atención y protección en todo México. Brinda orientación telefónica y digital las 24 horas, intervención en crisis, asesoría jurídica, atención psicológica y canalización a refugios confidenciales de estancia temporal con alimentación y cuidados. No es una dependencia gubernamental, no inicia carpetas de investigación penales (competencia de la Fiscalía) ni otorga vivienda permanente o créditos hipotecarios. Atiende de manera gratuita y confidencial a mujeres, niñas y niños en situación de violencia extrema y riesgo feminicida.",
        servicios: ["Línea nacional telefónica y atención digital gratuita las 24 horas en crisis","Canalización e ingreso a refugios confidenciales con hospedaje y alimentación","Orientación y acompañamiento jurídico especializado con perspectiva de género","Atención psicológica y contención emocional para mujeres, niñas y niños","Atención de primer contacto en Centros de Atención Externa (CAE) y Casas de Transición","Talleres de empoderamiento, autonomía económica y reconstrucción del proyecto de vida"],
        telefono: "55 5674 9695 · 55 5243 6432 · 800 822 4460",
        correo: "renarac@rednacionalderefugios.org.mx",
        horario: "Líneas de emergencia y atención digital abiertas las 24 horas, todos los días.",
        sitio: "rednacionalderefugios.org.mx"
    },

    "cacem": {
        nombre: "Consejo Escolar para el Bienestar (CONEBI, antes CONVIVE)",
        resumen: "Órgano educativo que previene la violencia escolar y promueve bienestar estudiantil.",
        ubicacion: "Pedro Ascencio No. 207, Col. La Merced, C.P. 50080, Toluca de Lerdo, Estado de México",
        descripcion: "Es un órgano desconcentrado de la Secretaría de Educación, Ciencia, Tecnología e Innovación (SECTI) del Estado de México que sustituyó al Consejo para la Convivencia Escolar (CONVIVE). Se dedica a prevenir y atender reportes de acoso o violencia escolar, promover la cultura de paz, la igualdad de género y la educación integral para el bienestar en las escuelas. No sustituye al Ministerio Público ni realiza investigaciones penales o sanciones laborales directas contra servidores públicos. Atiende a estudiantes, docentes, personal directivo, madres y padres de familia de educación básica, media superior y normal en la entidad.",
        servicios: ["Atención, canalización y seguimiento a reportes de violencia o acoso escolar","Contención emocional y orientación telefónica gratuita (Línea 800 01 64667 / 800 01 NIÑOS)","Mediación escolar y círculos de paz para la resolución pacífica de conflictos","Capacitación docente y talleres sobre convivencia escolar, normatividad y derechos humanos","Programas de bienestar integral, salud mental y prevención de adicciones","Materiales educativos y actividades formativas para familias y comunidad escolar"],
        telefono: "722 226 4360 · 722 167 2202 · 800 016 4667",
        correo: "direcciongeneral.conebi@edugem.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "https://conebi.edomex.gob.mx/"
    },

    "sipinna-edomex": {
        nombre: "Secretaría Ejecutiva del Sistema de Protección Integral de Niñas, Niños y Adolescentes del Estado de México (SE-SIPINNA)",
        resumen: "Órgano que coordina políticas públicas para proteger derechos de infancias mexiquenses.",
        ubicacion: "Av. Miguel Hidalgo Poniente No. 1031, Barrio de San Bernardino, C.P. 50080, Toluca de Lerdo, Estado de México",
        descripcion: "Es el órgano técnico y operativo encargado de coordinar y dar seguimiento a las políticas públicas del Sistema de Protección Integral de Niñas, Niños y Adolescentes en la entidad. Impulsa la articulación entre dependencias estatales, los 125 sistemas municipales y la sociedad civil, además de promover mecanismos de participación infantil y adolescente. No sustituye a las Procuradurías de Protección (DIFEM / DIF municipales) ni brinda representación jurídica directa en juicios familiares o recepción de denuncias penales. Su labor beneficia a niñas, niños y adolescentes del Estado de México mediante el fortalecimiento institucional y la vinculación interinstitucional.",
        servicios: ["Coordinación y seguimiento de políticas públicas de protección integral","Vinculación y asesoría técnica a los Sistemas Municipales de Protección (SMPNNA)","Mecanismos de participación infantil y espacios de opinión para niñas, niños y adolescentes","Difusión de programas sociales e institucionales dirigidos a infancias y adolescencias","Capacitación institucional en derechos de niñas, niños y adolescentes","Canalización interinstitucional ante instancias de atención directa y procuradurías de protección"],
        telefono: "722 934 2700 ext. 82901",
        correo: "sepinna@edomex.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "https://sipinna.edomex.gob.mx/"
    },

    "imedis": {
        nombre: "Instituto Mexiquense para la Discapacidad (IMEDIS)",
        resumen: "Organismo que impulsa la inclusión, certificación y derechos de personas con discapacidad.",
        ubicacion: "Av. General José Vicente Villada No. 423, Col. Francisco Murguía, C.P. 50130, Toluca de Lerdo, Estado de México",
        descripcion: "Es un organismo público descentralizado del Gobierno del Estado de México (sectorizado al sector bienestar y en coordinación permanente con el sector salud) encargado de promover, proteger y asegurar el pleno ejercicio de los derechos de las personas con discapacidad. Coordina la valoración y expedición del Certificado Electrónico de Discapacidad (CEDis), jornadas de asesoría jurídica, vinculación laboral inclusiva y capacitación en accesibilidad. No brinda rehabilitación física permanente, hospitalización ni otorga directamente pensiones económicas federales o municipales. Atiende a personas con discapacidad, sus familias, cuidadores e instituciones públicas o privadas en la entidad.",
        servicios: ["Coordinación para la valoración y expedición del Certificado Electrónico de Discapacidad (CEDis)","Jornadas de asesoría y orientación jurídica gratuita en materia de discapacidad","Vinculación e inclusión laboral con empresas e instituciones públicas","Capacitación y sensibilización sobre accesibilidad e inclusión (plataforma CAPIMEDIS)","Canalización a centros de rehabilitación y servicios especializados de salud"],
        telefono: "722 215 4317",
        correo: "discame@edomex.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "https://imedis.edomex.gob.mx/"
    },

    "difem-adultos-mayores": {
        nombre: "Área de Atención a Adultos Mayores del DIFEM",
        resumen: "Unidad del DIFEM que brinda atención integral, asistencia y recreación a adultos mayores.",
        ubicacion: "Calle Nicolás Bravo Norte No. 404, Col. Santa Bárbara, C.P. 50050, Toluca de Lerdo, Estado de México",
        descripcion: "Es una unidad operativa dependiente del Sistema para el Desarrollo Integral de la Familia del Estado de México (DIFEM) enfocada en promover el envejecimiento saludable, la asistencia social y la integración comunitaria. Brinda orientación médica de primer nivel, atención psicológica, asesoría jurídica, estudios de trabajo social, gestión de ayudas funcionales y actividades recreativas en Casa de Día. No ofrece hospitalización, atención médica de urgencias ni funciona como residencia permanente o asilo de larga estancia. Atiende de manera gratuita a personas adultas mayores de 60 años en adelante residentes en la entidad.",
        servicios: ["Orientación médica general y seguimiento preventivo de primer nivel","Atención y contención psicológica individual","Orientación y asesoría jurídica gratuita","Estudios socioeconómicos y valoraciones de trabajo social","Gestión y entrega de ayudas funcionales y apoyos asistenciales en especie","Actividades recreativas, ocupacionales, deportivas y culturales en Casa de Día"],
        telefono: "722 215 4166 · 722 213 8659 · 800 003 4336 (DIFEM)",
        correo: "caam@edomex.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 17:00 h (actividades de Casa de Día en turno matutino de 8:00 a 15:00 h; confirmar cupo y horarios previamente).",
        sitio: "https://difem.edomex.gob.mx/"
    },

    "cclem": {
        nombre: "Centro de Conciliación Laboral del Estado de México (CCLEM)",
        resumen: "Orientación y conciliación prejudicial en conflictos laborales locales.",
        ubicacion: "Sedes: Toluca (Calle Sor Juana Inés de la Cruz núm. 306, col. Santa Clara, C.P. 50090) · Tlalnepantla (Av. San Ignacio núm. 2, col. Los Reyes Iztacala, C.P. 54090) · Ecatepec (Calle Nicolás Bravo s/n, col. La Mora, C.P. 55030) · Texcoco (Av. Juárez Sur núm. 321, col. El Carmen, C.P. 56100)",
        descripcion: "Organismo público descentralizado estatal. Facilita acuerdos entre personas trabajadoras y empleadoras en conflictos laborales locales antes de ir a juicio. No es fiscalía ni sanciona delitos. Atiende a personas trabajadoras, empleadores y representantes laborales.",
        servicios: ["Orientación","Conciliación prejudicial","Asuntos laborales"],
        telefono: "Toluca: 722 926 8210 · Tlalnepantla: 55 8976 2810 · Ecatepec: 55 8976 2800 · Texcoco: 595 913 2440",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "cclaboral.edomex.gob.mx"
    },

    "profedet-toluca": {
        nombre: "Procuraduría Federal de la Defensa del Trabajo (Sede Toluca)",
        resumen: "Órgano federal que brinda asesoría, conciliación y representación laboral gratuita.",
        ubicacion: "Vía Alfredo del Mazo No. 1028, Col. Santa Cruz Atzcapotzaltongo, C.P. 50030, Toluca de Lerdo, Estado de México",
        descripcion: "Es un órgano desconcentrado de la Secretaría del Trabajo y Previsión Social (STPS) encargado de proteger los derechos laborales y de seguridad social mediante servicios jurídicos gratuitos. Ofrece orientación sobre despidos, prestaciones y pensiones, acompañamiento en conciliación prejudicial y representación legal ante los Tribunales Laborales Federales. No atiende asuntos laborales de competencia local estatal (que corresponden a la Procuraduría estatal) ni conflictos civiles, penales o mercantiles. Atiende a personas trabajadoras del apartado A, sus sindicatos y personas beneficiarias en el Estado de México.",
        servicios: ["Orientación y asesoría jurídica gratuita en materia laboral y de seguridad social","Acompanamiento en audiencias de conciliación prejudicial laboral","Representación legal gratuita en juicios ante Tribunales Laborales Federales","Asesoría sobre despido injustificado, finiquito, liquidación, aguinaldo y utilidades","Orientación para reclamo de pensiones, Afore, Infonavit y designación de beneficiarios"],
        telefono: "722 689 4711 ext. 20185 · 800 717 2942",
        correo: "orientacionprofedet@stps.gob.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "https://www.gob.mx/profedet"
    },

    "profedet-naucalpan": {
        nombre: "Centro Federal de Conciliación y Registro Laboral (CFCRL) - PROFEDET",
        resumen: "Referencia para asuntos laborales de competencia federal.",
        ubicacion: "Dr. José María Vértiz núm. 211, col. Doctores, C.P. 06720, Cuauhtémoc, Ciudad de México",
        descripcion: "Referencia relacionada con la conciliación y la orientación laboral en el ámbito federal. El CFCRL y la PROFEDET tienen funciones distintas: confirma en sus medios oficiales a cuál acudir.",
        servicios: ["Orientación laboral","Conciliación"],
        telefono: "Conmutador PROFEDET: 55 5998 2000 · CFCRL: consultar medios oficiales.",
        horario: "Consultar disponibilidad.",
        sitio: "centrolaboral.gob.mx · gob.mx/profedet"
    },

    "uaemex-igualdad": {
        nombre: "Secretaría de Igualdad Sustantiva y Cuidados de la UAEMéx",
        resumen: "Dependencia universitaria que impulsa igualdad, inclusión, cuidados y cero violencia.",
        ubicacion: "Edificio Ex Planetario, Cerro de Coatepec s/n, Ciudad Universitaria, C.P. 50110, Toluca de Lerdo, Estado de México",
        descripcion: "Es una secretaría integrante del gabinete de la Universidad Autónoma del Estado de México (UAEMéx) encargada de diseñar y evaluar políticas de igualdad sustantiva, inclusión y corresponsabilidad de cuidados. Brinda orientación, contención inicial y acompañamiento preventivo ante violencias de género, además de coordinar espacios de cuidado y capacitación en cultura de paz. No atiende a público externo ajeno a la universidad ni sustituye a las instancias ministeriales o administrativas sancionadoras en la resolución jurídica de denuncias. Atiende exclusivamente a estudiantes, personal académico y trabajadores administrativos de todos los espacios universitarios de la UAEMéx.",
        servicios: ["Orientación, contención inicial y acompañamiento ante casos de violencia de género","Canalización a instancias universitarias especializadas de atención y sanción","Gestión de espacios universitarios de cuidado y salas de lactancia","Capacitación y sensibilización en género, inclusión, diversidad y cultura de paz","Operación de redes comunitarias preventivas (Rizomas para la Igualdad)","Mediación y mesas de diálogo para la resolución pacífica de conflictos universitarios"],
        telefono: "722 462 8260 · 722 462 8260 ext. 18253",
        correo: "sisyc@uaemex.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h.",
        sitio: "sisyc.uaemex.mx"
    },

    "codhem-nna": {
        nombre: "Visitaduría Adjunta de Atención Integral a Niñas, Niños y Adolescentes (CODHEM)",
        resumen: "Área especializada de CODHEM que protege derechos de infancias y adolescencias.",
        ubicacion: "Av. Dr. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es una visitaduría especializada perteneciente a la Comisión de Derechos Humanos del Estado de México (CODHEM) dedicada a garantizar el interés superior de la niñez. Investiga presuntas violaciones a derechos humanos cometidas por autoridades escolares, médicas o administrativas estatales y municipales, como acoso escolar por omisión institucional o negación de servicios. No resuelve juicios familiares de guarda y custodia, pensiones alimenticias ni conflictos entre particulares sin intervención de autoridad. Atiende de manera gratuita a niñas, niños, adolescentes, familiares y tutores en todo el Estado de México.",
        servicios: ["Recepción e investigación de quejas por vulneraciones a derechos de niñas, niños y adolescentes","Orientación y asesoría jurídica especializada con enfoque de interés superior de la niñez","Solicitud y seguimiento de medidas precautorias para proteger a menores en riesgo","Atención de casos de violencia o acoso escolar por omisión de autoridades educativas","Canalización y gestión ante procuradurías de protección (DIF) e instancias de apoyo"],
        telefono: "722 236 0560 ext. 2063 y 2057 · 800 999 4000",
        correo: "atencion.nna@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas de guardia las 24 horas).",
        sitio: "codhem.org.mx"
    },

    "codhem-discapacidad": {
        nombre: "Visitaduría Adjunta de Atención a Personas con Discapacidad, Personas Adultas Mayores y de Atención Empresarial (CODHEM)",
        resumen: "Área especializada de CODHEM que protege derechos de adultos mayores y discapacidad.",
        ubicacion: "Av. Dr. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es una visitaduría especializada de la Comisión de Derechos Humanos del Estado de México (CODHEM) enfocada en proteger la dignidad, accesibilidad e igualdad de grupos en situación de vulnerabilidad. Investiga quejas por discriminación, negación de atención médica o falta de ajustes razonables por parte de autoridades estatales y municipales, además de promover derechos humanos en el sector empresarial. No otorga pensiones económicas, ayudas funcionales ni resuelve demandas laborales o conflictos civiles entre particulares. Atiende de manera gratuita a personas con discapacidad, personas adultas mayores, sus familiares y empresas en todo el Estado de México.",
        servicios: ["Recepción e investigación de quejas por discriminación o falta de accesibilidad institucional","Orientación y asesoría jurídica especializada para personas adultas mayores y con discapacidad","Solicitud de medidas precautorias para garantizar atención médica o servicios urgentes","Gestión y canalización ante instancias de salud, asistencia social y procuradurías","Asesoría y vinculación con empresas en materia de derechos humanos y debida diligencia"],
        telefono: "722 236 0560 ext. 2052 · 800 999 4000",
        correo: "atencion.adultosmayores@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas de guardia las 24 horas).",
        sitio: "codhem.org.mx"
    },

    "codhem-trata": {
        nombre: "Visitaduría Adjunta de Atención a la Trata de Personas y Desaparición Forzada (CODHEM)",
        resumen: "Área especializada de CODHEM que acompaña víctimas de trata y desaparición.",
        ubicacion: "Av. Dr. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es una visitaduría especializada de la Comisión de Derechos Humanos del Estado de México (CODHEM) dedicada a vigilar la debida actuación institucional en casos graves de violaciones a derechos humanos. Investiga omisiones, dilaciones o negligencias de autoridades estatales y municipales en la búsqueda de personas desaparecidas y en la atención a víctimas de trata, además de emitir medidas precautorias urgentes. No sustituye al Ministerio Público ni realiza investigaciones penales, cateos o operativos de búsqueda en campo (que corresponden a la Fiscalía y la Comisión de Búsqueda). Atiende de manera gratuita a víctimas directas, indirectas, familiares y colectivos en todo el Estado de México.",
        servicios: ["Recepción e investigación de quejas por omisión o dilación institucional en búsquedas","Solicitud y seguimiento de medidas precautorias urgentes para protección de víctimas","Orientación y acompañamiento jurídico especializado a familiares y colectivos","Supervisión de la debida diligencia de autoridades ministeriales y administrativas","Canalización ante comisiones de búsqueda, fiscalías especializadas y atención a víctimas"],
        telefono: "722 236 0560 ext. 2066 · 800 999 4000",
        correo: "atencion.trata@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas urgentes las 24 horas).",
        sitio: "codhem.org.mx"
    },

    "codhem-migrantes": {
        nombre: "Visitaduría Adjunta de Atención a Personas Migrantes, Periodistas y Defensores de Derechos Humanos (CODHEM)",
        resumen: "Área especializada de CODHEM que protege a migrantes, periodistas y personas defensoras.",
        ubicacion: "Av. Dr. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es una visitaduría especializada de la Comisión de Derechos Humanos del Estado de México (CODHEM) enfocada en salvaguardar la integridad y libertad de expresión de grupos en situación de riesgo. Investiga quejas por abusos, detenciones arbitrarias, extorsiones o agresiones cometidas por autoridades estatales y municipales contra personas en tránsito, comunicadores y activistas, además de dictar medidas precautorias urgentes. No expide visas o documentos migratorios (competencia del INM) ni sustituye al Mecanismo Nacional de Protección federal o al Ministerio Público en investigaciones penales. Atiende de manera gratuita a personas migrantes, refugiadas, periodistas y defensoras de derechos humanos en el Estado de México (con sede central en Toluca y módulo en Huehuetoca).",
        servicios: ["Recepción e investigación de quejas por abusos de autoridad contra migrantes y periodistas","Solicitud y seguimiento de medidas precautorias urgentes de protección","Orientación y acompañamiento jurídico especializado en movilidad humana y libertad de expresión","Supervisión de albergues, estaciones migratorias y actuación policial en tránsito","Canalización ante mecanismos de protección federal, comisiones de víctimas y consulados"],
        telefono: "722 236 0560 ext. 2058 · 800 999 4000",
        correo: "atencion.migrantes@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas urgentes las 24 horas).",
        sitio: "codhem.org.mx"
    },

    "codhem-indigenas": {
        nombre: "Visitaduría Adjunta de Atención a Pueblos Indígenas y Afrodescendientes (CODHEM)",
        resumen: "Área especializada de CODHEM que defiende derechos de pueblos indígenas y afromexicanos.",
        ubicacion: "Av. Dr. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es una visitaduría especializada de la Comisión de Derechos Humanos del Estado de México (CODHEM) dedicada a garantizar la igualdad, no discriminación y libre determinación de las comunidades originarias. Investiga quejas por actos u omisiones de autoridades estatales y municipales que vulneren derechos individuales o colectivos, como la falta de intérpretes en procesos legales o la negación de servicios públicos con pertinencia cultural. No otorga apoyos económicos productivos (competencia del CEDIPEM) ni interviene como autoridad agraria en conflictos internos de tierras entre particulares. Atiende de manera gratuita a personas y comunidades indígenas y afrodescendientes residentes o en tránsito por el Estado de México.",
        servicios: ["Recepción e investigación de quejas por discriminación o violaciones a derechos colectivos","Orientación y asesoría jurídica con pertinencia cultural y enfoque intercultural","Solicitud y seguimiento de medidas precautorias para proteger comunidades en riesgo","Gestión de intérpretes y traductores en lenguas originarias ante instancias públicas","Canalización y vinculación ante organismos de desarrollo indígena y defensorías públicas"],
        telefono: "722 236 0560 ext. 2064 · 800 999 4000",
        correo: "pueblos.originarios@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas de guardia las 24 horas).",
        sitio: "codhem.org.mx"
    },

    "codhem-igualdad": {
        nombre: "Visitaduría Adjunta de Igualdad de Género y No Discriminación (CODHEM)",
        resumen: "Área especializada de CODHEM contra violencia institucional y discriminación por género.",
        ubicacion: "Av. Dr. Nicolás San Juan No. 113, Col. Ex Rancho Cuauhtémoc, C.P. 50010, Toluca, Estado de México",
        descripcion: "Es una visitaduría especializada de la Comisión de Derechos Humanos del Estado de México (CODHEM) encargada de vigilar la actuación de las autoridades con perspectiva de género y respeto a la diversidad. Investiga quejas por violencia institucional, revictimización, omisión de diligencia en denuncias de género y actos de discriminación cometidos por personas servidoras públicas estatales o municipales. No sustituye al Ministerio Público ni brinda representación legal en juicios familiares o penales contra particulares agresores (competencia de los Centros de Justicia o Fiscalía). Atiende de manera gratuita a mujeres, personas de la diversidad sexual y de género (LGBTTTIQ+) y cualquier persona discriminada por autoridades en la entidad.",
        servicios: ["Recepción e investigación de quejas por violencia institucional y discriminación","Orientación y asesoría jurídica con perspectiva de género y diversidad sexual","Solicitud y seguimiento de medidas precautorias para salvaguardar la integridad","Supervisión de la debida diligencia de autoridades ministeriales y administrativas","Canalización ante Centros de Justicia para las Mujeres, refugios y atención a víctimas"],
        telefono: "722 236 0560 ext. 2062 · 800 999 4000",
        correo: "igualdad.genero@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas de guardia las 24 horas).",
        sitio: "codhem.org.mx"
    },

    "hospital-chimalhuacan": {
        nombre: "Hospital General de Chimalhuacán (90 Camas)",
        resumen: "Hospital público de segundo nivel con urgencias las 24 horas.",
        ubicacion: "Av. del Peñón 400 s/n, esq. Quetzalli, Barrio Canteros, C.P. 56356, Chimalhuacán, Estado de México",
        descripcion: "Hospital público de segundo nivel del ISEM, inaugurado en 1993. Atiende a población sin seguridad social con urgencias, hospitalización, cirugía, laboratorio e imagenología. Cuenta con 90 camas de hospitalización y 22 consultorios de especialidad.",
        servicios: ["Urgencias médico-quirúrgicas","Hospitalización","Cirugía","Laboratorio clínico","Imagenología","Medicina interna","Pediatría","Ginecología y obstetricia"],
        telefono: "55 5111 4549 · 55 5111 4872",
        horario: "Abierto las 24 horas, todos los días.",
        sitio: "salud.edomex.gob.mx"
    },

    "cisame-chimalhuacan": {
        nombre: "UNEME CISAME Chimalhuacán (Centro Integral de Salud Mental)",
        resumen: "Atención ambulatoria en salud mental.",
        ubicacion: "Av. Rivapalacio s/n esq. Av. México, Barrio Transportistas, C.P. 56363, Chimalhuacán, Estado de México",
        descripcion: "Unidad ambulatoria de salud mental. Ofrece valoración, psicoterapia individual, familiar y grupal, control psiquiátrico y rehabilitación psicosocial. Atiende con mayor frecuencia cuadros de ansiedad, depresión y trastornos de conducta y aprendizaje.",
        servicios: ["Psicología","Psiquiatría","Psicoterapia individual, familiar y grupal","Trabajo social","Orientación familiar"],
        telefono: "55 5111 6254 · 55 2228 8742",
        horario: "Lunes a viernes, de 8:00 a 16:00 h. Sin urgencias las 24 horas.",
        sitio: "salud.edomex.gob.mx",
        uneme: true
    },

    "cecosama-chimalhuacan": {
        nombre: "Centro Comunitario de Salud Mental y Adicciones (UNEME-CECOSAMA) Chimalhuacán",
        resumen: "Prevención y tratamiento ambulatorio de adicciones y salud mental.",
        ubicacion: "Av. Rivapalacio s/n esq. Av. México, Barrio Transportistas, C.P. 56363, Chimalhuacán, Estado de México",
        descripcion: "Unidad de primer nivel para la prevención, detección temprana y tratamiento ambulatorio del consumo de sustancias y de problemas de salud mental. La atención es gratuita, confidencial y sin internamiento. Antes operaba como UNEME-CAPA.",
        servicios: ["Psicoterapia individual y grupal","Seguimiento médico","Orientación familiar","Talleres psicoeducativos"],
        telefono: "55 1551 8338",
        horario: "Lunes a viernes, de 8:00 a 16:00 h. Sin urgencias.",
        sitio: "https://www.gob.mx/conasama",
        uneme: true
    },

    "seguridad-chimalhuacan": {
        nombre: "Dirección General de Seguridad Ciudadana y Tránsito Municipal de Chimalhuacán",
        resumen: "Corporación policial encargada de la prevención del delito, vialidad y emergencias.",
        ubicacion: "Av. Circuito Ejido Colectivo No. 3B, esq. Calle Oyamel, Barrio Tlatel Xochitenco, C.P. 56366, Chimalhuacán, Estado de México",
        descripcion: "Es la dependencia municipal encargada de preservar el orden público, prevenir el delito y regular la movilidad vial en Chimalhuacán. Opera el patrullaje preventivo por regiones, el monitoreo de videovigilancia a través del Centro de Control, Comando, Comunicación y Cómputo (C4), la aplicación de auxilio Chimalerta y agrupamientos especializados de tránsito y género. No inicia carpetas de investigación penales (competencia exclusiva de la Fiscalía y el Ministerio Público) ni resuelve conflictos civiles, mercantiles o vecinales de fondo. Atiende de manera gratuita y permanente a toda la población residente o en tránsito por el municipio.",
        servicios: ["Atención inmediata a emergencias y despacho de patrullas mediante el C4 y app Chimalerta","Patrullaje preventivo y vigilancia en barrios, colonias y transporte público","Control de tránsito, vialidad y atención a percances automovilísticos municipales","Atención especializada a víctimas de violencia familiar y de género (UEPAVIG)","Búsqueda y localización inmediata de personas extraviadas en coordinación regional","Prevención del delito, pláticas escolares y conformación de redes vecinales seguras"],
        telefono: "55 9315 2454 · 55 9315 2455 · 55 5852 5773 · emergency services",
        correo: "seguridad@chimalhuacan.com.mx",
        horario: "Atención operativa y emergencias C4 las 24 horas, todos los días (trámites administrativos de lunes a viernes, de 9:00 a 18:00 h.).",
        sitio: "chimalhuacan.gob.mx/seguridad-ciudadana-y-transito-municipal"
    },

    "codhem-migrantes-huehuetoca": {
        nombre: "Visitaduría Adjunta de Atención a Personas Migrantes, Periodistas y Defensores de Derechos Humanos (Sede Huehuetoca)",
        resumen: "Oficina regional de CODHEM en Huehuetoca para migrantes, periodistas y defensores.",
        ubicacion: "Av. Benito Juárez No. 51, Col. Centro, C.P. 54680, Huehuetoca, Estado de México",
        descripcion: "Es la representación territorial en el norte del estado de la Visitaduría Adjunta Especializada de la Comisión de Derechos Humanos del Estado de México (CODHEM). Brinda atención inmediata, recepción de quejas y medidas precautorias ante abusos de autoridad, detenciones arbitrarias o extorsiones cometidas por servidores públicos estatales o municipales en rutas migratorias. No expide permisos ni documentos migratorios (competencia del INM), no administra albergues ni sustituye al Ministerio Público en denuncias penales. Atiende de manera gratuita a personas migrantes en tránsito, refugiadas, periodistas y personas defensoras de derechos humanos.",
        servicios: ["Recepción e investigación de quejas por abusos policiales o administrativos en tránsito","Solicitud y seguimiento de medidas precautorias urgentes de protección","Orientación y asesoría jurídica gratuita en movilidad humana y libertad de expresión","Supervisión de condiciones y trato digno en casas del migrante y paraderos","Canalización ante el INM, fiscalías especializadas, consulados y comisiones de víctimas"],
        telefono: "593 918 0931 · 722 236 0560 ext. 2058 · 800 999 4000",
        correo: "atencion.migrantes@codhem.org.mx",
        horario: "Lunes a viernes, de 9:00 a 18:00 h. (Orientación y quejas urgentes las 24 horas).",
        sitio: "codhem.org.mx"
    }

};

const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

function mostrarInstitucion(institucion) {
    if (institucion) {

        document.getElementById("nombreInstitucion").textContent = institucion.nombre;
        document.getElementById("resumenInstitucion").textContent = institucion.resumen;
        document.getElementById("ubicacionInstitucion").textContent = institucion.ubicacion;
        document.getElementById("descripcionInstitucion").textContent = institucion.descripcion;
        document.getElementById("telefonoInstitucion").textContent = institucion.telefono;
        document.getElementById("horarioInstitucion").textContent = institucion.horario;
        document.getElementById("sitioInstitucion").textContent = institucion.sitio;

        if (institucion.correo) {
            document.getElementById("correoInstitucion").textContent = institucion.correo;
            document.getElementById("filaCorreo").hidden = false;
        }

        const lista = document.getElementById("serviciosInstitucion");

        const seccionServicios = document.getElementById("serviciosInstitucion").closest("section");
        seccionServicios.hidden = !institucion.servicios?.length;

        (institucion.servicios || []).forEach(function(servicio) {

            const elemento = document.createElement("li");
            elemento.textContent = servicio;

            lista.appendChild(elemento);

        });

        mostrarSobreUneme(institucion);

    } else {

        document.getElementById("nombreInstitucion").textContent = "Institución no encontrada";
        document.getElementById("resumenInstitucion").textContent = "No se encontró información para esta institución.";
        document.getElementById("descripcionInstitucion").textContent = "Regresa al directorio e intenta realizar otra búsqueda.";

    }
}
function mostrarSobreUneme(institucion) {
    if (!institucion.uneme) return;
    document.getElementById("seccionUneme").hidden = false;
    document.getElementById("descripcionUneme").textContent = INFO_UNEME.descripcionExtensa;
    document.getElementById("institucionUneme").textContent = INFO_UNEME.institucion;
    document.getElementById("jurisdiccionUneme").textContent = INFO_UNEME.jurisdiccion;
    document.getElementById("poblacionUneme").textContent = INFO_UNEME.poblacion;
    const enlace = document.getElementById("referenciaUneme");
    enlace.href = INFO_UNEME.referencia.url;
    enlace.textContent = INFO_UNEME.referencia.texto;
}

if (catalogoInstituciones.esRegistro(id)) {
    catalogoInstituciones.obtener(id).then(mostrarInstitucion).catch(() => mostrarInstitucion(null));
} else {
    mostrarInstitucion(Object.hasOwn(instituciones, id) ? instituciones[id] : null);
}