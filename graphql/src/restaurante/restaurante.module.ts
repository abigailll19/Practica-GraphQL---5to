import { Module } from '@nestjs/common';
import { RestauranteService } from './restaurante.service';
import { RestauranteResolver } from './restaurante.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [RestauranteResolver, RestauranteService, ServiceHttp],
})
export class RestauranteModule {}
