import { Injectable } from '@nestjs/common';

const turistas = [
  {
    id: '1',
    nombre: 'Juan Pérez',
    correo: 'juan@example.com',
    contraseña: '****',
    tipo: 'turista',
    preferencias: ['playa', 'montaña'],
    idiomaPreferido: 'español',
  },
  {
    id: '2',
    nombre: 'Ana Gómez',
    correo: 'ana@example.com',
    contraseña: '****',
    tipo: 'turista',
    preferencias: ['museos', 'gastronomía'],
    idiomaPreferido: 'inglés',
  },
];

@Injectable()
export class TuristaService {
  findAll() {
    return turistas;
  }

  findOne(id: string) {
    return turistas.find((turista) => turista.id === id);
  }
}
