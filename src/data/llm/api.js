const learn = (id, title, blurb, check, widget) => ({ id, title, blurb, kind: 'learn', check, ...(widget ? { widget } : {}) })

export const apiLessons = [
  learn(
    'llm-calling-an-api-from-python',
    'Calling an API from Python',
    'Read-along: what a real request to an LLM API actually looks like — the body, the headers, streaming, retries, and rate limits.',
    [
      {
        q: 'When calling an LLM API, what does the request body typically need to include beyond the prompt or messages?',
        options: [
          'Nothing else — just the raw text to continue',
          'Parameters like which model to use and sampling settings (temperature, max tokens, etc.) — the API needs to know what to run and how to configure it',
          'The user\'s full browsing history',
          'A pre-computed answer for the model to verify',
        ],
        answer: 1,
        why: 'The messages are the content, but the API also needs to know which model should handle the request and how it should be configured — those settings travel alongside the prompt in the same request.',
      },
      {
        q: 'Why do most LLM APIs require an API key sent in a request header, rather than embedded in the request body?',
        options: [
          'Headers are faster to process than bodies',
          'It is the standard place for authentication, kept separate from the payload itself — a more conventional and safer location for credentials',
          'Request bodies cannot contain any text data',
          'API keys are never required for LLM APIs',
        ],
        answer: 1,
        why: 'Authorization headers are the common convention across web APIs generally — keeping credentials out of the payload keeps them out of logs, caches, or anything else that might capture the body.',
      },
      {
        q: 'What is the practical difference between a streaming and a non-streaming API response?',
        options: [
          'Streaming responses are always shorter',
          'Streaming sends tokens incrementally as they are generated so the client can display output progressively; non-streaming waits for the full response before returning anything',
          'Non-streaming responses are more accurate',
          'There is no real difference between the two',
        ],
        answer: 1,
        why: 'Streaming is about delivery, not content — the same final text either arrives all at once at the end, or piece by piece as it is produced.',
      },
      {
        q: 'Why should application code implement retry logic with backoff for LLM API calls?',
        options: [
          'Retries are never necessary for API calls',
          'Calls can transiently fail (network hiccups, rate limits, temporary server errors), and a brief wait-then-retry often succeeds — failing immediately makes the application needlessly fragile',
          'Backoff logic makes requests arrive faster',
          'Retrying is required by law for API providers',
        ],
        answer: 1,
        why: 'Transient failures are common enough in any networked system that treating every single failure as final makes an application brittle for no good reason.',
      },
      {
        q: 'What does a 429 status code from an LLM API typically indicate, and what should an application generally do in response?',
        options: [
          'The request succeeded; 429 means "created"',
          'The rate limit has been exceeded; the application should back off and retry after a delay, not immediately hammer the API again',
          'The API key has expired permanently',
          'The model does not support the requested feature',
        ],
        answer: 1,
        why: '429 ("Too Many Requests") is a signal to slow down, not to immediately resend — retrying right away just extends the rate-limited state.',
      },
    ]
  ),
  learn(
    'llm-parsing-structured-responses',
    'Parsing structured responses',
    'Tier 2 covered asking for structured output. This is the other half: what the calling code needs to do once that response actually arrives.',
    [
      {
        q: 'After calling an LLM API and getting back a response meant to contain JSON, what should application code do before using any field from it?',
        options: [
          'Use it directly with no checks, since the model was told to return JSON',
          'Parse it defensively (inside error handling) and validate the expected fields are present and correctly typed, rather than assuming it always matches exactly',
          'Convert it to a string and never parse it at all',
          'Re-send the exact same request a second time just in case',
        ],
        answer: 1,
        why: 'The model was *asked* for a shape — that is a request, not a guarantee. Defensive parsing is what catches the rare cases where the response does not quite match.',
      },
      {
        q: 'Why might code that reaches directly into a nested structure (several levels of fields) without any checks be risky?',
        options: [
          'Nested structures are not supported in Python',
          'If any expected key is missing or the structure differs even slightly from what was assumed, this throws an uncaught exception — real model output can occasionally deviate from the expected shape',
          'This is never risky as long as the prompt requested JSON',
          'Nested access is always slower than flat access',
        ],
        answer: 1,
        why: 'Every level of nested access is another assumption that could be wrong. One missing key anywhere in the chain crashes the whole lookup if there is no handling for it.',
      },
      {
        q: 'What is a reasonable way to handle an optional field that a schema says can be absent?',
        options: [
          'Assume it is always present and access it directly',
          'Use a safe default or fallback value when it is missing, instead of assuming it always arrives',
          'Reject the entire response whenever any optional field is absent',
          'Optional fields do not need any special handling',
        ],
        answer: 1,
        why: 'An optional field being absent is expected, normal behavior — code that handles it with a sane default is more robust than code that assumes every field always shows up.',
      },
      {
        q: 'Why is it useful to log or capture the raw response when structured parsing fails?',
        options: [
          'It is not useful — a generic error message is always enough',
          'It gives visibility into exactly what the model returned, so the failure can actually be diagnosed, rather than only knowing that parsing failed with no context',
          'Logging raw responses is required by every LLM provider\'s terms of service',
          'It automatically fixes the malformed response',
        ],
        answer: 1,
        why: 'A bare "parsing failed" tells you nothing about *why*. Capturing the actual text that caused the failure is what makes the problem debuggable.',
      },
      {
        q: 'If a model\'s response includes a string "42" where a number was expected, what is the safest way to use it downstream?',
        options: [
          'Use it exactly as a string in arithmetic and hope it works',
          'Explicitly convert and validate the type before using it in numeric operations, rather than assuming it already arrived as the right type',
          'Reject the entire conversation and start over',
          'Ignore the field entirely',
        ],
        answer: 1,
        why: 'Model output, even when "structured," is still generated text — explicit type conversion and validation is what protects downstream code from a string where a number was expected.',
      },
    ]
  ),
  learn(
    'llm-building-a-chat-loop',
    'Building a chat loop',
    'A model has no memory between calls. Everything a "conversation" feels like is really the application resending the whole history, every single time.',
    [
      {
        q: 'In a basic chat loop, what does the application need to resend on every single API call?',
        options: [
          'Nothing — the model remembers the conversation on its own',
          'The entire conversation history so far (all prior user and assistant messages), since the model holds no memory between separate API calls',
          'Only the very first message ever sent',
          'A summary written by a different model',
        ],
        answer: 1,
        why: 'Each call is independent from the model\'s point of view — the only way it "remembers" earlier turns is if the application includes them again in the current request.',
      },
      {
        q: 'Why does the model have no memory of earlier turns in a conversation unless the application sends them again?',
        options: [
          'Models are incapable of using any context at all',
          'Each API call is independent and stateless from the model\'s point of view — nothing persists on the server between calls unless the application re-includes the prior messages itself',
          'Memory is disabled only for free-tier API usage',
          'The model forgets on purpose for privacy reasons, but could remember if asked to',
        ],
        answer: 1,
        why: 'There is no hidden server-side memory tracking a specific conversation by default — the full context has to travel with every request for the model to have access to it.',
      },
      {
        q: 'As a chat conversation grows very long, why might an application need to trim or summarize older messages before sending?',
        options: [
          'Longer conversations are always rejected immediately',
          'The full history eventually exceeds the context window and/or becomes expensive to resend in full every single turn',
          'Models refuse to answer after exactly 10 messages',
          'There is never a reason to trim conversation history',
        ],
        answer: 1,
        why: 'This connects directly back to context windows: an ever-growing, never-trimmed history will eventually hit the token limit, and costs more on every single turn even before it does.',
      },
      {
        q: 'What is a typical shape for the "messages" a chat loop keeps track of?',
        options: [
          'A single long string with everything concatenated together with no structure',
          'A list of role-tagged entries (such as system, user, and assistant), in order, representing the conversation so far',
          'A spreadsheet of questions and answers',
          'A single boolean flag indicating whether the conversation is "done"',
        ],
        answer: 1,
        why: 'Role-tagged messages in order is the standard shape most chat-style APIs expect — it is also exactly what gets resent, appended to, and (eventually) trimmed.',
      },
      {
        q: 'Why is "sending the full conversation history every time" both necessary and a genuine cost consideration?',
        options: [
          'It is necessary for no real reason, and costs nothing extra',
          'It is necessary because the model has no other way to know what was said before; it is a cost consideration because every token in that resent history is billed and processed again on every single turn',
          'It is only a cost consideration for streaming responses',
          'It is necessary but has no cost impact at all',
        ],
        answer: 1,
        why: 'Both halves are true and connected: the lack of built-in memory is exactly why the history must be resent, and that same resending is exactly why longer conversations cost more per turn.',
      },
    ]
  ),
  learn(
    'llm-function-calling-and-tool-use',
    'Function calling and tool use',
    'How a model goes from "just generating text" to actually triggering a lookup, a calculation, or an action — without ever executing anything itself.',
    [
      {
        q: 'What is "function calling" (tool use) in the context of an LLM API?',
        options: [
          'The model directly running arbitrary code on its own servers',
          'A mechanism where the model can, instead of replying directly, indicate it wants to invoke a specific registered function or tool with arguments, which the application code then actually executes',
          'A way to call multiple different models at once',
          'A built-in calculator inside the model with no application involvement',
        ],
        answer: 1,
        why: 'The model only ever *decides* what to call and with what arguments. It never runs anything itself — that responsibility stays entirely with the surrounding application.',
      },
      {
        q: 'Who actually executes the requested function when a model "calls a tool"?',
        options: [
          'The model executes it internally',
          'The application code outside the model does the real execution; the model only decides what to call and with what arguments',
          'A separate, unrelated third-party service always handles it',
          'Nothing is ever actually executed — it is purely illustrative',
        ],
        answer: 1,
        why: 'This is the core mechanic: the model proposes a call, and the application is the one that decides whether and how to actually run it.',
      },
      {
        q: 'Why must an application validate the arguments a model provides for a tool call before executing it?',
        options: [
          'Validation is unnecessary since tool-call arguments are always perfectly formed',
          'The model\'s output is still probabilistic and can be malformed or wrong, so blindly executing whatever arguments it supplies without validation risks real, incorrect, or unsafe actions',
          'Validation would prevent the tool from ever being called',
          'Only the function\'s name needs checking, never its arguments',
        ],
        answer: 1,
        why: 'A tool call is still just model output — the same "usually right, not always right" caveat applies here as anywhere else, except now the consequence is a real action instead of a wrong sentence.',
      },
      {
        q: 'After a tool call executes, what typically happens next in the loop?',
        options: [
          'The conversation ends immediately with no further model involvement',
          'The result is sent back to the model as part of the conversation, and the model continues — possibly calling another tool, or producing a final answer using that result',
          'The result is discarded and never shown to the model',
          'The application restarts the entire conversation from scratch',
        ],
        answer: 1,
        why: 'Tool use is a loop, not a one-off: the function\'s result becomes part of the context the model sees next, letting it incorporate real data into its eventual answer.',
      },
      {
        q: 'Why is tool use a meaningfully different capability from just asking a model a question?',
        options: [
          'It is not actually different in any meaningful way',
          'It lets the model\'s output trigger real actions or external lookups beyond generating text, bridging language generation with actually doing something, within whatever bounds the application grants it',
          'Tool use disables the model\'s text-generation ability entirely',
          'Tool use only works for mathematical questions',
        ],
        answer: 1,
        why: 'Plain Q&A stays inside the chat window. Tool use is what lets a model-driven application look something up, calculate something precisely, or take an action in the world.',
      },
    ]
  ),
  learn(
    'llm-cost-and-latency-tradeoffs',
    'Cost and latency trade-offs',
    'The practical engineering side of building with LLM APIs: what actually drives the bill, and what actually drives how fast a response feels.',
    [
      {
        q: 'What two things does an LLM API call\'s cost typically scale with?',
        options: [
          'The time of day the request is made',
          'The number of input tokens sent and the number of output tokens generated',
          'The number of words in the system prompt only',
          'Cost is always a flat fee regardless of request size',
        ],
        answer: 1,
        why: 'Both sides of a request count: the tokens you send in, and the tokens the model generates back — neither one is free just because the other is small.',
      },
      {
        q: 'Why might streaming a response improve perceived latency even if the total time to generate the full response is the same?',
        options: [
          'Streaming actually makes generation finish faster in total',
          'The user starts seeing output immediately as tokens arrive, rather than waiting for the entire response before seeing anything',
          'Streaming responses use a different, faster model automatically',
          'There is no perceived difference between streaming and non-streaming',
        ],
        answer: 1,
        why: 'Total generation time can be identical — what changes is when the user starts seeing *something*, which is a real, meaningful difference in how fast a response feels.',
      },
      {
        q: 'Why might an application deliberately use a smaller, cheaper, faster model for some subtasks and a larger model only for the genuinely hard ones?',
        options: [
          'Smaller models are always more accurate',
          'It reduces cost and latency overall, since not every subtask needs the full capability (and cost) of the most powerful model available',
          'Mixing model sizes is not actually possible in practice',
          'Larger models are always cheaper to run than smaller ones',
        ],
        answer: 1,
        why: 'Matching model size to task difficulty is a common, practical optimization — paying for maximum capability on every single subtask, including the easy ones, is usually wasted spend.',
      },
      {
        q: 'What is a practical benefit of caching repeated or near-identical prompts and responses?',
        options: [
          'Caching has no real benefit for LLM applications',
          'It avoids paying for and waiting on a fresh model call when the same, or a sufficiently similar, request has already been answered',
          'Caching makes the model more accurate on new, unseen requests',
          'Caching is required by every LLM provider\'s terms of service',
        ],
        answer: 1,
        why: 'If the same question (or close enough) has already been answered, serving the cached result is both instant and free compared to calling the model again from scratch.',
      },
      {
        q: 'Why does sending unnecessarily long context (such as irrelevant re-sent history) have a real cost impact, even if the final answer is short?',
        options: [
          'It does not have any cost impact as long as the answer itself is short',
          'Input tokens are billed and counted too, not just output tokens, so an unnecessarily long prompt costs more regardless of how short the response ends up being',
          'Only the very first message in a conversation is ever billed',
          'Cost is based purely on wall-clock time, not token count',
        ],
        answer: 1,
        why: 'Cost is tied to tokens on both sides of the exchange — padding the input with irrelevant history costs real money even if the eventual output is a single short sentence.',
      },
    ]
  ),
]
