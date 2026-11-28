Every model has a limit on how much text it can consider at once. Hit that limit mid-conversation and something has to give — and knowing exactly what gives, and why, changes how you design anything built on top of one of these models.

You will learn:

- what a context window actually measures
- what happens to older content once a conversation grows past it
- why a bigger context window isn't automatically free
- why more room doesn't guarantee perfect use of everything inside it
- a common strategy for working with documents that don't fit

## The context window is a token budget

A model's context window is the maximum number of tokens it can consider in a single pass — and that budget is shared between everything: the system instructions, the full conversation history, any documents pasted in, and the model's own generated output. It's one shared pool, not separate allowances for each part.

## What happens when you run out

Once a conversation's token count exceeds the window, something has to be dropped to make room — typically the oldest turns, unless the application deliberately summarizes earlier content or selectively re-includes specific pieces of it. There's no silent, perfect memory beyond that limit; anything pushed out is, practically speaking, gone from what the model can see for that request.

## Bigger isn't automatically better

A model supporting a very large context window (hundreds of thousands of tokens) doesn't mean using all of it is free or instant. Every token in the window has to be processed, which generally means more cost and more latency the more of that budget actually gets used — "the model *can* take this much" and "you *should* always send this much" are different questions.

## Room is not the same as reliable use

Even within the window, models don't always weight every part of a long context equally well. Information buried in the middle of a very long document can get under-used compared to information at the very start or the very end — an effect sometimes described as "lost in the middle." A bigger window increases what *can* fit; it doesn't by itself guarantee the model will make equally good use of every part of it.

## When a document doesn't fit

If a source document is longer than the context window (or simply longer than you want to pay to process every time), a common strategy is to split it into smaller chunks and feed in only the chunk — or few chunks — most relevant to the current question, rather than the whole thing every time. That idea, picking the right small piece of a larger source, is the basic shape of retrieval, which this track returns to conceptually in a later tier.

## Common mistakes

- Assuming a large context window means the model will remember a whole, very long conversation perfectly.
- Treating "fits in the context window" as the same question as "costs the same regardless of how much is sent."
- Expecting information in the middle of a huge document to be used exactly as reliably as information at the edges.
