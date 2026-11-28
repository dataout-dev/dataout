Tier 2 covered asking a model for structured output. This lesson is the other half of that same story — what the calling code actually needs to do once that response arrives, since "I asked for JSON" and "I received valid JSON" are two different claims.

You will learn:

- why a response should be validated, not just trusted
- why reaching deep into a nested structure without checks is risky
- how to handle an optional field that might be missing
- why logging the raw response on a parse failure matters
- why type coercion deserves explicit handling, not assumptions

## Validate, don't trust

Asking a model to "respond in JSON matching this shape" is a request, not a contract. The response usually matches — but "usually" is exactly the gap that defensive code exists to cover. Parsing inside error handling, and checking that expected fields are present and correctly typed, is what catches the response that doesn't quite match.

```
try:
    data = json.loads(response_text)
    name = data["name"]
    email = data["email"]
except (json.JSONDecodeError, KeyError) as e:
    log_parse_failure(response_text, e)
    # fall back, retry, or surface a clear error — don't let this crash silently
```

## Deep, unchecked access is fragile

Reaching several levels into a structure — `data["result"]["items"][0]["name"]` — assumes every one of those keys and positions exists, every single time. One missing key anywhere in that chain throws an exception if nothing is there to catch it. Real model output can deviate from the expected shape occasionally, which is exactly when this kind of access breaks.

## Optional fields need a real default

If a schema says a field can legitimately be absent, code should ask for it with a safe fallback (`data.get("phone", None)`) rather than assuming it's always there. An absent optional field isn't a bug — treating it like one is.

## Log the raw response on failure

A bare "parsing failed" tells you nothing about what actually came back. Capturing the raw text alongside the failure is what turns an opaque error into something you can actually diagnose — was it genuinely malformed, or did it just not match an assumption your code was making?

## Don't assume the type is already right

A field that's "supposed to be a number" can still arrive as the string `"42"`. Converting and validating the type explicitly before using it in arithmetic (or anywhere type matters) is what protects downstream code from a mismatch that wasn't supposed to happen but occasionally does.

## Common mistakes

- Trusting a schema request as a guarantee instead of validating the actual response.
- Reaching several levels deep into a structure with no handling for a missing key.
- Treating an absent optional field as an error rather than an expected case.
- Discarding the raw response text the moment parsing fails.
