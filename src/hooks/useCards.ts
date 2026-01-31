// Custom hook for card CRUD operations

'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { HealthCard, CardFormData } from '@/lib/types';
import { v4 as uuid } from 'uuid';

export function useCards() {
  // Live query - automatically updates when data changes
  const cards = useLiveQuery(
    () => db.cards.orderBy('updatedAt').reverse().toArray()
  );

  const createCard = async (data: CardFormData): Promise<string> => {
    const id = uuid();
    const now = Date.now();
    const newCard: HealthCard = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    await db.cards.add(newCard);
    return id;
  };

  const updateCard = async (id: string, data: Partial<CardFormData>): Promise<void> => {
    await db.cards.update(id, {
      ...data,
      updatedAt: Date.now(),
    });
  };

  const deleteCard = async (id: string): Promise<void> => {
    await db.cards.delete(id);
  };

  const getCard = async (id: string): Promise<HealthCard | undefined> => {
    return db.cards.get(id);
  };

  const getCardByHash = async (hash: string): Promise<HealthCard | undefined> => {
    return db.cards.where('hash').equals(hash).first();
  };

  return {
    cards,
    createCard,
    updateCard,
    deleteCard,
    getCard,
    getCardByHash,
    isLoading: cards === undefined,
  };
}
