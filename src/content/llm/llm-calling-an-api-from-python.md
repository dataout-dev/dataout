This tier is a read-along, not a hands-on one: the code shown here illustrates what a real call to an LLM API actually looks like, but it isn't executed on this platform — it needs a real API key, a real network connection, and a real provider to run against. Read it the way you'd read a well-commented example in documentation.

You will learn:

- what a request body to an LLM API typically contains
- why the API key goes in a header, not the body
- the difference between a streaming and a non-streaming response
- why retry logic with backoff matters
- what a 429 response means and how to respond to it

## What's actually in the request

Calling an LLM API means sending an HTTP request with a few key pieces: the messages (the conversation so far), which model should handle it, and generation settings like temperature or a maximum output length. Something like this:

```
POST /v1/messages
Authorization: Bearer sk-...
Content-Type: application/json

{
  "model": "some-model-name",
  "messages": [{"role": "user", "content": "Summarize this in one sentence."}],
  "max_tokens": 200,
  "temperature": 0.3
}
```

The messages carry the content; everything else tells the API *how* to run it.

## Why the key lives in a header

The `Authorization` header is the conventional place for credentials across web APIs generally — not embedded in the request body alongside the actual content. Keeping it separate means it doesn't get mixed into logs, caches, or anything else that might capture the payload.

## Streaming vs. not

A non-streaming call waits for the model to finish generating, then returns the whole response at once. A streaming call instead sends tokens back incrementally as they're produced, letting an application display output progressively instead of showing nothing until the very end. Same eventual content, different delivery.

## Retries and backoff

Networked calls fail sometimes — a dropped connection, a momentary server hiccup, a rate limit. Treating every such failure as final makes an application needlessly fragile. A short delay and a retry (often with the delay growing a bit longer each time — "backoff") recovers from most of these transient failures without any user-visible impact.

## The 429 case specifically

A `429` status means the rate limit has been hit. The correct response is to back off and retry after a pause, not to immediately resend — hammering the API again right away just extends the rate-limited state instead of resolving it.

## Common mistakes

- Putting the API key in the request body instead of an authorization header.
- Treating every failed call as unrecoverable instead of retrying transient ones.
- Responding to a 429 by immediately retrying with no delay at all.
- Assuming streaming changes total generation time, rather than just when output starts appearing.
