import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class LugaresTuristico {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
