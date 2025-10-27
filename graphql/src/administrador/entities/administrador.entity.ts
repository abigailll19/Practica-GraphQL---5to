import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Administrador {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
