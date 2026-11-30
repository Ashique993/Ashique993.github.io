---
trigger: always_on
description: Consult graphify and codegraph (cg) for all codebase checks, search, and architectural analysis.
---

## Code Intelligence & Architecture Policy: graphify & codegraph

This project has both **graphify** and **codegraph (`cg`)** initialized and indexed.

**Mandatory Search Rules:**
Whenever searching the codebase, analyzing dependencies, or tracing architectural flows, you MUST use `graphify` and `codegraph` commands rather than raw grep or manual file hunting:

### 1. When to use `graphify`:
- **Symbol & Path Tracing**: Trace exact call flows and shortest paths between two symbols:
  ```bash
  graphify path "<NodeA>" "<NodeB>"
  ```
- **Module & Symbol Inspection**: Inspect a function/class and all its caller/callee edges:
  ```bash
  graphify explain "<SymbolOrPath>"
  ```
- **Graph Traversal Query**:
  ```bash
  graphify query "<question>"
  ```
- **Synchronize after Code Edits**:
  ```bash
  graphify update .
  ```

### 2. When to use `codegraph` (`cg`):
- **Semantic Code Search**: Search code by concept or intent rather than exact string matching:
  ```bash
  cg analyze search "<natural_language_query>"
  ```
- **RAG Context Retrieval**: Extract top relevant code snippets with line numbers:
  ```bash
  cg analyze rag-context "<query>"
  ```
- **Impact & Blast Radius Analysis**: Check multi-hop dependencies before modifying a symbol:
  ```bash
  cg analyze impact "<symbol>" --hops 2
  ```
- **ASCII Dependency Tree**:
  ```bash
  cg analyze graph "<symbol>"
  ```
- **Synchronize after Code Edits**:
  ```bash
  cg analyze sync
  ```
