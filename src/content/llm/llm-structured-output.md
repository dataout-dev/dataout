The moment you want code — not a human — to consume a model's response, "write some helpful text" stops being good enough. You need output in a specific, predictable shape, every time. That's a genuinely different, harder target than ordinary prose, with its own failure modes.

You will learn:

- why "please respond in JSON" alone can still go wrong
- a more reliable way to get structured output
- why your code should still validate the response
- the real advantage structured output gives an application
- why a concrete example of the exact shape beats describing it in words

## "Respond in JSON" is still just a request

Asking for JSON in plain English doesn't change the underlying mechanism — the model is still predicting plausible text, token by token. Without something stronger constraining it, that can produce output that *looks* like JSON at a glance but doesn't actually parse: an extra sentence before or after it, a trailing comma, a string where a number was expected, a missing field.

## A more reliable approach: enforce a schema

Rather than relying purely on a worded request, many APIs offer a way to specify an actual schema the response must conform to — often through a tool- or function-calling style interface, or a constrained-output feature. This moves the guarantee closer to the model's own output mechanism, rather than hoping a plain-English instruction is followed precisely.

## Validate anyway

Even with a schema requested, treat the response the way you'd treat any external input: validate it before using it. Model output remains probabilistic — "usually correct" is not the same guarantee as "always correct," and the rare malformed or incomplete response is exactly the case defensive validation exists to catch.

## Why structure matters for applications

The entire point of structured output is that *code*, not a human reader, consumes it directly. A reliable, predictable shape is what makes that possible — free-form prose might read well to a person but can't be reliably parsed into fields a program acts on.

## Show the shape, don't just describe it

The same principle from few-shot prompting applies here: showing the model one concrete example of the exact JSON shape you want — field names, nesting, types — closes ambiguity that a worded description can leave open, especially for anything with several fields or nested structure.

```
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "phone": "555-0100"
}
```

A single example like this, included directly in the prompt, often does more work than a full paragraph describing the same shape in words.

## Common mistakes

- Trusting a plain-English "respond in JSON" request without any schema enforcement or validation.
- Skipping validation because the output "usually" looks right.
- Describing a complex shape in words instead of just showing one clean example of it.
