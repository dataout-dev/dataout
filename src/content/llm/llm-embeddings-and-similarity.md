"King" and "queen" feel related. "King" and "banana" don't. A model has no human intuition for any of this — yet it needs some way to represent that "closeness in meaning" numerically. That representation is called an embedding, and it underlies far more of what LLMs (and the tools built around them) do than most people realize.

You will learn:

- what an embedding is
- what it means for two embeddings to be "close"
- why the "king - man + woman ≈ queen" analogy gets brought up so often
- a real, practical use of embeddings in applications
- how a real embedding space compares to the simplified map in the widget below

## Text, turned into coordinates

An embedding is a list of numbers — a vector — that represents a piece of text, placed at a specific position in a high-dimensional space. The individual numbers aren't meant to be human-readable on their own. What matters is their *relative position*: text with related meaning ends up positioned nearby; unrelated text ends up far apart.

## Distance as a stand-in for similarity

Two embeddings sitting close together in that space is the model's way of saying "these tend to show up in similar contexts" — which is a reasonable working definition of semantic similarity, even when the two pieces of text aren't strict synonyms. "Dog" and "puppy" would sit close together. So, less obviously, might "dog" and "leash," since they tend to appear in related contexts too.

## The classic (imperfect) analogy

You'll often see "king - man + woman ≈ queen" used to illustrate embeddings. Taken as literal arithmetic it's an oversimplification and doesn't reliably generalize to every word pair — but the point it's making is real: *directions* in embedding space can capture a consistent relationship (like gender, in this example) across multiple word pairs, not just raw closeness between any two points.

## A genuinely practical use: semantic search

One of the most common real-world uses of embeddings is finding passages that are similar in *meaning* to a query, even when they don't share any exact keywords. Compare the embedding of a search query against the embeddings of a set of documents, and the nearest ones are your best candidates — this is the foundation of what's usually called semantic search, and it comes back later in this track as the basis for retrieval.

## What the widget simplifies

Real embedding spaces used by production models typically have hundreds to thousands of dimensions — far more than can be drawn on a page. The widget below places about two dozen words on a hand-arranged 2D map instead, purely so the core relationship (closer = more related) is visible at a glance. It is illustrative, not the output of a real model.

## Common mistakes

- Treating embedding "similarity" as a precise, universally comparable score rather than a useful approximation.
- Assuming analogies like the king/queen example work perfectly for every word pair — they often don't.
- Forgetting that a 2D picture is always a drastic simplification of a much higher-dimensional reality.
