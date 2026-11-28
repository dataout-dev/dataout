A model that merely predicts plausible next text isn't automatically a helpful assistant that follows instructions safely. Getting from one to the other takes several distinct stages of training, each doing a genuinely different job.

You will learn:

- what happens during pretraining
- what fine-tuning adds on top of it
- what alignment training is broadly trying to achieve
- why pretraining alone can't reliably produce a helpful assistant
- why a model's training data cutoff is a real, practical limitation

## Pretraining: learning language, broadly

Pretraining is the large, general-purpose phase: an enormous, broad corpus of text, and a single objective — predict the next token. No task-specific labels, no hand-written "correct answers," just repeated exposure to predicting what comes next across a huge volume of text. This is where the bulk of a model's general knowledge of language, facts, and patterns comes from.

## Fine-tuning: specializing the behavior

Fine-tuning builds on top of a pretrained model, adapting its behavior toward a more specific goal using a smaller, more targeted dataset — teaching it a particular style, format, or task, rather than teaching it language from scratch. The broad foundation from pretraining stays; fine-tuning nudges how that foundation gets used.

## Alignment: steering toward helpful and safe

Alignment training (often done using human feedback on which responses are better) pushes the model's behavior toward being genuinely helpful, honest, and safe — beyond simply producing plausible-sounding text. This stage is where a model gets shaped away from behaviors that are merely statistically common in training text but not actually desirable in a response (evasive, unhelpful, or unsafe patterns, for instance).

## Why pretraining alone isn't enough

A purely pretrained model is a very good "continue this text" engine — but nothing about that objective specifically teaches it to recognize an instruction and follow it the way a helpful assistant should. Left alone, it might continue a question with more questions, or ramble in whatever direction seemed statistically plausible given its training text, because "plausible continuation" was the only thing it was ever scored on. Fine-tuning and alignment are what actually teach instruction-following and helpfulness on top of that foundation.

## The training data cutoff

Because a model's knowledge comes from the text it was trained on, anything that happened after that training data was collected simply wasn't part of what it learned. This is the training data cutoff, and it's a genuine, practical limitation — not a bug — which is exactly why giving a model fresh information directly in the prompt (or through retrieval, a concept this track returns to later) matters for anything time-sensitive.

## Common mistakes

- Assuming pretraining alone produces an instruction-following assistant.
- Treating fine-tuning and alignment as the same step, when they serve different purposes.
- Forgetting that a model's knowledge has a real cutoff date, and expecting it to know about recent events by default.
