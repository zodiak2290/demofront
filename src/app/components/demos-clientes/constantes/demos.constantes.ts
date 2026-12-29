import { DemoLanding } from "../interfaces/demo-landing.interface";

const WHATSAPP_EJEMPLO = "https://wa.me/529510000000";

export const DEMOS: DemoLanding[] = [
  {
    slug: "dentistas",
    profesion: "Clínica dental",
    negocio: "Clínica Dental Sonrisa",
    eslogan: "Tu sonrisa sana, sin dolor y sin esperas",
    descripcion:
      "Odontología moderna en Oaxaca: diagnóstico digital, materiales de primera y planes de pago a meses. Agenda tu valoración hoy mismo.",
    icono: "fas fa-tooth",
    color: "#0e7490",
    colorSuave: "#ecfeff",
    llamadaAccion: "Agendar mi cita",
    servicios: [
      {
        nombre: "Limpieza dental",
        descripcion: "Profilaxis completa con ultrasonido y pulido.",
        precio: "$600 MXN",
      },
      {
        nombre: "Blanqueamiento",
        descripcion: "Hasta 4 tonos más blanco en una sola sesión.",
        precio: "$2,500 MXN",
      },
      {
        nombre: "Ortodoncia",
        descripcion: "Brackets metálicos o estéticos con mensualidades.",
        precio: "desde $900 MXN/mes",
      },
      {
        nombre: "Implantes",
        descripcion: "Reemplaza piezas perdidas con garantía escrita.",
        precio: "desde $12,000 MXN",
      },
    ],
    testimonios: [
      {
        nombre: "Mariana G.",
        detalle: "Paciente de ortodoncia",
        texto:
          "Me explicaron todo con calma y el precio fue el mismo de principio a fin.",
      },
      {
        nombre: "Roberto L.",
        detalle: "Blanqueamiento",
        texto: "Cero dolor y salí con la sonrisa que quería para mi boda.",
      },
    ],
    beneficios: [
      {
        icono: "fas fa-x-ray",
        titulo: "Diagnóstico digital",
        texto:
          "Radiografías de baja radiación y cámara intraoral para que veas lo mismo que tu dentista.",
      },
      {
        icono: "fas fa-credit-card",
        titulo: "Meses sin intereses",
        texto:
          "Planes de pago claros desde la primera cita, sin sorpresas al final del tratamiento.",
      },
      {
        icono: "fas fa-shield-heart",
        titulo: "Sin dolor",
        texto:
          "Anestesia computarizada y protocolos de mínima invasión en cada procedimiento.",
      },
      {
        icono: "fas fa-calendar-check",
        titulo: "Citas puntuales",
        texto:
          "Agenda en línea con recordatorio por WhatsApp. Tu tiempo vale tanto como tu sonrisa.",
      },
    ],
    estadisticas: [
      { valor: "+8,500", etiqueta: "sonrisas atendidas" },
      { valor: "4.9/5", etiqueta: "calificación de pacientes" },
      { valor: "12 años", etiqueta: "de experiencia" },
      { valor: "98%", etiqueta: "tratamientos sin dolor" },
    ],
    galeria: [
      {
        icono: "fas fa-tooth",
        titulo: "Implantología",
        texto: "Implantes de titanio con guía quirúrgica digital.",
      },
      {
        icono: "fas fa-wand-magic-sparkles",
        titulo: "Estética dental",
        texto: "Carillas y blanqueamiento de aspecto natural.",
      },
      {
        icono: "fas fa-teeth",
        titulo: "Ortodoncia invisible",
        texto: "Alineadores transparentes, sin brackets visibles.",
      },
      {
        icono: "fas fa-child-reaching",
        titulo: "Odontopediatría",
        texto: "Primera visita sin miedo para los más pequeños.",
      },
    ],
    proceso: [
      {
        titulo: "Agenda tu valoración",
        texto: "Escríbenos por WhatsApp y elige el horario que te quede.",
      },
      {
        titulo: "Diagnóstico claro",
        texto:
          "Revisión completa con fotos y radiografía, explicado sin tecnicismos.",
      },
      {
        titulo: "Plan a tu medida",
        texto: "Presupuesto cerrado y opciones de pago antes de empezar.",
      },
      {
        titulo: "Sonríe y da seguimiento",
        texto: "Revisiones periódicas incluidas para cuidar tu inversión.",
      },
    ],
    faq: [
      {
        pregunta: "¿La valoración tiene costo?",
        respuesta:
          "La primera valoración es sin costo e incluye revisión general y plan de tratamiento.",
      },
      {
        pregunta: "¿Aceptan tarjetas y meses sin intereses?",
        respuesta:
          "Sí, aceptamos todas las tarjetas y ofrecemos meses sin intereses en tratamientos mayores.",
      },
      {
        pregunta: "¿Atienden urgencias?",
        respuesta:
          "Reservamos espacios diarios para urgencias de dolor; escríbenos por WhatsApp.",
      },
    ],
    horario: "Lun a Sáb · 9:00 a 19:00",
    direccion: "Av. Ejemplo 123, Centro, Oaxaca (dirección ficticia)",
    whatsappEjemplo: WHATSAPP_EJEMPLO,
  },
  {
    slug: "abogados",
    profesion: "Despacho de abogados",
    negocio: "Vargas & Asociados",
    eslogan: "Defendemos tu patrimonio con estrategia y claridad",
    descripcion:
      "Despacho jurídico con 15 años de experiencia en derecho civil, familiar y mercantil. Primera consulta de valoración sin costo.",
    icono: "fas fa-scale-balanced",
    color: "#1e3a5f",
    colorSuave: "#eef2f7",
    llamadaAccion: "Solicitar consulta",
    servicios: [
      {
        nombre: "Derecho familiar",
        descripcion: "Divorcios, guarda y custodia y pensiones alimenticias.",
        precio: "consulta $500 MXN",
      },
      {
        nombre: "Derecho civil",
        descripcion: "Contratos, arrendamientos y recuperación de adeudos.",
        precio: "desde $3,000 MXN",
      },
      {
        nombre: "Derecho mercantil",
        descripcion: "Constitución de empresas y cobro de cartera vencida.",
        precio: "desde $5,000 MXN",
      },
      {
        nombre: "Sucesiones",
        descripcion: "Testamentos y juicios sucesorios intestamentarios.",
        precio: "desde $4,500 MXN",
      },
    ],
    testimonios: [
      {
        nombre: "Familia Hernández",
        detalle: "Juicio sucesorio",
        texto: "Resolvieron en meses un trámite que llevaba años detenido.",
      },
      {
        nombre: "Comercial del Sur",
        detalle: "Cobro mercantil",
        texto: "Recuperaron nuestra cartera vencida sin llegar a juicio.",
      },
    ],
    beneficios: [
      {
        icono: "fas fa-handshake",
        titulo: "Primera consulta clara",
        texto:
          "Valoración inicial sin costo para decirte, con honestidad, si tu caso tiene camino.",
      },
      {
        icono: "fas fa-file-contract",
        titulo: "Honorarios por escrito",
        texto:
          "Contrato de prestación de servicios con montos y etapas definidos desde el inicio.",
      },
      {
        icono: "fas fa-user-shield",
        titulo: "Confidencialidad total",
        texto:
          "Secreto profesional y manejo reservado de tu información en todo momento.",
      },
      {
        icono: "fas fa-comments",
        titulo: "Comunicación constante",
        texto:
          "Avances de tu asunto por WhatsApp y correo, sin que tengas que perseguirnos.",
      },
    ],
    estadisticas: [
      { valor: "15 años", etiqueta: "de trayectoria" },
      { valor: "+1,200", etiqueta: "asuntos atendidos" },
      { valor: "92%", etiqueta: "casos resueltos a favor" },
      { valor: "24 h", etiqueta: "tiempo de respuesta" },
    ],
    galeria: [
      {
        icono: "fas fa-people-roof",
        titulo: "Familiar",
        texto: "Divorcios, custodia y pensiones con enfoque humano.",
      },
      {
        icono: "fas fa-building-columns",
        titulo: "Civil",
        texto: "Contratos, arrendamientos y daños y perjuicios.",
      },
      {
        icono: "fas fa-briefcase",
        titulo: "Mercantil",
        texto: "Empresas, sociedades y recuperación de cartera.",
      },
      {
        icono: "fas fa-scroll",
        titulo: "Sucesiones",
        texto: "Testamentos y juicios sucesorios sin vueltas.",
      },
    ],
    proceso: [
      {
        titulo: "Cuéntanos tu caso",
        texto:
          "Agenda tu consulta de valoración presencial o por videollamada.",
      },
      {
        titulo: "Estrategia y presupuesto",
        texto:
          "Te presentamos escenarios, tiempos estimados y honorarios por escrito.",
      },
      {
        titulo: "Ejecución",
        texto: "Presentamos demandas, negociamos y te informamos cada avance.",
      },
      {
        titulo: "Resolución",
        texto: "Sentencia o acuerdo, con explicación clara de lo que sigue.",
      },
    ],
    faq: [
      {
        pregunta: "¿La primera consulta es gratuita?",
        respuesta:
          "La valoración inicial de 30 minutos no tiene costo y no te obliga a contratarnos.",
      },
      {
        pregunta: "¿Puedo pagar en parcialidades?",
        respuesta:
          "Sí, dividimos los honorarios por etapas del proceso para que sea manejable.",
      },
      {
        pregunta: "¿Atienden fuera de Oaxaca?",
        respuesta:
          "Atendemos asuntos en todo el estado y, en materia mercantil, a nivel nacional.",
      },
    ],
    horario: "Lun a Vie · 9:00 a 18:00",
    direccion: "Calle Ejemplo 45, Centro, Oaxaca (dirección ficticia)",
    whatsappEjemplo: WHATSAPP_EJEMPLO,
  },
  {
    slug: "barberias",
    profesion: "Barbería",
    negocio: "Barbería El Patrón",
    eslogan: "Corte, barba y estilo en 40 minutos",
    descripcion:
      "Barberos de oficio, navaja caliente y el corte que sí te queda. Reserva tu silla por WhatsApp y llega directo a sentarte.",
    icono: "fas fa-scissors",
    color: "#92400e",
    colorSuave: "#fff7ed",
    llamadaAccion: "Reservar mi silla",
    servicios: [
      {
        nombre: "Corte clásico",
        descripcion: "Corte a tijera o máquina con lavado incluido.",
        precio: "$180 MXN",
      },
      {
        nombre: "Corte + barba",
        descripcion: "El paquete completo con toalla caliente.",
        precio: "$280 MXN",
      },
      {
        nombre: "Arreglo de barba",
        descripcion: "Perfilado con navaja y aceites naturales.",
        precio: "$140 MXN",
      },
      {
        nombre: "Paquete VIP",
        descripcion: "Corte, barba, facial y bebida de cortesía.",
        precio: "$450 MXN",
      },
    ],
    testimonios: [
      {
        nombre: "Diego M.",
        detalle: "Cliente desde 2022",
        texto:
          "Reservas por WhatsApp y nunca esperas. El mejor fade de la zona.",
      },
      {
        nombre: "Andrés P.",
        detalle: "Paquete VIP",
        texto: "Salí como nuevo. Ya no cambio de barbería.",
      },
    ],
    beneficios: [
      {
        icono: "fas fa-mobile-screen",
        titulo: "Reserva en 1 minuto",
        texto:
          "Elige barbero, servicio y hora desde tu celular. Sin filas, sin esperas.",
      },
      {
        icono: "fas fa-fire",
        titulo: "Navaja y toalla caliente",
        texto:
          "Ritual clásico de barbería con productos premium para piel y barba.",
      },
      {
        icono: "fas fa-gem",
        titulo: "Barberos de oficio",
        texto:
          "Especialistas en fade, tijera y diseño de barba, certificados cada año.",
      },
      {
        icono: "fas fa-mug-hot",
        titulo: "Bebida de cortesía",
        texto:
          "Café, cerveza artesanal o mezcal mientras te dejamos impecable.",
      },
    ],
    estadisticas: [
      { valor: "+15,000", etiqueta: "cortes realizados" },
      { valor: "4.9/5", etiqueta: "en reseñas" },
      { valor: "40 min", etiqueta: "servicio completo" },
      { valor: "7 días", etiqueta: "abierto a la semana" },
    ],
    galeria: [
      {
        icono: "fas fa-scissors",
        titulo: "Fade perfecto",
        texto: "Degradados limpios, a tu tipo de cabeza y estilo.",
      },
      {
        icono: "fas fa-pen-nib",
        titulo: "Barba de navaja",
        texto: "Perfilado clásico con toalla caliente y aceites.",
      },
      {
        icono: "fas fa-spa",
        titulo: "Facial exprés",
        texto: "Limpieza profunda para salir renovado.",
      },
      {
        icono: "fas fa-crown",
        titulo: "Paquete VIP",
        texto: "La experiencia completa, como patrón.",
      },
    ],
    proceso: [
      {
        titulo: "Reserva tu silla",
        texto: "Por WhatsApp o en la página, en menos de un minuto.",
      },
      {
        titulo: "Llega y relájate",
        texto: "Tu bebida de cortesía te espera al sentarte.",
      },
      {
        titulo: "Corte a tu medida",
        texto: "Asesoría de estilo según tu rostro y tu rutina.",
      },
      {
        titulo: "Sal impecable",
        texto: "Producto de peinado y tips para mantenerlo en casa.",
      },
    ],
    faq: [
      {
        pregunta: "¿Necesito cita o puedo llegar directo?",
        respuesta:
          "Puedes llegar directo, pero con cita entras a tu hora sin esperar.",
      },
      {
        pregunta: "¿Qué formas de pago aceptan?",
        respuesta: "Efectivo, tarjeta y transferencia. Sin mínimo de compra.",
      },
      {
        pregunta: "¿Venden productos para barba y cabello?",
        respuesta: "Sí, tenemos línea propia de aceites, ceras y shampoos.",
      },
    ],
    horario: "Lun a Dom · 10:00 a 21:00",
    direccion: "Priv. Ejemplo 8, Col. Reforma, Oaxaca (dirección ficticia)",
    whatsappEjemplo: WHATSAPP_EJEMPLO,
  },
  {
    slug: "restaurantes",
    profesion: "Restaurante",
    negocio: "La Cocina de Rosa",
    eslogan: "Sabor oaxaqueño de casa, todos los días",
    descripcion:
      "Moles, tlayudas y aguas frescas con recetas de familia. Pide por WhatsApp, reserva tu mesa o ven directo: aquí siempre hay lugar.",
    icono: "fas fa-utensils",
    color: "#b91c1c",
    colorSuave: "#fef2f2",
    llamadaAccion: "Pedir por WhatsApp",
    servicios: [
      {
        nombre: "Menú del día",
        descripcion: "Sopa, plato fuerte, agua y postre de lunes a viernes.",
        precio: "$120 MXN",
      },
      {
        nombre: "Mole negro con pollo",
        descripcion:
          "Nuestra receta estrella, con arroz y tortillas hechas a mano.",
        precio: "$185 MXN",
      },
      {
        nombre: "Tlayuda especial",
        descripcion: "Con tasajo, quesillo y chapulines al gusto.",
        precio: "$160 MXN",
      },
      {
        nombre: "Banquetes",
        descripcion: "Eventos desde 30 personas con menú a tu medida.",
        precio: "desde $220 MXN/persona",
      },
    ],
    testimonios: [
      {
        nombre: "Lucía T.",
        detalle: "Comida familiar",
        texto: "El mole sabe a casa de mi abuela. Volvemos cada domingo.",
      },
      {
        nombre: "Grupo turístico",
        detalle: "Banquete para 40",
        texto: "Puntuales, ricos y a buen precio. Nos atendieron de maravilla.",
      },
    ],
    beneficios: [
      {
        icono: "fas fa-motorcycle",
        titulo: "Pedido por WhatsApp",
        texto:
          "Pide en dos minutos y te lo llevamos caliente a tu casa u oficina.",
      },
      {
        icono: "fas fa-wheat-awn",
        titulo: "Ingredientes del mercado",
        texto:
          "Compra diaria en el mercado local: nada congelado, todo fresco.",
      },
      {
        icono: "fas fa-people-group",
        titulo: "Para toda la familia",
        texto: "Menú infantil, porciones generosas y precios que no espantan.",
      },
      {
        icono: "fas fa-champagne-glasses",
        titulo: "Banquetes y eventos",
        texto: "Bodas, cumpleaños y reuniones con menú oaxaqueño a tu medida.",
      },
    ],
    estadisticas: [
      { valor: "25 años", etiqueta: "de recetas de familia" },
      { valor: "+60", etiqueta: "platillos en carta" },
      { valor: "4.8/5", etiqueta: "calificación de clientes" },
      { valor: "30 min", etiqueta: "entrega promedio" },
    ],
    galeria: [
      {
        icono: "fas fa-bowl-food",
        titulo: "Moles de la casa",
        texto: "Negro, rojo y coloradito, molidos en metate.",
      },
      {
        icono: "fas fa-pizza-slice",
        titulo: "Tlayudas",
        texto: "Crujientes, con tasajo, cecina o chapulines.",
      },
      {
        icono: "fas fa-glass-water",
        titulo: "Aguas frescas",
        texto: "Horchata con tuna, jamaica y chilacayota.",
      },
      {
        icono: "fas fa-ice-cream",
        titulo: "Postres tradicionales",
        texto: "Nicuatole, leche quemada y dulces regionales.",
      },
    ],
    proceso: [
      {
        titulo: "Elige tu antojo",
        texto: "Revisa el menú del día o la carta completa.",
      },
      {
        titulo: "Pide por WhatsApp",
        texto: "Confirmamos tu pedido y tiempo de entrega al momento.",
      },
      {
        titulo: "Lo preparamos al momento",
        texto: "Nada recalentado: tu comida sale directo del comal.",
      },
      {
        titulo: "A disfrutar",
        texto: "En mesa, para llevar o a domicilio, como prefieras.",
      },
    ],
    faq: [
      {
        pregunta: "¿Hacen entregas a domicilio?",
        respuesta:
          "Sí, en un radio de 5 km con envío gratis en pedidos desde $200 MXN.",
      },
      {
        pregunta: "¿Puedo reservar para un grupo grande?",
        respuesta:
          "Claro, reservamos mesas y salón para grupos desde 10 personas.",
      },
      {
        pregunta: "¿Tienen opciones vegetarianas?",
        respuesta:
          "Sí, varios platillos sin carne y podemos adaptar la mayoría.",
      },
    ],
    horario: "Todos los días · 8:00 a 22:00",
    direccion: "Mercado Ejemplo, local 12, Oaxaca (dirección ficticia)",
    whatsappEjemplo: WHATSAPP_EJEMPLO,
  },
];

export function buscarDemo(slug: string | null): DemoLanding | undefined {
  return DEMOS.find((demo) => demo.slug === slug);
}
