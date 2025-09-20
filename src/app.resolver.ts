import { Resolver, Query, Args } from '@nestjs/graphql';
import { Pokemon, WeightHeight } from './pokemon.model';
import { AppService } from './app.service';
import { NotFoundException } from '@nestjs/common';

@Resolver()
export class AppResolver {
  constructor(private service: AppService) {}

  @Query(() => [Pokemon])
  pokemons(
    @Args({ name: 'name', type: () => String, nullable: true }) name: String,
  ): Pokemon[] {
    return this.service.findByName(name);
  }
}
