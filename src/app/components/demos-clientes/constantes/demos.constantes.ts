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
    horario: "Todos los días · 8:00 a 22:00",
    direccion: "Mercado Ejemplo, local 12, Oaxaca (dirección ficticia)",
    whatsappEjemplo: WHATSAPP_EJEMPLO,
  },
];

export function buscarDemo(slug: string | null): DemoLanding | undefined {
  return DEMOS.find((demo) => demo.slug === slug);
}
