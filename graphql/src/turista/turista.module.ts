import { Module } from '@nestjs/common';
import { TuristaService } from './turista.service';
import { TuristaResolver } from './turista.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [TuristaResolver, TuristaService, ServiceHttp],
})
export class TuristaModule {} 
