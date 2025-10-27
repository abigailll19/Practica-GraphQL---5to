import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Turista } from 'src/turista/entities/turista.entity';
import { Servicio } from 'src/servicio/entities/servicio.entity';
import { Resena } from 'src/resena/entities/resena.entity'; 
import {Propietario} from 'src/propietario/entities/propietario.entity'; 
import { MedioTransporte } from 'src/medio-transporte/entities/medio-transporte.entity';
import {LugaresTuristico} from 'src/lugares-turisticos/entities/lugares-turistico.entity'; 
import { Restaurante } from 'src/restaurante/entities/restaurante.entity';
import { Hotel } from 'src/hotel/entities/hotel.entity';
import { GuiaCultural } from 'src/guia-cultural/entities/guia-cultural.entity';
import { Atraccion } from 'src/atraccion/entities/atraccion.entity';
import { Administrador } from 'src/administrador/entities/administrador.entity';

@Injectable()
export class ServiceHttp {
  private readonly logger = new Logger(ServiceHttp.name);

  constructor(private readonly httpService: HttpService) {}

  // Métodos para Usuarios
  async findAllUsuarios(): Promise<Usuario[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Usuario[]>('http://localhost:3000/usuarios').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllUsuarios):', error.message, error.response?.data);
          throw new Error('Error al obtener los usuarios');
        }),
      ),
    );
    return data;
  }

  async findUsuario(id: number): Promise<Usuario> {
    const { data } = await firstValueFrom(
      this.httpService.get<Usuario>(`http://localhost:3000/usuarios/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findUsuario):', error.message, error.response?.data);
          throw new Error(`Error al obtener el usuario con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Turistas
  async findAllTuristas(): Promise<Turista[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Turista[]>('http://localhost:3000/turistas').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllTuristas):', error.message, error.response?.data);
          throw new Error('Error al obtener los turistas');
        }),
      ),
    );
    return data;
  }

  async findTurista(id: number): Promise<Turista> {
    const { data } = await firstValueFrom(
      this.httpService.get<Turista>(`http://localhost:3000/turistas/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findTurista):', error.message, error.response?.data);
          throw new Error(`Error al obtener el turista con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Servicios
  async findAllServicios(): Promise<Servicio[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Servicio[]>('http://localhost:3000/servicios').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllServicios):', error.message, error.response?.data);
          throw new Error('Error al obtener los servicios');
        }),
      ),
    );
    return data;
  }

  async findServicio(id: number): Promise<Servicio> {
    const { data } = await firstValueFrom(
      this.httpService.get<Servicio>(`http://localhost:3000/servicios/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findServicio):', error.message, error.response?.data);
          throw new Error(`Error al obtener el servicio con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Resenas
  async findAllResenas(): Promise<Resena[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Resena[]>('http://localhost:3000/resenas').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllResenas):', error.message, error.response?.data);
          throw new Error('Error al obtener las reseñas');
        }),
      ),
    );
    return data;
  }

  async findResena(id: string): Promise<Resena> {
    const { data } = await firstValueFrom(
      this.httpService.get<Resena>(`http://localhost:3000/resenas/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findResena):', error.message, error.response?.data);
          throw new Error(`Error al obtener la reseña con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Propietarios
  async findAllPropietarios(): Promise<Propietario[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Propietario[]>('http://localhost:3000/propietarios').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllPropietarios):', error.message, error.response?.data);
          throw new Error('Error al obtener los propietarios');
        }),
      ),
    );
    return data;
  }

  async findPropietario(id: string): Promise<Propietario> {
    const { data } = await firstValueFrom(
      this.httpService.get<Propietario>(`http://localhost:3000/propietarios/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findPropietario):', error.message, error.response?.data);
          throw new Error(`Error al obtener el propietario con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para MedioTransporte
  async findAllMediosTransporte(): Promise<MedioTransporte[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<MedioTransporte[]>('http://localhost:3000/medio-transporte').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllMediosTransporte):', error.message, error.response?.data);
          throw new Error('Error al obtener los medios de transporte');
        }),
      ),
    );
    return data;
  }

  async findMedioTransporte(id: string): Promise<MedioTransporte> {
    const { data } = await firstValueFrom(
      this.httpService.get<MedioTransporte>(`http://localhost:3000/medio-transporte/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findMedioTransporte):', error.message, error.response?.data);
          throw new Error(`Error al obtener el medio de transporte con id ${id}`);
        }),
      ),
    );
    return data;
  }

    // Métodos para Lugares Turísticos
  async findAllLugaresTuristicos(): Promise<LugaresTuristico[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<LugaresTuristico[]>('http://localhost:3000/lugares-turisticos').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllLugaresTuristicos):', error.message, error.response?.data);
          throw new Error('Error al obtener los lugares turísticos');
        }),
      ),
    );
    return data;
  }

  async findLugarTuristico(id: string): Promise<LugaresTuristico> {
    const { data } = await firstValueFrom(
      this.httpService.get<LugaresTuristico>(`http://localhost:3000/lugares-turisticos/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findLugarTuristico):', error.message, error.response?.data);
          throw new Error(`Error al obtener el lugar turístico con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Restaurantes
  async findAllRestaurantes(): Promise<Restaurante[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Restaurante[]>('http://localhost:3000/restaurantes').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllRestaurantes):', error.message, error.response?.data);
          throw new Error('Error al obtener los restaurantes');
        }),
      ),
    );
    return data;
  }

  async findRestaurante(id: string): Promise<Restaurante> {
    const { data } = await firstValueFrom(
      this.httpService.get<Restaurante>(`http://localhost:3000/restaurantes/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findRestaurante):', error.message, error.response?.data);
          throw new Error(`Error al obtener el restaurante con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Hoteles
  async findAllHoteles(): Promise<Hotel[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Hotel[]>('http://localhost:3000/hoteles').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllHoteles):', error.message, error.response?.data);
          throw new Error('Error al obtener los hoteles');
        }),
      ),
    );
    return data;
  }

  async findHotel(id: string): Promise<Hotel> {
    const { data } = await firstValueFrom(
      this.httpService.get<Hotel>(`http://localhost:3000/hoteles/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findHotel):', error.message, error.response?.data);
          throw new Error(`Error al obtener el hotel con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Guía Cultural
  async findAllGuiaCultural(): Promise<GuiaCultural[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<GuiaCultural[]>('http://localhost:3000/guia-cultural').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllGuiaCultural):', error.message, error.response?.data);
          throw new Error('Error al obtener las guías culturales');
        }),
      ),
    );
    return data;
  }

  async findGuiaCultural(id: number): Promise<GuiaCultural> {
    const { data } = await firstValueFrom(
      this.httpService.get<GuiaCultural>(`http://localhost:3000/guia-cultural/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findGuiaCultural):', error.message, error.response?.data);
          throw new Error(`Error al obtener la guía cultural con id ${id}`);
        }),
      ),
    );
    return data;
  }

    // Métodos para Atracciones
  async findAllAtracciones(): Promise<Atraccion[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Atraccion[]>('http://localhost:3000/atracciones').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllAtracciones):', error.message, error.response?.data);
          throw new Error('Error al obtener las atracciones');
        }),
      ),
    );
    return data;
  }

  async findAtraccion(id: string): Promise<Atraccion> {
    const { data } = await firstValueFrom(
      this.httpService.get<Atraccion>(`http://localhost:3000/atracciones/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAtraccion):', error.message, error.response?.data);
          throw new Error(`Error al obtener la atracción con id ${id}`);
        }),
      ),
    );
    return data;
  }

  // Métodos para Administradores
  async findAllAdministradores(): Promise<Administrador[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Administrador[]>('http://localhost:3000/administradores').pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAllAdministradores):', error.message, error.response?.data);
          throw new Error('Error al obtener los administradores');
        }),
      ),
    );
    return data;
  }

  async findAdministrador(id: number): Promise<Administrador> {
    const { data } = await firstValueFrom(
      this.httpService.get<Administrador>(`http://localhost:3000/administradores/${id}`).pipe(
        catchError((error: AxiosError) => {
          this.logger.error('HTTP Error (findAdministrador):', error.message, error.response?.data);
          throw new Error(`Error al obtener el administrador con id ${id}`);
        }),
      ),
    );
    return data;
  }

}
