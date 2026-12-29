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
  horario: string;
  direccion: string;
  whatsappEjemplo: string;
}
