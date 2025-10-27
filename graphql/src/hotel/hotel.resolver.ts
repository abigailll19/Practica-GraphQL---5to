import { Resolver, Query, Args } from '@nestjs/graphql';
import { HotelService } from './hotel.service';
import { Hotel } from './entities/hotel.entity';

@Resolver(() => Hotel)
export class HotelResolver {
  constructor(private readonly hotelService: HotelService) {}

  @Query(() => [Hotel], { name: 'hoteles' })
  findAll() {
    return this.hotelService.findAll();
  }

  @Query(() => Hotel, { name: 'hotel' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.hotelService.findOne(id);
  }
}
