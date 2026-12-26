/**
 * Rate limit por IP en memoria del isolate: ventana de un minuto y tope
 * diario. Cloudflare puede correr varios isolates y reciclarlos, así que
 * el conteo es aproximado por isolate, no global. Es una primera barrera
 * anti-abuso; para un límite estricto haría falta KV o Durable Objects
 * (fuera del alcance de la spec 006).
 */
export class LimitadorTasa {
  private porMinuto = new Map<string, number[]>();
  private porDia = new Map<string, { dia: string; total: number }>();

  constructor(
    private maxPorMinuto: number,
    private maxPorDia: number,
  ) {}

  permitir(ip: string, ahora: number = Date.now()): boolean {
    const dia = new Date(ahora).toISOString().slice(0, 10);
    const registroDia = this.porDia.get(ip);
    const totalDia =
      registroDia && registroDia.dia === dia ? registroDia.total : 0;
    if (totalDia >= this.maxPorDia) {
      return false;
    }
    const recientes = (this.porMinuto.get(ip) ?? []).filter(
      (t) => ahora - t < 60000,
    );
    if (recientes.length >= this.maxPorMinuto) {
      this.porMinuto.set(ip, recientes);
      return false;
    }
    recientes.push(ahora);
    this.porMinuto.set(ip, recientes);
    this.porDia.set(ip, { dia, total: totalDia + 1 });
    return true;
  }
}
