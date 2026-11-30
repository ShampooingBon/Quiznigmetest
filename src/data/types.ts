export type Category = 'maths' | 'francais' | 'enigmes' | 'histoire' | 'sport' | 'mix';
export type Difficulty = 'facile' | 'moyen' | 'difficile';
export interface Question { q: string; choices: string[]; a: number; }
/** Nombre de niveaux par jeu (identique pour les 3 difficultés). */
export const LEVELS: Record<Category, number> = {
  maths: 75,
  francais: 75,
  enigmes: 100,
  histoire: 75,
  sport: 75,
  mix: 75
};
export const levelCount = (c: Category) => LEVELS[c];
export const MAX_LEVELS = 100;
