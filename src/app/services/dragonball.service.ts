import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interface';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');
  return characters ? JSON.parse(characters) : [];
}

@Injectable({
  providedIn: 'root'
})
export class DragonballService {
  
  public characters = signal<Character[]>(loadFromLocalStorage());

  constructor() {
    // EL EFFECT VA AQUÍ ADENTRO
    effect(() => {
      localStorage.setItem('characters', JSON.stringify(this.characters()));
    });
  }

  addCharacter(character: Character): void {
    this.characters.update((values) => [...values, character]);
  }
}