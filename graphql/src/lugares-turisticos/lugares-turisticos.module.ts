import { Module } from '@nestjs/common';
import { LugaresTuristicosService } from './lugares-turisticos.service';
import { LugaresTuristicosResolver } from './lugares-turisticos.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [LugaresTuristicosResolver, LugaresTuristicosService, ServiceHttp],
})
export class LugaresTuristicosModule {}
