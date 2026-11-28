const mcq = (c) => ({ kind: 'mcq', points: 10, ...c })

export const apiExam = [
  mcq({
    id: 'llm-api-exam-1',
    q: 'A production app calls an LLM API and occasionally gets back malformed JSON despite requesting a strict schema. What is the right response in code?',
    options: [
      'Trust the response blindly, since a schema was requested',
      'Wrap parsing in error handling, validate fields and types, and handle the failure gracefully (retry or fallback) rather than trusting the response blindly',
      'Stop requesting JSON entirely and only accept plain prose',
      'Immediately crash the application so the bug gets noticed',
    ],
    answer: 1,
    why: 'Requesting a schema reduces malformed output; it does not eliminate it. Defensive parsing and validation are what actually catch the rare cases that slip through.',
  }),
  mcq({
    id: 'llm-api-exam-2',
    q: 'An app\'s chat feature works fine for short conversations but starts erroring out with "context length exceeded" after dozens of turns. What is the most direct cause?',
    options: [
      'The API key has expired',
      'The full resent conversation history has grown past the model\'s context window, since every turn re-sends everything that came before it',
      'The model has a hidden daily message limit',
      'The user is typing too quickly',
    ],
    answer: 1,
    why: 'Every turn resends the whole history. Once that cumulative size exceeds the context window, the request fails — exactly the trade-off chat loops have to manage with trimming or summarization.',
  }),
  mcq({
    id: 'llm-api-exam-3',
    q: 'A rate-limited (429) response comes back mid-burst of requests. What is the appropriate client behavior?',
    options: [
      'Immediately re-send the same burst of requests again',
      'Back off and retry after a delay, rather than immediately re-sending the same burst',
      'Permanently stop calling the API for this user',
      'Switch to a different API key with no delay',
    ],
    answer: 1,
    why: 'A 429 is a "slow down" signal. Retrying instantly just extends the rate-limited state rather than resolving it.',
  }),
  mcq({
    id: 'llm-api-exam-4',
    q: 'A support bot needs to look up a customer\'s order status, which lives in a real database the model has no access to on its own. What capability lets the model trigger that lookup appropriately?',
    options: [
      'Increasing the model\'s temperature',
      'Function calling / tool use — giving the model a registered "look up order status" tool it can request, which the application then actually executes',
      'Asking the model to guess the order status',
      'Embedding the entire database into every prompt',
    ],
    answer: 1,
    why: 'This is exactly what tool use is for: letting the model request a real lookup it cannot perform itself, which the application code carries out on its behalf.',
  }),
  mcq({
    id: 'llm-api-exam-5',
    q: 'After a tool call executes and returns a result, what should happen with that result?',
    options: [
      'It is discarded — the conversation simply ends',
      'It gets sent back to the model as part of the ongoing conversation, so the model can incorporate it into a final answer or decide on a next action',
      'It is stored but never shown to the model',
      'The entire conversation restarts from the beginning',
    ],
    answer: 1,
    why: 'Tool use is a loop: the result becomes part of what the model sees next, which is what lets it actually use real data in its eventual response.',
  }),
  mcq({
    id: 'llm-api-exam-6',
    q: 'Why might blindly executing a tool call\'s arguments straight from the model\'s output, with zero validation, be a bad idea?',
    options: [
      'Tool-call arguments are always perfectly formed, so this is never actually a risk',
      'The arguments are still probabilistic model output and could be malformed, unexpected, or even unsafe in effect, so unchecked execution risks a real, incorrect action',
      'Validation would make the tool call impossible to execute at all',
      'This is only a concern for text-generation tasks, never for tool calls',
    ],
    answer: 1,
    why: 'A tool call is still model output, with all the same "usually right, not always right" caveats — except now the consequence of being wrong is a real executed action.',
  }),
  mcq({
    id: 'llm-api-exam-7',
    q: 'A team wants to cut costs on a feature that classifies incoming support tickets into 5 simple categories. What is a sensible lever to pull?',
    options: [
      'Use a smaller, cheaper model for this simple subtask instead of the most capable model available, since the task does not need that much capability',
      'Always use the most powerful available model for every task regardless of difficulty',
      'Increase the temperature to make classification faster',
      'Remove all rate limiting from the application',
    ],
    answer: 0,
    why: 'Matching model size to task difficulty is a standard cost lever — a simple classification task rarely needs the most expensive model to do it well.',
  }),
  mcq({
    id: 'llm-api-exam-8',
    q: 'A user complains that a chat feature "feels slow" even though the total response time has not changed. What UX-level fix directly addresses this?',
    options: [
      'Lower the temperature setting',
      'Switch to streaming the response so the user sees output appear incrementally instead of waiting for the full response, improving perceived latency',
      'Increase the context window size',
      'Switch to a non-streaming response format',
    ],
    answer: 1,
    why: 'Streaming changes when the user sees something, not how long total generation takes — that is precisely the lever for a "feels slow" complaint like this one.',
  }),
  mcq({
    id: 'llm-api-exam-9',
    q: 'Why does caching repeated or near-identical prompts help both cost and latency at once?',
    options: [
      'A cached response skips the actual model call entirely for a repeat request, saving both the token cost and the wait time a fresh call would have required',
      'Caching only helps latency, never cost',
      'Caching only helps cost, never latency',
      'Caching has no measurable effect on either',
    ],
    answer: 0,
    why: 'Skipping a redundant model call entirely means paying nothing and waiting nothing for that repeat request — both benefits come from the same mechanism.',
  }),
  mcq({
    id: 'llm-api-exam-10',
    q: 'An app resends an ever-growing chat history on every turn with no trimming. Besides eventually hitting the context window limit, what is the other practical downside well before that happens?',
    options: [
      'There is no other downside — only the final context-limit failure matters',
      'Every turn costs more than necessary, since all of that resent history counts as billed input tokens each time, even parts no longer relevant to the current question',
      'The model becomes less accurate the longer the conversation runs',
      'Old messages automatically get corrupted after enough turns',
    ],
    answer: 1,
    why: 'Cost accrues on every single call based on total tokens sent — an unnecessarily long, untrimmed history is a real, growing expense long before it ever hits a hard limit.',
  }),
]
