import { Module } from '@nestjs/common';
import { HotelService } from './hotel.service';
import { HotelResolver } from './hotel.resolver';
import { ServiceHttp } from 'src/servicios/http.service'; 
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [HotelResolver, HotelService, ServiceHttp],
})
export class HotelModule {}
