import { Injectable } from '@nestjs/common';

const mediosTransporte = [
  {
    id_transporte: '1',
    nombreEmpresa: 'Transporte Express',
    tipo_transporte: 'bus',
    nombreCooperativa: 'Cooperativa Norte',
    ruta: 'Ciudad A - Ciudad B',
  },
  {
    id_transporte: '2',
    nombreEmpresa: 'Viajes Rápidos',
    tipo_transporte: 'taxi',
    nombreCooperativa: 'Cooperativa Central',
    ruta: 'Ciudad B - Ciudad C',
  },
];

@Injectable()
export class MedioTransporteService {
  findAll() {
    return mediosTransporte;
  }

  findOne(id_transporte: string) {
    return mediosTransporte.find(
      (medio) => medio.id_transporte === id_transporte,
    );
  }
}
