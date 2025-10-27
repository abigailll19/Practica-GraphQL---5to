import { Module } from '@nestjs/common';
import { PropietarioService } from './propietario.service';
import { PropietarioResolver } from './propietario.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [PropietarioResolver, PropietarioService, ServiceHttp],
})
export class PropietarioModule {}
