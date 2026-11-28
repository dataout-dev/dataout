Ask a large language model "what's the capital of France?" and it answers "Paris" instantly. It feels like the model looked that up somewhere. It didn't. Understanding what actually happened in that instant is the single most useful mental model for everything else in this tier — and for knowing when to trust these systems and when not to.

You will learn:

- what a language model actually computes at each step
- why generation happens one token at a time, feeding on its own output
- why a model can state a wrong fact with complete confidence
- what "training" means, at a level that doesn't require any math
- the key difference between an LLM and ordinary, deterministic software

## It's a next-token predictor, not a database

At every single step, a language model does one thing: given the text so far, it computes a probability for every possible next token — a rough guess at "given everything written up to this point, what's statistically likely to come next?" There is no lookup table of facts underneath, no database being queried, no search engine running in the background. "Paris" comes out because, across an enormous amount of training text, "the capital of France is ___" was almost always followed by "Paris" — so the model learned to assign it a very high probability.

## Generation is autoregressive

A response isn't written all at once. The model produces one token, appends it to the context, then predicts the *next* token based on everything so far — including the token it just wrote. This loop repeats until the response is done. That's what "autoregressive" means: each new token is conditioned on everything before it, including the model's own prior output in this same response.

## Why hallucinations happen

Because nothing in that process checks the output against reality. The model is optimized to produce *plausible* continuations of text — and plausible is not the same thing as true. Most of the time, for well-covered facts, plausible and true line up closely, which is why models are often right. But there's no built-in verification step forcing that alignment, which is exactly why a model can state something confidently wrong with the same fluency as something confidently right.

## What "training" means

Training is the (very long, very automated) process of adjusting billions of internal numeric parameters — weights — so that the model's predicted next-token probabilities better match the patterns in a huge amount of real text. Nobody writes explicit rules like "after 'capital of France' output 'Paris'." The behavior emerges from this statistical fitting process across a vast amount of text.

## How this differs from ordinary software

A normal program follows exact, deterministic logic: ask it for the first 10 prime numbers and it computes them the same way, every time, guaranteed correct by the math itself. An LLM instead predicts a statistically likely continuation of text. For a well-known fact like a capital city, that usually lines up with the truth. For something more obscure, less-represented in training data, or logically intricate, "statistically likely" and "actually correct" can quietly part ways — with no error message telling you it happened.

## Common mistakes

- Treating a confident-sounding answer as a verified one — confidence and correctness are not the same signal here.
- Assuming the model is "looking something up" rather than predicting plausible text.
- Expecting the same reliability guarantees you'd get from a calculator or a database query.
