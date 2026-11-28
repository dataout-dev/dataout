const mcq = (c) => ({ kind: 'mcq', points: 10, ...c })

export const agentsExam = [
  mcq({
    id: 'llm-agents-exam-1',
    q: 'A search feature needs to find relevant help articles for a user\'s question, even when the user\'s wording does not match the articles\' wording at all. What approach fits best?',
    options: [
      'Exact keyword matching only',
      'Embedding-based retrieval, since it matches by meaning rather than requiring exact keyword overlap',
      'Returning articles in random order',
      'Asking the user to rephrase until an exact keyword match is found',
    ],
    answer: 1,
    why: 'This is precisely the case embedding-based retrieval is suited for — finding passages that mean the same thing even when no words are shared.',
  }),
  mcq({
    id: 'llm-agents-exam-2',
    q: 'In a RAG setup, at what point does retrieval happen relative to the final model call?',
    options: [
      'After the model has already produced its answer',
      'After the query is embedded and before the model generates its answer — retrieved chunks are inserted into the prompt the model then responds to',
      'Retrieval and generation happen as two entirely unrelated, separate systems',
      'Retrieval only happens if the model\'s first answer is wrong',
    ],
    answer: 1,
    why: 'Retrieval sits in the middle of the pipeline: query in, relevant chunks retrieved, those chunks become part of the context the model actually generates from.',
  }),
  mcq({
    id: 'llm-agents-exam-3',
    q: 'A team assumes that because their RAG system scored very high similarity on a retrieved passage, the model\'s resulting answer must be factually correct. What is wrong with this assumption?',
    options: [
      'Nothing — high similarity guarantees a correct answer',
      'High similarity only means the passage is semantically close to the query, not that it is factually correct, or that the model\'s generated answer faithfully reflects it',
      'Similarity scores are always inaccurate and should be ignored',
      'High similarity means the document is guaranteed to be the most recent one available',
    ],
    answer: 1,
    why: 'Similarity measures relevance, not truth. Even a well-retrieved passage can be misread, misquoted, or embellished by the model\'s generation step.',
  }),
  mcq({
    id: 'llm-agents-exam-4',
    q: 'Does setting up RAG require retraining or fine-tuning the underlying model?',
    options: [
      'Yes, RAG always requires a full retraining pass',
      'No — RAG works at prompting time by changing the context supplied with each request; the model\'s weights are unchanged',
      'Only the first query after setup requires retraining',
      'RAG and fine-tuning are the same process under different names',
    ],
    answer: 1,
    why: 'RAG is a request-time technique. The underlying model stays exactly as it was — only the content handed to it per request changes.',
  }),
  mcq({
    id: 'llm-agents-exam-5',
    q: 'A document is chunked into very large pieces before indexing. What is a likely downside?',
    options: [
      'There is no downside to large chunks',
      'A specific relevant fact can get buried or diluted within a lot of surrounding unrelated text, hurting retrieval precision',
      'Large chunks always improve retrieval accuracy',
      'Large chunks make embedding impossible',
    ],
    answer: 1,
    why: 'Chunk size is a real trade-off — too large and a useful needle gets lost in an irrelevant haystack within the same chunk.',
  }),
  mcq({
    id: 'llm-agents-exam-6',
    q: 'An agent is given a goal and a set of tools, then repeatedly: decides an action, executes it, observes the result, and decides again. What is this cycle most accurately described as?',
    options: [
      'A single one-shot Q&A call',
      'Plan, act, observe — the defining structure of an agent loop, as opposed to a single one-shot Q&A call',
      'Fine-tuning performed in real time',
      'A static, pre-scripted workflow with no model involvement',
    ],
    answer: 1,
    why: 'This repeating decide-act-observe cycle is exactly what distinguishes an agent from a single request/response interaction.',
  }),
  mcq({
    id: 'llm-agents-exam-7',
    q: 'Why do agent frameworks typically cap the number of loop iterations?',
    options: [
      'Iteration caps are purely a cosmetic feature with no real purpose',
      'To prevent indefinite looping if the model keeps deciding further actions are needed, which would otherwise consume unbounded time and cost with no guaranteed stopping point',
      'Models are physically incapable of looping more than a fixed number of times',
      'Caps exist only to limit how many tools can ever be registered',
    ],
    answer: 1,
    why: 'Nothing inherently guarantees the model concludes quickly — a hard cap is the actual mechanism that bounds runaway iteration.',
  }),
  mcq({
    id: 'llm-agents-exam-8',
    q: 'An agent has access to a tool that can permanently delete records. What is the most responsible design choice for that specific tool?',
    options: [
      'Let the agent call it freely with no extra steps, like any other tool',
      'Require an explicit confirmation step before executing it, given the action is irreversible and a wrong decision there cannot be undone',
      'Remove logging for this tool to keep things simple',
      'Allow it to run automatically more often than reversible tools, since it is more important',
    ],
    answer: 1,
    why: 'Irreversible, high-consequence actions are exactly where extra friction (a confirmation step) earns its cost — there is no undo if it goes wrong.',
  }),
  mcq({
    id: 'llm-agents-exam-9',
    q: 'Why is judging whether an agent "did the right thing" generally harder than judging a single factual answer?',
    options: [
      'It is not harder — both are judged the exact same way',
      'The agent\'s output is the result of a whole sequence of decisions and actions, so correctness often depends on the entire trace or outcome, not one isolated checkable fact',
      'Agent behavior can never be evaluated under any circumstances',
      'Factual answers require more evaluation effort than agent traces do',
    ],
    answer: 1,
    why: 'A fact is checked once against a known value. An agent\'s correctness is spread across every decision in a multi-step process, which is a harder thing to evaluate as a whole.',
  }),
  mcq({
    id: 'llm-agents-exam-10',
    q: 'Why does tracing or logging every step of an agent\'s run matter for debugging a failure?',
    options: [
      'It does not matter — the final output alone always explains what went wrong',
      'It lets someone reconstruct exactly which decisions and actions led to the outcome, which the final output alone usually cannot reveal',
      'Logs are only useful for successful runs, never failed ones',
      'Tracing replaces the need for any guardrails at all',
    ],
    answer: 1,
    why: 'A bad final outcome rarely explains itself — the trace of intermediate decisions is what actually makes a multi-step failure diagnosable.',
  }),
]
