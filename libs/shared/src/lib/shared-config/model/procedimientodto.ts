export class Procedimientodto {
  
  cantidad?: number;
  observaciones!: string;
  tratamiento!: string;
  doctor!: string;
  costo?: number;

  constructor(init?: Partial<Procedimientodto>) {
    Object.assign(this, init);
  }
}
