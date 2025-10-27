import { Injectable } from '@nestjs/common';

interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  contraseña: string;
  tipo: string;
}

const usuarios: Usuario[] = [
  {
    id: '1',
    nombre: 'Juan Pérez',
    correo: 'juan@example.com',
    contraseña: '123456',
    tipo: 'admin',
  },
  {
    id: '2',
    nombre: 'Ana Gómez',
    correo: 'ana@example.com',
    contraseña: 'abcdef',
    tipo: 'usuario',
  },
];

@Injectable()
export class UsuariosService {
  
  findAll(): Usuario[] {
    return usuarios;
  }

  findOne(id: string): Usuario | undefined {
    return usuarios.find(usuario => usuario.id === id);
  }

}
