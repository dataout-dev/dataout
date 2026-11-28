Retrieval finds the right text. Generation turns it into an answer. Put them together — retrieve, then generate from what was retrieved — and you have retrieval-augmented generation, usually just called RAG.

You will learn:

- what happens right after a user's question gets embedded
- why a RAG prompt says "answer using only the provided context"
- whether RAG changes the model's own weights
- why chunk size and overlap affect retrieval quality
- why "use only the context" doesn't fully eliminate hallucination

## The pipeline, end to end

A RAG pipeline looks roughly like this: embed the user's question, retrieve the most similar chunks from a pre-indexed corpus (the previous lesson's mechanism), insert those chunks into the prompt as context, and ask the model to answer using that context. The retrieved text isn't a side note — it's the material the final answer is supposed to be grounded in.

```
context = retrieve_top_chunks(query, k=3)
prompt = f"""Answer the question using only the context below.
If the answer isn't in the context, say so.

Context:
{context}

Question: {query}
"""
```

## Why "use only the context"

This instruction exists to steer the model toward grounding its answer in the specific retrieved text, rather than falling back on whatever it happens to "know" generally about the topic from training. It meaningfully reduces the risk of the model inventing an answer from thin air — it does not eliminate that risk, since the model is still generating text, not executing a lookup.

## RAG doesn't retrain anything

Nothing about this process touches the model's weights. RAG works entirely at request time — the same unmodified model could be used across completely different document sets just by swapping what gets retrieved and inserted into the prompt. That's a meaningful difference from fine-tuning, which does change the model itself.

## Chunking is a real design decision

How a document gets split into chunks — and how much adjacent chunks overlap — shapes what retrieval can actually find. Chunks that are too large can bury a specific relevant fact inside a lot of unrelated surrounding text. Chunks that are too small can lose the context needed to make a fact meaningful on its own. There's no universally correct chunk size; it depends on the material.

## The gap that remains

Even with relevant context handed directly to the model and an explicit instruction to stick to it, the model can still misread the context, blend it with unrelated claims, or embellish beyond what the text actually supports. RAG meaningfully reduces one major source of hallucination — missing or outdated knowledge — but it doesn't convert the model into a guaranteed-faithful summarizer.

## Common mistakes

- Assuming retrieved context guarantees a factually grounded answer.
- Believing RAG retrains or fine-tunes the model.
- Picking an arbitrary chunk size without considering how it affects what gets found.
- Skipping the "answer using only the context" instruction and expecting grounded answers anyway.
