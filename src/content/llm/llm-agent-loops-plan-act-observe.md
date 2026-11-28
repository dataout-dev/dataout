Function calling, from the previous tier, is a single step: the model asks for a tool, the application runs it, the result comes back. An agent is what happens when that single step becomes a loop — deciding, acting, observing what actually happened, and deciding again.

You will learn:

- the basic shape of a plan-act-observe loop
- how this differs from a single plain Q&A call
- why agent loops typically cap the number of iterations
- why validating available actions matters more here than for a simple chatbot
- what "observe" specifically refers to in the cycle

## Plan, act, observe

Given a goal and a current state, the model decides on a next action (plan). That action gets carried out, usually via a tool call (act). The real result of that action is fed back to the model (observe). Then the cycle repeats — plan again, given this new information — until the model decides the task is genuinely complete, or some stopping condition is reached.

```
state = {"goal": "find the cheapest flight to Tokyo next month"}
while not done:
    action = model.decide_next_action(state)      # plan
    result = execute(action)                       # act
    state = update_with(state, result)              # observe
    done = model.is_task_complete(state)
```

## Not one answer — a sequence of them

A single Q&A call produces one prediction from one prompt. An agent loop produces a sequence of predictions, where each one is shaped by the real outcome of the action before it. That's the whole difference: the model isn't just answering, it's acting, watching what happened, and deciding what to do next based on reality rather than assumption.

## Why there's always a cap

Nothing about the loop structure guarantees the model decides "done" promptly. Left unconstrained, a model that keeps finding "one more step" to take could loop indefinitely — burning time and cost with no guaranteed end. A maximum iteration count (or a budget) is the practical backstop against that.

## Higher stakes mean more validation

A chatbot's worst case is a wrong sentence. An agent's worst case is a wrong *action*, potentially repeated across several loop iterations before anyone notices. That's exactly why the actions an agent can take — and the arguments it supplies for them — deserve real scrutiny, not just trust that the model will behave reasonably.

## What "observe" really means

Observation is feeding the *actual* result of an executed action back into the model's context — not what the model expected the result to be, but what genuinely happened. This is what keeps the loop grounded in reality rather than drifting on the model's own assumptions about how its actions played out.

## Common mistakes

- Treating an agent loop as equivalent to one Q&A call with extra steps.
- Running a loop with no maximum iteration count or budget.
- Trusting an agent's chosen actions with the same level of scrutiny as a chatbot's text output.
- Skipping the observation step and letting the model proceed on assumption instead of the real result.
