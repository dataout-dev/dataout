Tier 1 covered what embeddings are and why nearby points in that space mean "related meaning." This lesson is what you actually build with that idea: a search step that finds the right passage even when it doesn't share a single word with the query.

You will learn:

- what gets embedded ahead of time, before any query arrives
- the basic retrieval step once a query comes in
- why embedding-based retrieval succeeds where exact keyword search fails
- a genuine limitation of similarity-based retrieval
- why re-embedding the whole corpus on every query would be wasteful

## Index first, search later

Before any user ever asks a question, the documents (or passages) in a corpus get embedded once and stored — this is usually called indexing. That upfront cost is what makes search fast later: a new query only needs its own embedding computed once, then compared against the set that's already sitting there.

## The actual retrieval step

Given a query, the process is: embed the query, compare it against the stored document embeddings, and return the ones with the highest similarity. That's the entire mechanism — no different in spirit from the embedding-similarity widget back in Tier 1, just applied at the scale of a whole document collection instead of a couple dozen words.

## Why this beats exact keyword matching

A passage about "how to stop auto-renewal" can answer a query asking "how do I cancel my subscription" even though the two share almost no exact words — because their *meaning* is close, and that's what embedding similarity measures. Exact keyword search would miss this entirely unless the wording happened to line up.

## What it doesn't guarantee

High similarity means "semantically close to the query" — nothing more. It doesn't mean the retrieved passage is factually correct, fully relevant, or the most current version of the truth. Retrieval finds good *candidates*; it doesn't independently verify them.

## Why indexing once, not every time

Document embeddings don't change unless the documents themselves do. Computing them once, up front, and reusing that index for every future query — rather than recomputing the whole corpus's embeddings on every single search — is what makes retrieval practical at any real scale.

## Common mistakes

- Expecting exact keyword search to find semantically related but differently-worded passages.
- Treating a high similarity score as proof of factual correctness.
- Assuming the corpus needs to be re-embedded for every new query.
- Forgetting that similarity is relative — "most similar" doesn't mean "sufficiently relevant" if nothing in the corpus is actually close.
