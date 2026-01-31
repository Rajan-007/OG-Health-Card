// SHA-256 Hash Utility using Web Crypto API

import { HealthCard } from './types';

export async function hashCard(card: HealthCard): Promise<string> {
  // Create a deterministic copy without hash field
  const { hash: _, ...cardWithoutHash } = card;
  
  // Sort keys for consistent hashing
  const normalized = JSON.stringify(cardWithoutHash, Object.keys(cardWithoutHash).sort());
  
  // Use Web Crypto API
  const encoder = new TextEncoder();
  const data = encoder.encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  
  // Convert to hex string
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyCardHash(card: HealthCard, expectedHash: string): Promise<boolean> {
  const actualHash = await hashCard(card);
  return actualHash === expectedHash;
}

// Short hash for display purposes
export function shortHash(hash: string): string {
  if (hash.length <= 16) return hash;
  return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
}
