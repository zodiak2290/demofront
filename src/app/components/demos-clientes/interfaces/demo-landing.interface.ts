export interface ServicioDemo {
  nombre: string;
  descripcion: string;
  precio: string;
}

export interface TestimonioDemo {
  nombre: string;
  detalle: string;
  texto: string;
}

export interface BeneficioDemo {
  icono: string;
  titulo: string;
  texto: string;
}

export interface EstadisticaDemo {
  valor: string;
  etiqueta: string;
}

export interface PasoDemo {
  titulo: string;
  texto: string;
}

export interface PreguntaDemo {
  pregunta: string;
  respuesta: string;
}

export interface DemoLanding {
  slug: string;
  profesion: string;
  negocio: string;
  eslogan: string;
  descripcion: string;
  icono: string;
  color: string;
  colorSuave: string;
  llamadaAccion: string;
  servicios: ServicioDemo[];
  testimonios: TestimonioDemo[];
  beneficios: BeneficioDemo[];
  estadisticas: EstadisticaDemo[];
  galeria: BeneficioDemo[];
  proceso: PasoDemo[];
  faq: PreguntaDemo[];
  horario: string;
  direccion: string;
  whatsappEjemplo: string;
}
