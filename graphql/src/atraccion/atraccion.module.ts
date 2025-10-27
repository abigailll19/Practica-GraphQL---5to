import { Module } from '@nestjs/common';
import { AtraccionService } from './atraccion.service';
import { AtraccionResolver } from './atraccion.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [AtraccionResolver, AtraccionService, ServiceHttp],
})
export class AtraccionModule {}
