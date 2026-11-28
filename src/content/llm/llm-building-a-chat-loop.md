A "conversation" with a model feels continuous from the outside. From the model's side, it isn't — there's no memory between calls at all. Everything that feels like continuity is the application quietly resending the whole history, every single time.

You will learn:

- what gets resent on every single call in a chat loop
- why the model has no memory of its own between calls
- why long conversations eventually need trimming
- the typical shape of the "messages" a chat loop tracks
- why resending history is both necessary and a real cost

## No memory, by default

Each API call is independent and stateless from the model's point of view. Nothing persists on the provider's servers tying one call to the next unless the application does that work itself — by resending the prior messages as part of the new request.

```
messages = [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "What's the capital of France?"},
    {"role": "assistant", "content": "Paris."},
    {"role": "user", "content": "And its population?"},
]
# every one of these gets sent again, on every single turn
```

That fourth message only makes sense to the model because the first three came along with it — without them, "its population" has no "it" to refer to.

## Growth has a limit

As a conversation goes on, this resent history grows. Eventually it runs into the context window limit covered in Tier 1 — and well before that, it simply costs more on every turn, since all of that history counts as billed input tokens each time. A long-running chat feature typically needs a strategy for this: trimming the oldest turns, summarizing them, or re-including only what's still relevant.

## The shape of the messages list

Most chat-style APIs expect a list of role-tagged entries, in order — system, user, assistant — representing the conversation so far. That same list is what gets appended to after every turn, and (eventually) what gets trimmed from the front as the conversation grows.

## Necessary and costly, for the same reason

Resending the full history is necessary because it's the only way the model can be aware of anything said earlier. It's also a real cost consideration for exactly the same reason — every token of that history is processed, and billed, again on every single call.

## Common mistakes

- Assuming the model remembers earlier turns without them being resent.
- Letting a chat history grow forever with no trimming or summarization strategy.
- Forgetting that every resent token is a cost on every single turn, not just a one-time cost.
- Dropping the system message when trimming history, losing the conversation's original setup.
