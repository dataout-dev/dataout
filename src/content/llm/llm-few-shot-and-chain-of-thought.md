Two of the most reliable techniques in prompting aren't about clever wording at all — they're about giving the model something concrete to work from: examples instead of descriptions, and reasoning steps instead of a jump straight to the answer.

You will learn:

- what zero-shot and few-shot prompting are
- why examples can outperform instructions for unusual formats
- what chain-of-thought prompting is
- why chain-of-thought helps most on multi-step problems specifically

## Zero-shot: instructions alone

Zero-shot prompting means asking the model to perform a task using only a description of what you want — no worked examples included. It's the simplest approach, and often works fine for common, well-understood tasks.

## Few-shot: show, don't just tell

Few-shot prompting includes a handful of example input/output pairs in the prompt before the real request, directly demonstrating the pattern you want rather than only describing it. For anything with an unusual or very specific shape — a company's particular internal log format, a nonstandard response structure — a concrete example closes ambiguity that written instructions alone would leave open. If you find yourself writing a long, careful paragraph trying to describe an exact format in words, that's often a sign a single clear example would do the job faster and more reliably.

## Chain-of-thought: reasoning before answering

Chain-of-thought prompting asks (or allows) the model to work through its reasoning step by step before committing to a final answer, rather than jumping straight to a conclusion. Instead of "What's 17% of 240?" expecting an instant number, a chain-of-thought-style response walks through the arithmetic first, then states the result.

## Why it helps most on multi-step problems

The benefit comes from a direct mechanical fact: the model conditions its next token on everything already written, *including its own prior output in this response*. Writing out intermediate steps gives it more of its own correct reasoning to build on for the next step — which matters most on problems with several dependent steps. A single-fact lookup ("what's the capital of France") has no intermediate steps to benefit from, so chain-of-thought adds little there; a multi-step word problem or a logical puzzle benefits far more.

## Combining both

Few-shot and chain-of-thought aren't mutually exclusive — a few worked examples that *each* show their reasoning before the final answer is a common, effective combination for harder, multi-step tasks.

## Common mistakes

- Reaching for a long written description when a single concrete example would resolve the ambiguity faster.
- Expecting chain-of-thought to meaningfully help on a simple, single-step factual question.
- Forgetting that few-shot examples only help if they actually match the real target format — a mismatched example can mislead as much as a missing one.
