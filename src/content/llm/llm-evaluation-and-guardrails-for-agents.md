A single factual answer is easy to grade: right or wrong, against a known value. An agent's output is a whole trace of decisions and actions — which makes "did it actually do the right thing?" a genuinely harder question, and makes the guardrails around it genuinely more important.

You will learn:

- why evaluating an agent is harder than evaluating a single answer
- what it means to define success criteria up front
- what a guardrail actually is
- why irreversible actions deserve an explicit confirmation step
- why tracing every step matters beyond just the final output

## Why evaluation is harder here

A factual answer is checked against one known-correct value. An agent's result is the end product of a whole sequence of decisions, each of which could have gone subtly wrong even if the final output looks fine on the surface. Judging "was this correct" often means judging the entire trace — not just the last line of it.

## Success criteria, defined up front

Before running an agent on a task, it helps to write down what a correct or acceptable outcome actually looks like — specific enough that the actual result can be checked against it afterward. Defining this after the fact, based on whatever the agent happened to produce, isn't evaluation; it's just narrating the result.

## What a guardrail actually is

A guardrail is a constraint that prevents or catches a bad action before — or as — it happens. An allow-list of tools the agent is permitted to use. A required confirmation step before a risky action executes. A hard limit on scope (this agent can read from this database, never write to it, say). Guardrails are about limiting what *can* go wrong, not just noticing afterward that it did.

## Confirmation for the irreversible stuff

An action that can't be undone — deleting records, sending a payment, publishing something publicly — deserves a checkpoint that reversible actions don't necessarily need. The cost of a wrong decision there is permanent, which is exactly the case where a moment's extra friction is worth it.

## Tracing is what makes debugging possible

When a multi-step agent run goes wrong, the final output alone rarely explains why. A full trace of what the agent decided, what it executed, and what came back at each step is what actually lets someone reconstruct the failure and fix the real cause — rather than guessing at it from the end result alone.

## Common mistakes

- Judging an agent purely by its final output, ignoring the path it took to get there.
- Defining "success" only after seeing what the agent actually produced.
- Giving an agent broad, unconstrained tool access with no guardrails at all.
- Treating logging as optional, then having nothing to go on when something fails.
