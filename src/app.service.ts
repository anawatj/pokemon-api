import { Injectable, NotFoundException } from '@nestjs/common';
import { Pokemon } from './pokemon.model';

@Injectable()
export class AppService {
  private pokemons: Pokemon[] = [
    {
      id: 1,
      number: '001',
      name: 'Bulbasaur',
      weight: { maximum: 100, minimum: 100 },
      height: { maximum: 10, minimum: 10 },
      classification: 'พืช',
      evaluation: '',
      fleeRate: '100',
      image: '',
      maxCP: 100,
      maxHP: 100,
      resistant: 'Jotho',
      types: ['พืช'],
      weaknesses: 'ไฟ',
    },
    {
      id: 2,
      number: '002',
      name: 'Charmander',
      weight: { maximum: 10, minimum: 10 },
      height: { maximum: 100, minimum: 100 },
      classification: 'ไฟ',
      evaluation: '',
      fleeRate: '100',
      image: '',
      maxCP: 100,
      maxHP: 100,
      resistant: 'Jotho',
      types: ['ไฟ'],
      weaknesses: 'น้ำ',
    },
    {
      id: 3,
      number: '003',
      name: 'Squirtle',
      weight: { maximum: 10, minimum: 10 },
      height: { maximum: 100, minimum: 100 },
      classification: 'น้ำ',
      evaluation: '',
      fleeRate: '100',
      image: '',
      maxCP: 100,
      maxHP: 100,
      resistant: 'Jotho',
      types: ['น้ำ'],
      weaknesses: 'พืช',
    },
  ];
  findByName(name: String): Pokemon[] {
    if (name == undefined || name == null || name == '') {
      return this.pokemons;
    }
    const pokemon = this.pokemons.find((pokemon) => pokemon.name == name);
    if (pokemon == undefined) {
      return [];
    }
    return [pokemon];
  }
}
