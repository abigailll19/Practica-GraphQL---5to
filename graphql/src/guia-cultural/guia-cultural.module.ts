import { Module } from '@nestjs/common';
import { GuiaCulturalService } from './guia-cultural.service';
import { GuiaCulturalResolver } from './guia-cultural.resolver';
import { HttpModule } from '@nestjs/axios';
import { ServiceHttp } from 'src/servicios/http.service'; 

@Module({
  imports: [HttpModule],
  providers: [GuiaCulturalResolver, GuiaCulturalService, ServiceHttp],
})
export class GuiaCulturalModule {}
