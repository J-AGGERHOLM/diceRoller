import { writable } from 'svelte/store';

export const diceColor = writable('#bb2c2c');

export const diceTheme = writable('default');

export const diceOptions = [
  'default',
  'smooth',
  'rust',
  'rock',
  'gemstoneMarple',
  'gemstone',
  'wooden',
  'diceOfRolling',
  'blueGreenMetal',
];
