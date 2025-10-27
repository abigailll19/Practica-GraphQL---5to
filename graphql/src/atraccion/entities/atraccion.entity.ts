import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Atraccion {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
