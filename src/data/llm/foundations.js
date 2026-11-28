const learn = (id, title, blurb, check, widget) => ({ id, title, blurb, kind: 'learn', check, ...(widget ? { widget } : {}) })

export const foundationsLessons = [
  learn(
    'llm-what-is-a-language-model',
    'What a language model actually does',
    'Before tokens or embeddings: what problem is a language model solving, and how is it different from a database or a search engine?',
    [
      {
        q: 'At each step, what does a large language model fundamentally compute?',
        options: [
          'It looks up the answer in a database of pre-written facts',
          'A probability distribution over what token is likely to come next, given everything before it',
          'It runs a live web search and summarizes the results',
          'It retrieves the closest pre-written response from a lookup table',
        ],
        answer: 1,
        why: 'An LLM is, at its core, a next-token predictor. Every response it produces is built one token at a time from that probability distribution — there is no lookup table or database underneath.',
      },
      {
        q: 'What does it mean for generation to be "autoregressive"?',
        options: [
          'The model writes the whole answer at once, then edits it',
          'Each new token is produced one at a time, conditioned on all the tokens that came before it — including ones the model itself just generated',
          'The model regresses toward the mean of its training data',
          'The model automatically corrects its own grammar after writing',
        ],
        answer: 1,
        why: 'Autoregressive generation means the model feeds its own output back in as part of the context for the next token. That is also why generation happens token by token rather than in one shot.',
      },
      {
        q: 'Why can an LLM state a wrong fact with total confidence?',
        options: [
          'It deliberately lies when it does not know an answer',
          'It is producing statistically plausible text based on patterns in training data, not querying a verified fact store — nothing forces the output to be true',
          'This only happens with very old or poorly trained models',
          'It always double-checks facts before answering, so this is rare',
        ],
        answer: 1,
        why: 'There is no built-in fact-checking step. The model is optimized to produce plausible-sounding continuations, and "plausible" and "true" are not the same thing — this is exactly what gets called a hallucination.',
      },
      {
        q: 'At a high level, what does "training" a language model mean?',
        options: [
          'Manually writing rules for every possible sentence',
          'Adjusting billions of internal numeric parameters so the model\'s predicted next-token probabilities better match the patterns in huge amounts of real text',
          'Loading a fixed dictionary of question-answer pairs',
          'Recording every website the model will later quote from',
        ],
        answer: 1,
        why: 'Training is a long, automated process of nudging parameters (weights) so the model gets better at the one task it is scored on during training: predicting the next token.',
      },
      {
        q: '"Write a program to list the first 10 prime numbers" and "ask an LLM for the first 10 prime numbers" are different in what key way?',
        options: [
          'There is no real difference between the two approaches',
          'A normal program follows exact, deterministic logic every time; an LLM predicts a statistically likely continuation of text, which is usually correct for well-known facts but is not logically guaranteed the way direct computation is',
          'LLMs are always more accurate than hand-written code',
          'Programs cannot solve math problems at all',
        ],
        answer: 1,
        why: 'This is the central mental model for the whole track: an LLM is a very good pattern-continuer, not a calculator or a verified knowledge base, even when it gets things right most of the time.',
      },
    ]
  ),
  learn(
    'llm-tokens-and-tokenization',
    'Tokens and tokenization',
    'Models do not read words — they read tokens. See how a sentence actually gets chopped up before it ever reaches the model.',
    [
      {
        q: 'What is a "token", as an LLM sees it?',
        options: [
          'Always exactly one whole word',
          'A chunk of text — which might be a whole word, part of a word, or a punctuation mark — that the model treats as one unit',
          'A single character, always',
          'A full sentence',
        ],
        answer: 1,
        why: 'Tokens do not line up neatly with words. Common short words are often a single token; longer or rarer words frequently get split into two or more token pieces.',
      },
      {
        q: 'Why don\'t tokenizers simply split text on whitespace into whole words?',
        options: [
          'Whitespace splitting is actually what they do',
          'A fixed-size vocabulary could never hold every possible whole word, including rare ones and ones never seen before — splitting into smaller, reusable pieces lets any word be built out of a manageable set of chunks',
          'Whitespace characters are too expensive to process',
          'Because every language removes spaces before processing',
        ],
        answer: 1,
        why: 'A model has a fixed vocabulary size (tens of thousands of entries). Breaking words into smaller, frequently-reused sub-pieces means even a word the model has never seen whole can still be represented.',
      },
      {
        q: 'Roughly how does English token count compare to word count for ordinary text?',
        options: [
          'Token count is always exactly equal to word count',
          'Token count is usually somewhat higher than word count — a common rule of thumb is about 4 characters per token',
          'Token count is always lower than word count',
          'There is no relationship at all',
        ],
        answer: 1,
        why: 'It is a loose rule of thumb, not a law, but "around 4 characters per token" is a widely used approximation for English — many whole words are 1 token, but longer ones add up quickly.',
      },
      {
        q: 'Why would a rare or made-up word (like an unusual brand name) typically cost more tokens than a common word like "the"?',
        options: [
          'Rare words are always rejected by the tokenizer',
          'Common words earn their own single-token slot because they appear constantly in training text; rare words fall back to being built from smaller, more generic sub-pieces',
          'Tokenizers only work on English dictionary words',
          'There is no difference — every word is always one token',
        ],
        answer: 1,
        why: 'Tokenizer vocabularies are built from how frequently chunks of text appear in training data. Frequent chunks (often whole common words) get a dedicated token; anything rarer gets built out of smaller pieces.',
      },
      {
        q: 'Why do LLM providers measure limits and pricing in tokens, rather than characters or words?',
        options: [
          'Tokens are just a marketing term with no technical meaning',
          'Tokens are the actual unit the model processes internally, so they are the natural unit for measuring how much work — and cost — a request involves',
          'Characters and words cannot be counted reliably',
          'It is purely a historical accident with no practical reason',
        ],
        answer: 1,
        why: 'Since the model literally operates on a sequence of tokens, context limits, processing cost, and billing are all naturally defined in tokens rather than in characters or words.',
      },
    ],
    'tokenizer-explorer'
  ),
  learn(
    'llm-embeddings-and-similarity',
    'Embeddings and similarity',
    'How does a model represent "meaning" as numbers? Explore a simplified map of word meanings and see which ones land close together.',
    [
      {
        q: 'What is an embedding?',
        options: [
          'A compressed image of a word',
          'A list of numbers (a vector) that represents a piece of text, positioned in a high-dimensional space based on its meaning',
          'A dictionary definition stored as plain text',
          'A hash used only for security purposes',
        ],
        answer: 1,
        why: 'An embedding turns text into coordinates. The exact numbers are not human-readable on their own, but their relative positions capture something real about meaning.',
      },
      {
        q: 'What does it mean for two embeddings to be "close together" in that space?',
        options: [
          'The two texts share no relationship at all',
          'The two pieces of text are semantically similar, or tend to appear in similar contexts',
          'The two texts are always exact synonyms',
          'One text is a grammatical correction of the other',
        ],
        answer: 1,
        why: 'Distance in embedding space is a stand-in for semantic similarity — words used in similar ways tend to end up near each other, even if they are not strict synonyms.',
      },
      {
        q: 'Analogies like "king - man + woman ≈ queen" are a classic (if imperfect) illustration of what?',
        options: [
          'That embeddings can do exact arithmetic on facts',
          'That directions in embedding space can capture a consistent relationship (like gender) across different word pairs, not just raw closeness',
          'That embeddings only work on royalty-related words',
          'That embeddings are completely random and have no structure',
        ],
        answer: 1,
        why: 'The point is not that this works perfectly for every pair of words — it does not — but that meaningful relationships can show up as consistent directions, not just isolated clusters.',
      },
      {
        q: 'What is a common practical use of embeddings in real applications?',
        options: [
          'Compressing images for faster loading',
          'Finding semantically similar documents or passages by comparing their embedding vectors, instead of relying on exact keyword matches',
          'Encrypting user passwords',
          'Formatting dates consistently',
        ],
        answer: 1,
        why: 'Embedding-based search (sometimes called semantic search) can find a relevant passage even when it does not share exact keywords with the query — this is the basis of retrieval, covered conceptually in a later tier.',
      },
      {
        q: 'How do real embedding spaces used by production models compare to the 2D map in this widget?',
        options: [
          'Real embedding spaces are also exactly 2 dimensions',
          'Real embedding spaces typically have hundreds to thousands of dimensions — the 2D map here is a deliberately simplified stand-in',
          'Real embeddings do not use numbers at all',
          'Real embedding spaces have fewer dimensions than 2D maps',
        ],
        answer: 1,
        why: 'This widget uses a hand-placed 2D layout so the idea of "distance equals similarity" is visible at a glance. Real models work in far higher-dimensional spaces that cannot be drawn directly.',
      },
    ],
    'embedding-similarity-explorer'
  ),
  learn(
    'llm-context-windows',
    'Context windows',
    'Every model has a limit on how much text it can "see" at once. What happens when a conversation grows past it?',
    [
      {
        q: 'What is a model\'s "context window"?',
        options: [
          'The physical screen size needed to display a response',
          'The maximum amount of text, measured in tokens, that the model can consider at once — including both the prompt and its own generated output',
          'The number of questions a user is allowed to ask per day',
          'The time limit for a single API request',
        ],
        answer: 1,
        why: 'The context window is a hard cap on tokens in play at once. Prompt, conversation history, and the model\'s own output all count against the same limit.',
      },
      {
        q: 'What happens to earlier content once a conversation grows longer than the context window?',
        options: [
          'Nothing — the model remembers everything forever regardless of length',
          'Earlier content gets dropped or truncated from what the model can actually see, since only so many tokens fit at once',
          'The model automatically summarizes it perfectly every time',
          'The conversation stops working entirely with no way to continue',
        ],
        answer: 1,
        why: 'Once the limit is hit, something has to give — typically the oldest turns are cut, unless an application deliberately summarizes or selectively re-includes older content.',
      },
      {
        q: 'Why can a very large context window be both a feature and a real cost concern?',
        options: [
          'Context window size has no effect on cost or speed',
          'Processing more tokens generally costs more and can be slower, even when a model technically supports a huge window',
          'Larger context windows are always free',
          'Context window size only affects how the response looks visually',
        ],
        answer: 1,
        why: 'Every token in the window has to be processed. "The model supports 200K tokens" does not mean using all 200K is free or instant — it usually means higher cost and latency.',
      },
      {
        q: 'Why doesn\'t a huge context window alone guarantee the model will correctly use everything inside it?',
        options: [
          'It does guarantee perfect recall of every detail, always',
          'Models can still lose track of or under-weight information buried in the middle of a very long context, so more room does not automatically mean perfect use of it',
          'Context windows only hold the first 100 tokens regardless of size',
          'This is not a real, documented phenomenon',
        ],
        answer: 1,
        why: 'This is sometimes called a "lost in the middle" effect — information at the very start or very end of a long context tends to be used more reliably than information buried in the middle.',
      },
      {
        q: 'If a document is longer than a model\'s context window, what is a common strategy to work with it anyway?',
        options: [
          'It is simply impossible to use that document at all',
          'Break it into smaller chunks and feed in only the most relevant chunk(s) for a given question, rather than the whole document at once',
          'Always truncate it to just the first paragraph',
          'Convert it to an image instead of text',
        ],
        answer: 1,
        why: 'Splitting a long source into chunks and selecting the relevant ones is the basic idea behind retrieval — a concept this track returns to later without building a full implementation of it yet.',
      },
    ]
  ),
  learn(
    'llm-sampling-temperature-topp-topk',
    'Sampling: temperature, top-p, and top-k',
    'The model predicts a probability for every possible next token — so how does it decide which one to actually output? Reshape the distribution yourself.',
    [
      {
        q: 'After the model predicts probabilities for the next token, how does it actually choose one to output?',
        options: [
          'It always outputs the single highest-probability token, with no other option',
          'It samples from that probability distribution — which token comes out can vary, and settings like temperature control how much',
          'It asks the user to pick manually every time',
          'It outputs every possible token at once',
        ],
        answer: 1,
        why: 'Greedy picking (always the top token) is only one option, used at temperature 0. Most generation samples from the distribution, which is why the same prompt can produce different outputs on different runs.',
      },
      {
        q: 'What does increasing "temperature" do to the output?',
        options: [
          'It makes the model respond faster',
          'It flattens the probability distribution, making less-likely tokens relatively more likely to be picked — more variety, less predictability',
          'It sharpens the distribution so only the top token is ever chosen',
          'It has no effect on which token gets picked',
        ],
        answer: 1,
        why: 'Higher temperature spreads probability mass out more evenly across candidates, so lower-probability tokens get picked more often — producing more varied, sometimes less predictable output.',
      },
      {
        q: 'What does "top-p" (nucleus sampling) do?',
        options: [
          'It always picks exactly the top 1 token',
          'It restricts sampling to the smallest set of tokens whose cumulative probability reaches p, cutting off the long tail of very unlikely options',
          'It sets temperature to exactly p',
          'It removes punctuation from the output',
        ],
        answer: 1,
        why: 'Top-p dynamically chooses how many candidates to consider based on cumulative probability — if a few tokens already cover 90% of the mass, it may only need a couple of options even for a large vocabulary.',
      },
      {
        q: 'How does "top-k" sampling differ from top-p?',
        options: [
          'They are two names for the exact same technique',
          'Top-k keeps a fixed number (k) of the most likely tokens regardless of how much probability they cover; top-p uses a dynamic cumulative-probability cutoff instead of a fixed count',
          'Top-k only works for code generation',
          'Top-k ignores probability entirely and picks randomly',
        ],
        answer: 1,
        why: 'Top-k is a fixed count, top-p is a fixed probability mass — in a very "peaked" distribution top-p might keep just 1-2 tokens, while top-k always keeps exactly k regardless of how concentrated the distribution is.',
      },
      {
        q: 'Why might someone use a very low temperature for generating code or extracting structured data, but a higher one for creative writing?',
        options: [
          'Temperature has no practical use case difference',
          'Low temperature favors the single most likely, most consistent answer — good for precise/factual tasks; higher temperature trades consistency for variety, which suits brainstorming or creative tasks',
          'High temperature always produces more accurate code',
          'Low temperature is only relevant for very short prompts',
        ],
        answer: 1,
        why: 'Precision-oriented tasks (code, structured extraction) usually want the model\'s single best guess every time. Creative tasks often benefit from the variety that comes from sampling further down the distribution.',
      },
    ],
    'sampling-explorer'
  ),
  learn(
    'llm-training-lifecycle',
    'The training lifecycle, at a glance',
    'Pretraining, fine-tuning, alignment: three different stages that take a model from "predicts plausible text" to "behaves like a helpful assistant."',
    [
      {
        q: 'What happens during "pretraining"?',
        options: [
          'The model is given a list of approved answers to memorize',
          'The model learns general language patterns by predicting the next token over a massive, broad corpus of text, with no task-specific labels',
          'The model is tested on a final exam before release',
          'The model is connected to the internet for the first time',
        ],
        answer: 1,
        why: 'Pretraining is the large, general-purpose phase: enormous amounts of text, one unsupervised objective (predict the next token), no hand-labeled "correct answers" involved.',
      },
      {
        q: 'What is the purpose of "fine-tuning" after pretraining?',
        options: [
          'To make the model forget everything it learned during pretraining',
          'To adapt or specialize the general pretrained model\'s behavior toward specific tasks or a desired response style, usually with a smaller, more targeted dataset',
          'To increase the size of the model\'s vocabulary',
          'To reduce the model\'s context window',
        ],
        answer: 1,
        why: 'Fine-tuning builds on top of the broad knowledge from pretraining, nudging the model toward more specific, desired behavior using a much smaller and more curated dataset.',
      },
      {
        q: 'What is alignment training (often done via human feedback) broadly trying to achieve?',
        options: [
          'Making the model run faster on cheaper hardware',
          'Adjusting the model\'s behavior to better match human preferences for being helpful, honest, and safe — beyond just producing plausible-sounding next text',
          'Compressing the model to a smaller file size',
          'Teaching the model a new language from scratch',
        ],
        answer: 1,
        why: 'Alignment steps use human judgments about which responses are better (more helpful, less harmful, more honest) to steer the model\'s behavior past "merely plausible" toward "actually useful and safe."',
      },
      {
        q: 'Why can\'t pretraining alone reliably produce a helpful, instruction-following chat assistant?',
        options: [
          'Pretraining alone is actually sufficient on its own',
          'Raw pretraining only learns to continue text plausibly — which might mean continuing a question with more questions — it is not specifically shaped to follow instructions or be helpful without further training',
          'Pretraining removes all of the model\'s general knowledge',
          'Pretrained models cannot generate text about any topic',
        ],
        answer: 1,
        why: 'A purely pretrained model is a very good "continue this text" engine, but nothing in that objective specifically teaches it to recognize and follow an instruction the way a helpful assistant should.',
      },
      {
        q: 'Why is a model\'s "training data cutoff" a meaningful limitation to know about?',
        options: [
          'It has no practical effect on anything',
          'The model\'s factual knowledge generally reflects what existed in its training data up to that point, so it may not know about more recent events unless that information is provided directly in the prompt',
          'It means the model stops working entirely after that date',
          'It only affects how fast the model responds',
        ],
        answer: 1,
        why: 'Anything that happened after the training cutoff simply was not part of what the model learned from — which is exactly why giving a model fresh information directly in the prompt (or via retrieval) matters.',
      },
    ]
  ),
]
