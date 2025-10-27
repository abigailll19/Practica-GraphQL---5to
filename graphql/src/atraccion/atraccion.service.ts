import { Injectable } from '@nestjs/common';

// Simulación de base de datos de atracciones
const atracciones = [
  {
    id_atraccion: '1',
    nombre: 'Chichen Itza',
    ubicacion: 'Yucatán, México',
    descripcion: 'Zona arqueológica maya.'
  },
  {
    id_atraccion: '2',
    nombre: 'Playa del Carmen',
    ubicacion: 'Quintana Roo, México',
    descripcion: 'Famosa por sus playas y vida nocturna.'
  },
];

@Injectable()
export class AtraccionService {
  findAll(){
    return atracciones;
  }

  findOne(id: string){
    return atracciones.find((atraccion) => atraccion.id_atraccion === id);
  }
}
