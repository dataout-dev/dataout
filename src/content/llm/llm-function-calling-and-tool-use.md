Everything so far has been about the model producing text. Function calling is where that changes — where a model's output can trigger a real lookup, a real calculation, or a real action, without the model ever actually executing anything itself.

You will learn:

- what function calling (tool use) actually is
- who really executes the function the model "calls"
- why arguments from a tool call still need validation
- what happens after a tool call's result comes back
- why this is a meaningfully different capability than plain Q&A

## The model decides; your code executes

Function calling gives a model a list of available tools — each with a name, a description, and the shape of arguments it accepts. Instead of answering directly, the model can respond with "call this tool, with these arguments." The model never runs the function. The application code does, then reports the result back.

```
tools = [{
    "name": "get_order_status",
    "description": "Look up the current status of a customer order by ID.",
    "parameters": {"order_id": "string"}
}]

# model's response might be: "call get_order_status with order_id=12345"
# the application is the one that actually queries the real database
```

## Validate before you execute

A tool call's arguments are still model output — still probabilistic, still occasionally wrong or malformed in a way the schema alone doesn't prevent. Executing whatever arguments arrive with zero validation risks a real action going wrong, not just a wrong sentence in a chat window. The same defensive instinct from parsing structured output applies here, with higher stakes.

## The loop continues

Once a tool executes, its result gets sent back to the model as part of the ongoing conversation. From there the model can use that real result to produce a final answer, or decide another tool call is needed — this is the seed of what becomes a full agent loop in the next tier.

## Why this is a real capability shift

Plain text generation stays inside the conversation. Tool use lets a model's decision reach outside of it — querying a database, calling another service, taking an action — within whatever bounds the application actually grants it. That boundary (what tools exist, what they're allowed to do) is entirely the application's choice, not the model's.

## Common mistakes

- Assuming the model executes functions itself, rather than just requesting them.
- Executing tool-call arguments without validating them first.
- Forgetting to feed a tool's result back into the conversation before expecting a final answer.
- Granting a model access to tools with no boundaries on what they're allowed to do.
