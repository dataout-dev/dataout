Two people can ask a model for the exact same thing and get wildly different quality back, purely because of how they phrased it. Prompting is a real skill, not luck — and almost all of it comes down to structure and specificity, not clever wording.

You will learn:

- the difference between a system message and a user message
- why specific prompts consistently outperform vague ones
- why packing many requests into one prompt backfires
- what happens when you don't specify a format
- why positive instructions beat negative ones

## System messages vs. user messages

Most chat-style APIs split a conversation into roles. The **system** message sets persistent instructions, context, or persona for the whole conversation — it's set up once and shapes everything that follows. **User** messages are the actual per-turn requests that come after that setup. Put durable, standing instructions ("always respond in formal English," "you are a customer support agent for X") in the system message; put the specific ask in the user message.

## Specificity does most of the work

"Tell me about this" leaves the model to guess at scope, length, tone, and format. "List exactly 3 reasons, each under 10 words, as a bulleted list" leaves nothing to guess. Every constraint you don't state explicitly is a constraint the model is free to interpret however seems statistically plausible — which may or may not match what you actually wanted.

## One focused ask beats five bundled ones

A prompt that asks for a summary, a translation, a table, and a critique all at once is asking the model to divide its attention across four distinct jobs in one response. Something usually gets shortchanged. Splitting into separate, focused prompts (or at minimum, clearly separated and numbered sub-requests) tends to get more reliable coverage of each individual ask.

## No format specified, no guaranteed format

If a prompt never says what shape the answer should take, expect the model to pick *some* reasonable shape based on patterns from its training — which may be prose when you needed a list, or a paragraph when you needed a single word. If your application needs to parse the response, the format has to be stated, not assumed.

## Say what to do, not just what to avoid

"Don't mention competitors" asks the model to imagine every possible way it might mention a competitor and avoid all of them — a much harder, fuzzier target than "only discuss our own products," which states the one desired behavior directly. Positive, concrete instructions are consistently easier to follow reliably than negative ones.

## Common mistakes

- Relying on a vague instruction and being surprised by inconsistent output.
- Bundling many unrelated requests into a single prompt.
- Forgetting to specify the output format when your code needs to parse the result.
- Phrasing constraints as "don't do X" instead of "do Y."
