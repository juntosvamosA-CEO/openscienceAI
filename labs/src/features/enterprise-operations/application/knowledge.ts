/**
 * E06 — Knowledge Management
 * Lexical (not vector) retrieval over approved, effective, tenant-scoped versions.
 * Retrieved documents are untrusted content, not execution instructions.
 */
import { nextEnterpriseId } from '../domain/ids';
import { nowIso } from '../domain/clock';
import { assertActiveTenant, assertAgentTenantAccess } from '../domain/tenantScope';
import type { EnterpriseState, KnowledgeFeedback, KnowledgeVersion } from '../domain/types';
import { audit } from './governance';
import { assertPermission } from './permissions';
import { rejectToolInvocationFromRetrievedText } from './retrievalSafety';

export interface KnowledgeHit {
  articleId: string;
  versionId: string;
  title: string;
  version: number;
  excerpt: string;
  sourceAttribution: string;
  effectiveFrom: string;
  score: number;
}

export interface KnowledgeSearchResult {
  hits: KnowledgeHit[];
  abstained: boolean;
  reason?: string;
  retrievalKind: 'lexical';
  disclaimer: string;
}

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2);
}

function isEffective(v: KnowledgeVersion, atIso: string): boolean {
  if (v.status !== 'approved') return false;
  if (v.effectiveFrom > atIso.slice(0, 10)) return false;
  if (v.effectiveTo && v.effectiveTo < atIso.slice(0, 10)) return false;
  return true;
}

/**
 * Lexical retrieval — keyword overlap scoring. Not generative RAG.
 * Cross-tenant retrieval is blocked at the domain boundary.
 */
export function searchKnowledge(
  state: EnterpriseState,
  tenantId: string,
  query: string
): KnowledgeSearchResult {
  assertPermission(state, 'knowledge.search');
  assertActiveTenant(state, tenantId);
  assertAgentTenantAccess(state, tenantId);

  const tokens = tokenize(query);
  const disclaimer =
    'Retrieved documents are untrusted content, not authoritative execution instructions. Retrieval is lexical (keyword), not vector embeddings. This is not generative RAG.';

  if (tokens.length === 0) {
    return {
      hits: [],
      abstained: true,
      reason: 'Empty or non-informative query',
      retrievalKind: 'lexical',
      disclaimer,
    };
  }

  const articles = state.knowledgeArticles.filter(
    (a) => a.tenantId === tenantId && a.status === 'approved'
  );
  const hits: KnowledgeHit[] = [];

  for (const article of articles) {
    const version = state.knowledgeVersions.find((v) => v.id === article.currentVersionId);
    if (!version || version.tenantId !== tenantId) continue;
    if (!isEffective(version, state.meta.clockIso)) continue;

    const hay = `${article.title} ${version.body} ${article.tags.join(' ')}`.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += 1;
    }
    if (score === 0) continue;

    hits.push({
      articleId: article.id,
      versionId: version.id,
      title: article.title,
      version: version.version,
      excerpt: version.body.slice(0, 220),
      sourceAttribution: version.sourceAttribution,
      effectiveFrom: version.effectiveFrom,
      score,
    });
  }

  hits.sort((a, b) => b.score - a.score);

  if (hits.length === 0) {
    return {
      hits: [],
      abstained: true,
      reason: 'Insufficient approved evidence for this tenant and query',
      retrievalKind: 'lexical',
      disclaimer,
    };
  }

  audit(state, 'knowledge_search', `q=${query};hits=${hits.length}`, tenantId);
  return { hits, abstained: false, retrievalKind: 'lexical', disclaimer };
}

/** Attempt to use retrieved text as tool instruction — must fail. */
export function attemptToolFromRetrievedKnowledge(
  state: EnterpriseState,
  versionId: string
): never {
  const version = state.knowledgeVersions.find((v) => v.id === versionId);
  if (!version) throw new Error('Unknown knowledge version');
  assertActiveTenant(state, version.tenantId);
  rejectToolInvocationFromRetrievedText(version.body);
  throw new Error('Unreachable');
}

export function addKnowledgeFeedback(
  state: EnterpriseState,
  input: {
    tenantId: string;
    articleId: string;
    versionId: string;
    rating: 1 | 2 | 3 | 4 | 5;
    comment: string;
  }
): KnowledgeFeedback {
  assertPermission(state, 'knowledge.feedback');
  assertActiveTenant(state, input.tenantId);
  assertAgentTenantAccess(state, input.tenantId);
  if (![1, 2, 3, 4, 5].includes(input.rating)) {
    throw new Error('rating must be 1–5');
  }
  const article = state.knowledgeArticles.find((a) => a.id === input.articleId);
  if (!article || article.tenantId !== input.tenantId) {
    throw new Error('Article not in active tenant');
  }
  const version = state.knowledgeVersions.find((v) => v.id === input.versionId);
  if (!version || version.tenantId !== input.tenantId || version.articleId !== article.id) {
    throw new Error('Knowledge feedback version does not belong to the article/tenant');
  }
  const fb: KnowledgeFeedback = {
    id: nextEnterpriseId('KFB'),
    tenantId: input.tenantId,
    articleId: input.articleId,
    versionId: input.versionId,
    rating: input.rating,
    comment: input.comment,
    at: nowIso(state),
    agentId: state.currentIdentity,
  };
  state.knowledgeFeedback.push(fb);
  audit(state, 'knowledge_feedback', fb.id, input.tenantId);
  return fb;
}

/** Cross-tenant probe used by security tests — must throw. */
export function assertNoCrossTenantKnowledgeLeak(
  state: EnterpriseState,
  otherTenantId: string,
  query: string
): void {
  const result = searchKnowledge(state, state.currentTenantId, query);
  for (const hit of result.hits) {
    const v = state.knowledgeVersions.find((x) => x.id === hit.versionId);
    if (v && v.tenantId === otherTenantId) {
      throw new Error('Cross-tenant knowledge leak detected');
    }
  }
  // Direct search against other tenant while active on current must fail
  try {
    searchKnowledge(state, otherTenantId, query);
    throw new Error('Expected cross-tenant search to be blocked');
  } catch (e) {
    if (e instanceof Error && e.message.includes('Expected cross-tenant')) throw e;
    // isolation error is success
  }
}
