import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdministradorModule } from './administrador/administrador.module';
import { AtraccionModule } from './atraccion/atraccion.module';
import { GuiaCulturalModule } from './guia-cultural/guia-cultural.module';
import { HotelModule } from './hotel/hotel.module';
import { LugaresTuristicosModule } from './lugares-turisticos/lugares-turisticos.module';
import { MedioTransporteModule } from './medio-transporte/medio-transporte.module';
import { PropietarioModule } from './propietario/propietario.module';
import { ResenaModule } from './resena/resena.module';
import { RestauranteModule } from './restaurante/restaurante.module';
import { ServicioModule } from './servicio/servicio.module';
import { TuristaModule } from './turista/turista.module';

@Module({
  imports: [
    AdministradorModule,
    AtraccionModule,
    GuiaCulturalModule,
    HotelModule,
    LugaresTuristicosModule,
    MedioTransporteModule,
    PropietarioModule,
    ResenaModule,
    RestauranteModule,
    ServicioModule,
    TuristaModule,

    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      playground: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
