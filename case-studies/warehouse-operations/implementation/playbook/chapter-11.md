# Chapter 11 — W11 Knowledge Assistant

**Tag:** (N) GenAI as interface · EVID-WH-012.

## Purpose
Keyword retrieval over **approved local SOP corpus** with source attribution—no external LLM API.

## Requirements
- Query returns ranked snippets + document id.
- Empty query handled; no hallucinated docs.
- Corpus limited to bundled `knowledgeDocs`.

## Dependencies
- `application/knowledge.ts`

## Procedure
1. Tokenize query deterministically.
2. Score documents by term overlap.
3. Render citations in UI.

## Verification
- Vitest knowledge assistant tests.

## Acceptance
- Only corpus documents cited.

## References
- Blueprint §13 GenAI positioning