import { Injectable } from '@nestjs/common';

const propietarios = [
  {
    id: '1',
    nombre: 'Ana Gómez',
    correo: 'ana@example.com',
    contraseña: '****',
    tipo: 'propietario',
  },
  {
    id: '2',
    nombre: 'Carlos López',
    correo: 'carlos@example.com',
    contraseña: '****',
    tipo: 'propietario',
  },
];

@Injectable()
export class PropietarioService {
  findAll() {
    return propietarios;
  }

  findOne(id: string) {
    return propietarios.find((propietario) => propietario.id === id);
  }
}
