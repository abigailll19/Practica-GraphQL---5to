import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosResolver } from './usuarios.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [UsuariosResolver, UsuariosService, ServiceHttp],
  exports: [UsuariosService], 
})
export class UsuariosModule {}
