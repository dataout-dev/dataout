The model has just computed a probability for every possible next token. Dozens, maybe thousands of candidates, each with some likelihood attached. So which one actually gets written down? That decision — called sampling — is controlled by a small set of settings you'll see on almost every LLM API: temperature, top-p, and top-k.

You will learn:

- how a token actually gets chosen once probabilities are computed
- what temperature does to the distribution
- what top-p (nucleus sampling) does
- what top-k does, and how it differs from top-p
- why low temperature suits precise tasks and higher temperature suits creative ones

## Sampling, not just picking the top answer

The simplest option — always output the single highest-probability token — is called greedy decoding, and it's only one choice among several (it's what you get at temperature 0). Most generation instead *samples* from the probability distribution, meaning the chosen token can vary run to run, weighted by how likely each candidate was. That's exactly why the same prompt can produce a slightly different answer on two separate requests.

## Temperature: how flat or sharp the distribution is

Temperature scales the distribution before sampling. Low temperature sharpens it further toward the single most likely token (more consistent, more predictable, closer to greedy). High temperature flattens it, giving lower-probability tokens a real chance of being picked (more variety, more surprise, sometimes more incoherence). Mathematically, it works on the *logits* behind the probabilities, not the probabilities directly — dividing each by the temperature before converting back to a probability distribution.

## Top-p: a dynamic cutoff by probability mass

Top-p (nucleus sampling) sorts candidates by probability, then keeps only the smallest set whose probabilities add up to at least p, discarding the rest before sampling. If the top couple of tokens already account for 90% of the probability mass, top-p might only keep those two — if the distribution is flatter, it might keep many more. The cutoff point moves depending on how the distribution happens to be shaped.

## Top-k: a fixed cutoff by count

Top-k is simpler: keep exactly the k most likely tokens, no matter how much or how little of the total probability they represent, and sample only from those. Where top-p's cutoff point moves with the shape of the distribution, top-k's is always the same fixed number of candidates.

## Picking settings for the task

Precision-oriented tasks — generating code, extracting structured data, answering a factual question — usually want the model's single best guess, consistently, every time: low temperature. Creative tasks — brainstorming, varied phrasing, idea generation — often benefit from the extra variety that comes with sampling further down the distribution: higher temperature. Neither setting is "better" in general; they trade consistency for variety in opposite directions.

Try the widget below: push temperature up and watch the bars flatten out, pull top-k down to just 1 or 2 and watch everything else get zeroed out regardless of temperature, then hit "sample a token" repeatedly and see how the outcomes track the reshaped bars.

## Common mistakes

- Assuming temperature 0 means "the only possible output" rather than "the single most likely one, deterministically picked."
- Mixing up top-p's dynamic, probability-based cutoff with top-k's fixed, count-based one.
- Reaching for temperature to fix a problem that's actually about formatting or correctness, rather than variety.
