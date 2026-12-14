import type { KnowledgeDoc, WarehouseState } from '../domain/types';

export interface KnowledgeHit {
  doc: KnowledgeDoc;
  score: number;
  sourceAttribution: string;
}

/**
 * W11 — Knowledge Assistant
 * Keyword retrieval over approved synthetic SOPs only. No external LLM credentials.
 */
export function searchKnowledge(state: WarehouseState, query: string, limit = 5): KnowledgeHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const terms = q.split(/\s+/).filter(Boolean);
  const hits: KnowledgeHit[] = [];

  for (const doc of state.knowledgeDocs) {
    if (!doc.approved) continue;
    const hay = `${doc.title} ${doc.tags.join(' ')} ${doc.body}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (hay.includes(t)) score += 1;
      if (doc.tags.some((tag) => tag.toLowerCase() === t)) score += 1;
    }
    if (score > 0) {
      hits.push({
        doc,
        score,
        sourceAttribution: doc.sourceAttribution,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score || a.doc.id.localeCompare(b.doc.id)).slice(0, limit);
}
