import { Module } from '@nestjs/common';
import { AdministradorService } from './administrador.service';
import { AdministradorResolver } from './administrador.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service';

@Module({
  imports: [HttpModule],
  providers: [AdministradorResolver, AdministradorService, ServiceHttp],
})
export class AdministradorModule {}
