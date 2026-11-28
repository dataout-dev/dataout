Everything in this tier has been about getting an LLM API to do what you want. This lesson is about what it costs to do it — and the handful of practical levers that control both the bill and how fast a response actually feels.

You will learn:

- what an API call's cost actually scales with
- why streaming can feel faster even without being faster
- when a smaller, cheaper model is the right call
- how caching saves both cost and time at once
- why unnecessarily long context has a real cost, even for a short answer

## Cost scales with tokens, both directions

An LLM API call's cost is driven by tokens — the ones sent in, and the ones generated back out. A short question that triggers a long answer costs differently than a long question that triggers a short one; neither side is free just because the other is small.

## Streaming changes *when*, not *how much*

Streaming doesn't make a model generate faster overall — the total generation time can be identical to a non-streaming call. What changes is when the user sees the first piece of output: immediately, as tokens arrive, instead of only once the entire response is complete. That's a real, felt difference in responsiveness even when the underlying timing is the same.

## Not every task needs the biggest model

A task like sorting support tickets into five simple categories rarely needs the most capable (and most expensive) model available. Matching model size to task difficulty — a smaller, cheaper, faster model for simple subtasks, a larger one reserved for the genuinely hard ones — is a standard, practical way to control cost without sacrificing quality where it actually matters.

## Caching: free and instant, for repeats

If the same request (or one close enough) has already been answered, serving that cached result skips the model call entirely — no tokens billed, no generation time spent, for a response that's already sitting there. This is one of the few optimizations that improves cost and latency simultaneously, for the same reason.

## Long context costs, even for short answers

Resending unnecessary context — stale history, irrelevant documents, padding that doesn't help the current question — costs real money on the input side, regardless of how short the eventual answer turns out to be. Input tokens are billed the same as output tokens; trimming what actually needs to be sent is a cost lever independent of anything about the response itself.

## Common mistakes

- Assuming only output length affects cost, ignoring input size.
- Expecting streaming to reduce total generation time, rather than just improve perceived speed.
- Using the most capable model for every subtask regardless of how simple it is.
- Letting unnecessary context accumulate in a request "just in case."
