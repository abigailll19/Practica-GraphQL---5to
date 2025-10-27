import { Injectable } from '@nestjs/common';

// Simulación de base de datos de administradores
const administradores = [
  {
    id: 1,
    nombre: 'Carlos López',
    correo: 'carlos@example.com',
    contraseña: '****',
    tipo: 'administrador',
  },
  {
    id: 2,
    nombre: 'María Torres',
    correo: 'maria@example.com',
    contraseña: '****',
    tipo: 'administrador',
  },
];

@Injectable()
export class AdministradorService {
  
  findAll() {
    return administradores;
  }

  findOne(id: number) {
    return administradores.find((admin) => admin.id === id);
  }

}
