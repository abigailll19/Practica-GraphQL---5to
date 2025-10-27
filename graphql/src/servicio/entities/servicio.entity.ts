import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Servicio {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
