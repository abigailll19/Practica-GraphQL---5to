import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class GuiaCultural {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
