// IndexedDB setup using Dexie

import Dexie, { Table } from 'dexie';
import { HealthCard } from './types';

export class HealthCardDB extends Dexie {
  cards!: Table<HealthCard>;

  constructor() {
    super('healthcard-db');
    this.version(1).stores({
      cards: 'id, createdAt, updatedAt'
    });
  }
}

export const db = new HealthCardDB();
