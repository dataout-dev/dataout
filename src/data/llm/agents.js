const learn = (id, title, blurb, check, widget) => ({ id, title, blurb, kind: 'learn', check, ...(widget ? { widget } : {}) })

export const agentsLessons = [
  learn(
    'llm-retrieval-and-embeddings-for-search',
    'Retrieval and embeddings for search',
    'Tier 1 covered what embeddings are. This is what you actually do with them: build a search step that finds relevant text without needing exact keyword matches.',
    [
      {
        q: 'In a retrieval system built on embeddings, what gets embedded ahead of time, before any query ever arrives?',
        options: [
          'Nothing — everything is embedded live, on every single query',
          'The documents or passages in the corpus — each is embedded once and stored, so a new query only needs to be embedded and compared against that pre-computed set',
          'Only the user\'s very first query of the day',
          'The model\'s own internal weights',
        ],
        answer: 1,
        why: 'Indexing the corpus ahead of time is what makes retrieval fast — comparing a new query against pre-computed embeddings is far cheaper than embedding every document from scratch on every search.',
      },
      {
        q: 'Given a user\'s query, what is the basic retrieval step once both the query and the documents are embedded?',
        options: [
          'Pick a random document from the corpus',
          'Embed the query, then compare it against the stored document embeddings and return the ones with the highest similarity',
          'Return every document in the corpus, unsorted',
          'Ask the model to memorize the entire corpus first',
        ],
        answer: 1,
        why: 'This is the whole mechanism in one sentence: embed the query, compare against what is already indexed, return the closest matches.',
      },
      {
        q: 'Why can embedding-based retrieval succeed where exact keyword search fails?',
        options: [
          'It cannot — keyword search always performs better',
          'It can match based on meaning and similarity rather than requiring the exact same words, so a relevant passage phrased differently from the query can still be found',
          'Embedding-based retrieval only works on single-word queries',
          'It works by translating every document into every possible language first',
        ],
        answer: 1,
        why: 'A passage about "canceling a subscription" can be found by a query about "how do I stop being charged" even with zero shared keywords, because their meanings are close — that is the whole advantage over exact matching.',
      },
      {
        q: 'What is a genuine limitation of retrieval by embedding similarity alone?',
        options: [
          'It has no limitations whatsoever',
          'High similarity does not guarantee the retrieved passage is factually correct, fully relevant, or up to date — it only means it is semantically close to the query',
          'It only works for queries written as complete sentences',
          'It can only retrieve exactly one document at a time',
        ],
        answer: 1,
        why: '"Close in meaning" is not the same guarantee as "correct" or "current." Retrieval finds relevant-looking candidates; it does not independently verify them.',
      },
      {
        q: 'Why is it typically wasteful to re-embed the entire document corpus on every single query?',
        options: [
          'Re-embedding is actually required on every query for correctness',
          'Document embeddings do not change unless the documents themselves change, so computing them once and reusing them for every future query avoids redundant, repeated work',
          'Embeddings expire after a few minutes and must be recomputed',
          'Only queries need embeddings; documents never do',
        ],
        answer: 1,
        why: 'The whole benefit of indexing ahead of time is paying the embedding cost once per document, rather than paying it again for every single query that might ever be asked.',
      },
    ]
  ),
  learn(
    'llm-a-minimal-rag-pipeline',
    'A minimal RAG pipeline',
    'Retrieval plus generation: fetch the most relevant chunks of real text, hand them to the model as context, and ask it to answer grounded in what was actually retrieved.',
    [
      {
        q: 'In a basic RAG (retrieval-augmented generation) pipeline, what happens right after a user\'s question is embedded?',
        options: [
          'The model immediately answers with no further steps',
          'The system retrieves the most similar document chunks from a pre-indexed corpus, to be included in the prompt sent to the model',
          'The question is translated into a different language',
          'The entire document corpus is deleted and rebuilt',
        ],
        answer: 1,
        why: 'Retrieval happens between the question and the final answer — the embedded query is used to pull in the specific chunks that will get handed to the model.',
      },
      {
        q: 'Why does a RAG prompt typically instruct the model to answer "using only the provided context"?',
        options: [
          'It has no real effect on the response',
          'To steer the model toward grounding its answer in the retrieved text rather than leaning on its own general training-based claims, reducing — not eliminating — hallucination risk',
          'It is a legal requirement for all RAG systems',
          'It makes the model respond faster',
        ],
        answer: 1,
        why: 'This instruction is a nudge toward grounded answers, not a guarantee — it meaningfully lowers the chance of an ungrounded claim, but does not remove the possibility entirely.',
      },
      {
        q: 'Does retrieval-augmented generation change the model\'s own internal weights or parameters?',
        options: [
          'Yes — RAG permanently retrains the model on the retrieved documents',
          'No — RAG is a prompting-time technique: it changes what context the model sees for this one request, without retraining or permanently altering the model itself',
          'Only for the first query after RAG is set up',
          'RAG and fine-tuning are the exact same process',
        ],
        answer: 1,
        why: 'RAG works entirely at request time, by changing what goes into the prompt. The model itself is unchanged — the same model could be used for a completely different RAG setup moments later.',
      },
      {
        q: 'Why does how a document gets split into chunks (chunk size, overlap) matter for retrieval quality?',
        options: [
          'Chunking has no effect on what gets retrieved',
          'Chunks that are too large can dilute relevance by burying a specific fact in unrelated text, while chunks that are too small can lose necessary surrounding context — the split affects what actually gets found and how useful it is',
          'Documents must always be split into exactly one chunk each',
          'Chunk size only matters for images, never for text',
        ],
        answer: 1,
        why: 'Chunking is a real design decision with real trade-offs — it directly shapes what a similarity search can and cannot find usefully.',
      },
      {
        q: 'Why doesn\'t instructing a model to "only use the provided context" fully eliminate hallucination risk?',
        options: [
          'It does fully eliminate it — RAG is immune to hallucination by design',
          'The model can still misread, misuse, blend, or embellish the retrieved context in its generated answer — the instruction reduces the risk by grounding the response, but provides no absolute guarantee',
          'Hallucination only happens when no context is provided at all',
          'This instruction actually increases hallucination risk',
        ],
        answer: 1,
        why: 'RAG reduces one major source of hallucination (missing or outdated knowledge) but the model is still a probabilistic text generator working from that context, not a guaranteed-faithful summarizer of it.',
      },
    ]
  ),
  learn(
    'llm-agent-loops-plan-act-observe',
    'Agent loops: plan, act, observe',
    'A single question-and-answer is one step. An agent is a loop — deciding, acting, seeing what happened, and deciding again, until the task is actually done.',
    [
      {
        q: 'What is the basic shape of a "plan, act, observe" agent loop?',
        options: [
          'The model answers once and the process ends immediately, always',
          'The model decides on a next action given the current goal and state (plan), that action gets executed — typically via a tool call (act), the result is fed back to the model (observe), and the cycle repeats until the task is complete or a stopping condition is reached',
          'A human manually performs every single step with no model involvement',
          'The model only ever observes; it never takes any actions',
        ],
        answer: 1,
        why: 'This three-part cycle is the defining structure of an agent: decide, act, see what actually happened, then decide again based on that.',
      },
      {
        q: 'How is an agent loop fundamentally different from a single plain Q&A API call?',
        options: [
          'There is no real difference between the two',
          'An agent loop involves multiple back-and-forth steps where the model\'s own intermediate outputs (actions and their results) shape what happens next, rather than one prompt producing one final answer directly',
          'Agent loops never involve the model at all',
          'A Q&A call always takes longer than an agent loop',
        ],
        answer: 1,
        why: 'A single Q&A call is one prediction. An agent loop is a sequence of predictions, each informed by the real result of the one before it.',
      },
      {
        q: 'Why do real agent implementations typically enforce a maximum number of iterations or a budget?',
        options: [
          'They do not — unlimited iterations are always safe',
          'Without a hard stopping condition, a model that keeps deciding "one more action is needed" could loop indefinitely, consuming time and cost with no guaranteed termination',
          'Iteration limits are only needed for very simple tasks',
          'Budgets exist purely to make agents feel slower on purpose',
        ],
        answer: 1,
        why: 'Nothing inherently guarantees a model will decide it is "done" promptly — a concrete cap is what keeps a loop from running away.',
      },
      {
        q: 'Why is validating or constraining an agent\'s available actions especially important compared to a simple chatbot?',
        options: [
          'It is not more important — the risks are identical either way',
          'An agent loop can trigger real, repeated actions with consequences (not just text), so an unconstrained or unvalidated action space multiplies the chance and impact of a wrong or unsafe step',
          'Agents are incapable of taking any real actions at all',
          'Validation is only relevant for the very first action in a loop',
        ],
        answer: 1,
        why: 'A chatbot\'s worst case is a wrong sentence. An agent\'s worst case is a wrong *action*, potentially repeated across multiple loop iterations — which is exactly why the available action space deserves real scrutiny.',
      },
      {
        q: 'What does "observe" refer to in the plan-act-observe cycle?',
        options: [
          'The model simply guessing what the result of its action probably was',
          'Feeding the actual result of the executed action back into the model\'s context, so its next decision is grounded in what genuinely happened, not just what it originally expected',
          'A human manually reviewing the agent\'s entire history after it finishes',
          'Skipping straight to the final answer without checking anything',
        ],
        answer: 1,
        why: 'Observation is what keeps the loop honest — the model\'s next move is based on the real outcome of its last action, not an assumption about what that outcome would be.',
      },
    ]
  ),
  learn(
    'llm-evaluation-and-guardrails-for-agents',
    'Evaluation and guardrails for agents',
    'An agent\'s output is a whole trace of decisions, not a single fact — which makes "was this right?" a genuinely harder question, and makes guardrails genuinely more important.',
    [
      {
        q: 'Why is evaluating an agent\'s behavior generally harder than evaluating a single factual answer?',
        options: [
          'It is not actually harder — both are evaluated identically',
          'An agent\'s output is the result of a whole sequence of decisions and actions, not a single checkable fact, so judging correctness often means judging the whole trace or outcome rather than comparing one answer to one correct value',
          'Agent behavior can never be evaluated at all',
          'Factual answers never need any evaluation',
        ],
        answer: 1,
        why: 'A factual answer is either right or wrong against a known value. An agent\'s multi-step process has many more places something could have gone subtly wrong, even if the final output looks fine.',
      },
      {
        q: 'What does it mean to define "success criteria" for an agent task before running it?',
        options: [
          'Writing the criteria only after seeing what the agent actually did',
          'Specifying ahead of time what a correct or acceptable final outcome looks like, so the agent\'s actual result can be checked against that standard afterward',
          'Guaranteeing the agent will always succeed',
          'Letting the agent decide its own definition of success with no outside input',
        ],
        answer: 1,
        why: 'Defining "what counts as done, correctly" in advance is what makes it possible to actually evaluate the result afterward, rather than judging it purely by vibes.',
      },
      {
        q: 'What is a "guardrail" in the context of an agent?',
        options: [
          'A feature that makes the agent respond faster',
          'A constraint that prevents or catches a potentially bad action before, or as, it executes — such as an allow-list of permitted tools, or a required confirmation step for risky actions',
          'A log file that is never actually reviewed',
          'A way to give the agent unlimited, unrestricted tool access',
        ],
        answer: 1,
        why: 'Guardrails are about limiting what *can* go wrong, not just noticing afterward that it did — allow-lists, confirmation steps, and scope limits are all examples.',
      },
      {
        q: 'Why might an agent require an explicit confirmation step before taking an irreversible action, like deleting data or sending a payment?',
        options: [
          'Irreversible actions need no special handling compared to reversible ones',
          'Irreversible, high-consequence actions deserve an extra checkpoint precisely because a wrong or hallucinated decision there cannot simply be undone afterward',
          'Confirmation steps are only useful for reversible actions',
          'This is purely a legal formality with no practical benefit',
        ],
        answer: 1,
        why: 'The entire point of extra friction on irreversible actions is that there is no "undo" available if the agent got it wrong — the cost of a mistake there is permanent.',
      },
      {
        q: 'Why does logging or tracing every step of an agent\'s run matter, beyond just seeing the final output?',
        options: [
          'It does not matter — only the final output is ever worth reviewing',
          'It lets a person reconstruct exactly which decisions and actions led to a given outcome, which is essential for debugging mistakes or confirming correct behavior in a multi-step process',
          'Tracing is only useful for agents that succeed, never for ones that fail',
          'Logs exist purely to satisfy storage requirements',
        ],
        answer: 1,
        why: 'When something goes wrong in a multi-step process, the final output alone rarely explains why — a full trace of the intermediate decisions is what actually makes the failure diagnosable.',
      },
    ]
  ),
]
