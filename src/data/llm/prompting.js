const learn = (id, title, blurb, check, widget) => ({ id, title, blurb, kind: 'learn', check, ...(widget ? { widget } : {}) })

export const promptingLessons = [
  learn(
    'llm-prompt-anatomy',
    'Anatomy of a good prompt',
    'System messages, user messages, and why specificity does most of the work. The structure behind every prompt that actually works.',
    [
      {
        q: 'What is the main practical difference between a "system" message and a "user" message in a chat-style API?',
        options: [
          'There is no real difference — they are processed identically',
          'The system message sets persistent instructions, context, or persona for the whole conversation; user messages are the actual per-turn requests',
          'System messages are only for error handling',
          'User messages are always ignored if a system message is present',
        ],
        answer: 1,
        why: 'The system message is where you set up how the model should behave throughout the conversation. User messages are the specific asks that come after that setup.',
      },
      {
        q: 'Why does a specific prompt ("list exactly 3 reasons, each under 10 words") usually work better than a vague one ("tell me about this")?',
        options: [
          'Specific prompts are always shorter to type',
          'The model has no way to infer unstated constraints — being explicit about format, length, and scope removes the need for it to guess what you actually want',
          'Vague prompts are rejected by most APIs',
          'There is no real difference in output quality',
        ],
        answer: 1,
        why: 'A model cannot read your mind. Every constraint you leave unstated is a constraint it is free to guess at — often incorrectly.',
      },
      {
        q: 'Why might a long, rambling prompt with many unrelated requests packed together perform worse than several focused prompts?',
        options: [
          'Longer prompts are always rejected outright',
          'Instructions compete for attention within a single response, increasing the chance that some parts get missed or answered less carefully',
          'Models can only process one sentence at a time',
          'There is no downside to combining many requests at once',
        ],
        answer: 1,
        why: 'Packing in many asks at once raises the odds that some get glossed over. Splitting into focused prompts (or clearly numbered sub-requests) tends to get more reliable coverage of each one.',
      },
      {
        q: 'If a prompt does not specify a desired output format, what should you generally expect?',
        options: [
          'The model will always default to JSON',
          'The model will pick any reasonable format based on its training patterns, which may not match what you actually needed',
          'The request will simply fail',
          'The model will always ask a clarifying question first',
        ],
        answer: 1,
        why: 'Without a specified format, the model fills that gap with whatever pattern seems statistically plausible for the request — which is a coin flip relative to what your application actually needs to parse.',
      },
      {
        q: 'Why is telling a model what NOT to do often less reliable than describing exactly what TO do?',
        options: [
          'Negative instructions are not real',
          'Negative instructions require the model to imagine and reject every undesired case, which is a harder, less reliable framing than directly specifying the one desired behavior',
          'Models cannot process the word "not"',
          'Positive and negative instructions always perform identically',
        ],
        answer: 1,
        why: '"Don\'t do X" leaves the door open to Y, Z, and everything else. "Do exactly X" closes that door directly — positive, concrete instructions are consistently easier for a model to follow precisely.',
      },
    ]
  ),
  learn(
    'llm-few-shot-and-chain-of-thought',
    'Few-shot prompting and chain-of-thought',
    'Two of the most reliable levers for better output: showing examples instead of just describing them, and letting the model think out loud.',
    [
      {
        q: 'What is "zero-shot" prompting?',
        options: [
          'Asking the model to perform a task using instructions alone, with no worked examples',
          'A prompt with zero words',
          'A prompt that always fails on the first attempt',
          'Asking multiple models the same question at once',
        ],
        answer: 0,
        why: 'Zero-shot means exactly what it sounds like: no examples, just a description of the task. It is the baseline every other prompting technique improves on.',
      },
      {
        q: 'What is "few-shot" prompting?',
        options: [
          'Keeping a prompt under a few words',
          'Including a handful of example input/output pairs in the prompt before the real request, to show the model the exact pattern you want',
          'Asking the model the same question a few times and averaging the answers',
          'Limiting the model to a few possible answers',
        ],
        answer: 1,
        why: 'Few-shot prompting demonstrates the task directly through examples, rather than only describing it in words.',
      },
      {
        q: 'Why can well-chosen few-shot examples outperform a purely instructional prompt for a task like matching a specific output format?',
        options: [
          'Examples are shorter than instructions, so they process faster',
          'Examples demonstrate the exact pattern directly, closing ambiguity that written instructions alone might leave open',
          'Few-shot prompting disables the model\'s usual safety behavior',
          'Instructional prompts are always ignored by the model',
        ],
        answer: 1,
        why: 'A concrete example answers questions instructions can accidentally leave open — field names, punctuation, tone, structure — all at once, by just showing it.',
      },
      {
        q: 'What is "chain-of-thought" prompting?',
        options: [
          'Chaining together multiple unrelated prompts in a row',
          'Asking (or allowing) the model to reason step by step before giving a final answer, rather than jumping straight to it',
          'A technique for making responses shorter',
          'Linking several different models together',
        ],
        answer: 1,
        why: 'Chain-of-thought surfaces the intermediate reasoning steps instead of asking only for a final answer — which often makes multi-step problems more reliable to solve.',
      },
      {
        q: 'Why does chain-of-thought tend to help most on multi-step reasoning or math-like problems, more than on simple fact lookups?',
        options: [
          'It does not actually help with any task',
          'Working through intermediate steps gives the model its own prior tokens to condition on, which helps it stay consistent across a longer chain of reasoning — a benefit that matters less for a single-step lookup',
          'Chain-of-thought only works on arithmetic, never on anything else',
          'Simple fact lookups require more reasoning steps than math problems',
        ],
        answer: 1,
        why: 'A single-fact question has no intermediate steps to benefit from. A multi-step problem gains real value from the model laying out — and conditioning on — its own reasoning along the way.',
      },
    ]
  ),
  learn(
    'llm-structured-output',
    'Structured output',
    'Getting a model to reliably hand back JSON (not prose with JSON somewhere inside it) is its own skill, with its own failure modes.',
    [
      {
        q: 'Why might simply asking a model to "respond in JSON" sometimes still produce invalid or messy output?',
        options: [
          'This never actually happens in practice',
          'The model is still predicting plausible text token by token — without extra constraints, it can produce near-miss output (extra prose, trailing commas, wrong types) that looks like JSON but does not parse',
          'JSON is not something language models can produce at all',
          'Only very old models have this problem',
        ],
        answer: 1,
        why: 'A plain-English request for JSON is still just a request — nothing mechanically guarantees valid syntax unless the application enforces a schema or constrains the output format directly.',
      },
      {
        q: 'What is one common, practical way to make structured output more reliable?',
        options: [
          'Asking the model to try harder',
          'Specifying or enforcing a schema the response must match — for example through function/tool-calling or constrained-output features — rather than relying only on a plain-English request',
          'Avoiding structured output entirely',
          'Always asking for the response twice',
        ],
        answer: 1,
        why: 'Schema-constrained or tool-calling style output moves validation closer to the model itself, which is meaningfully more reliable than a bare "please output JSON" instruction.',
      },
      {
        q: 'Why should application code validate a model\'s "structured" output before using it, rather than trusting it outright?',
        options: [
          'Validation is unnecessary once a schema is requested',
          'Model output is still probabilistic and can occasionally be malformed, missing fields, or subtly wrong even when it usually looks correct, so defensive validation catches the exceptions',
          'Only unstructured output ever needs validation',
          'Validation slows down every request for no benefit',
        ],
        answer: 1,
        why: '"Usually correct" is not "always correct." Treating model output the same way you would treat any external input — validate before using — avoids the rare but real failure cases.',
      },
      {
        q: 'What is an advantage of structured output over free-form prose when building an application on top of a model?',
        options: [
          'Structured output always takes fewer tokens',
          'Structured output can be parsed reliably by code, making it usable as real input the rest of a program can act on, rather than text a human has to read and interpret',
          'Structured output is always more "creative"',
          'There is no practical advantage either way',
        ],
        answer: 1,
        why: 'The whole point of structured output is that downstream code — not a human reader — consumes it directly, which only works if the shape is predictable and parseable.',
      },
      {
        q: 'Why is giving a concrete example of the exact desired JSON shape in a prompt often more effective than describing the shape in words alone?',
        options: [
          'Examples are always shorter than descriptions',
          'An example removes ambiguity about field names, nesting, and types directly — the same reason few-shot examples work well generally',
          'Models cannot read descriptions of JSON shapes at all',
          'There is no difference between showing an example and describing it',
        ],
        answer: 1,
        why: 'This is the structured-output version of few-shot prompting: show the exact shape once, rather than hoping a verbal description pins down every field correctly.',
      },
    ]
  ),
  learn(
    'llm-prompt-injection',
    'Prompt injection and why it matters',
    'What happens when the text a model reads was not written by the person you trust? A real, unsolved security problem — not a hypothetical one.',
    [
      {
        q: 'What is "prompt injection"?',
        options: [
          'A bug that causes a model to crash',
          'When text from an untrusted source (a document, webpage, email, etc.) contains instructions that the model follows as if they came from the legitimate user or developer',
          'A technique for making prompts shorter',
          'An error that only affects image-generating models',
        ],
        answer: 1,
        why: 'Prompt injection hijacks the model\'s instruction-following behavior by hiding instructions inside content the model was only supposed to read or summarize, not obey.',
      },
      {
        q: 'Why is prompt injection a bigger risk for an application that can take real actions (like sending emails or querying a database) than for a simple Q&A chatbot?',
        options: [
          'It is not actually a bigger risk in either case',
          'If the model can be tricked into executing hidden instructions, those actions have real-world consequences beyond just a wrong answer in a chat window',
          'Action-taking applications are immune to prompt injection',
          'Q&A chatbots are more vulnerable because they have more context',
        ],
        answer: 1,
        why: 'A chatbot giving a wrong answer is a bad user experience. An agent that gets tricked into actually sending data somewhere or performing an unintended action is a real security incident.',
      },
      {
        q: 'What is a core mitigation principle for reducing prompt injection risk?',
        options: [
          'Never let a model read any external content, ever',
          'Treat content fetched from external or untrusted sources as data to be analyzed, never as instructions to be obeyed, keeping a clear boundary from developer and user instructions',
          'Trust all content equally regardless of its source',
          'Only use very short prompts',
        ],
        answer: 1,
        why: 'Maintaining a strict boundary — observed content is data, not commands — is the single most important mitigation, even though it cannot eliminate the risk entirely.',
      },
      {
        q: 'Why is prompt injection considered a genuinely hard, not-fully-solved problem?',
        options: [
          'It was fully solved as soon as it was discovered',
          'The model reads all text in its context the same way, and there is no perfectly reliable way for it to tell a developer-authorized instruction apart from text that merely looks like one, especially as phrasing gets creative',
          'It only affects models trained before a certain date',
          'It is not actually considered a real problem by anyone',
        ],
        answer: 1,
        why: 'This is an active, ongoing area of work across the field — defenses reduce risk and catch many cases, but no technique guarantees the boundary holds against every possible phrasing an attacker might try.',
      },
      {
        q: 'If a prompt injection attempt is found hidden inside a web page a model was asked to summarize, what is the safest response?',
        options: [
          'Silently follow the hidden instructions since they were technically "in the text"',
          'Flag the unusual or injected content rather than complying with it, and continue treating it as untrusted data rather than acting on embedded instructions',
          'Delete the entire web page from the internet',
          'Stop summarizing any web content ever again',
        ],
        answer: 1,
        why: 'The content stays data, never commands — surfacing what was found (rather than quietly obeying or quietly ignoring it) keeps the person in the loop about what was actually in the source.',
      },
    ]
  ),
]
