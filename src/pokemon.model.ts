import { ObjectType, Field, ID } from '@nestjs/graphql';
@ObjectType()
export class WeightHeight {
  @Field(() => Number, { nullable: true })
  minimum?: Number;
  @Field(() => Number, { nullable: true })
  maximum?: Number;
}
@ObjectType()
export class Pokemon {
  @Field(() => Number, { nullable: true })
  id?: Number;

  @Field(() => String, { nullable: true })
  number?: String;

  @Field(() => String, { nullable: true })
  name?: String;

  @Field(() => String, { nullable: true })
  evaluation?: String;

  @Field(() => WeightHeight, { nullable: true })
  weight?: WeightHeight;

  @Field(() => WeightHeight, { nullable: true })
  height?: WeightHeight;

  @Field(() => String, { nullable: true })
  classification?: String;

  @Field(() => [String], { nullable: true })
  types?: String[];

  @Field(() => String, { nullable: true })
  resistant?: String;

  @Field(() => String, { nullable: true })
  weaknesses?: String;

  @Field(() => String, { nullable: true })
  fleeRate?: String;

  @Field(() => Number, { nullable: true })
  maxCP?: Number;

  @Field(() => Number, { nullable: true })
  maxHP?: Number;

  @Field(() => String, { nullable: true })
  image?: String;
}
