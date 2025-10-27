import { Module } from '@nestjs/common';
import { ServicioService } from './servicio.service';
import { ServicioResolver } from './servicio.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [ServicioResolver, ServicioService, ServiceHttp],
})
export class ServicioModule {}
