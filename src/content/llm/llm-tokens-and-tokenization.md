A model never sees your words the way you typed them. Before anything reaches it, your text gets chopped into pieces called tokens — and the boundaries of those pieces rarely match up with word boundaries the way you'd expect.

You will learn:

- what a token actually is
- why tokenizers don't just split on whitespace
- the rough relationship between token count and word count
- why rare or made-up words cost more tokens than common ones
- why APIs measure limits and cost in tokens, not characters or words

## A token is not a word

A token is a chunk of text the model treats as one unit — sometimes a whole word, sometimes a fragment of one, sometimes a single punctuation mark. Short, extremely common words ("the", "is", "a") are usually a single token each. Longer or rarer words frequently get split into two, three, or more token pieces.

## Why not just split on spaces?

A model's vocabulary — the full set of possible tokens — is fixed in size, typically tens of thousands of entries. If every whole word needed its own slot, the vocabulary could never cover every word in a language, let alone names, typos, made-up words, and words in other languages it might encounter. The fix: build a vocabulary out of small, frequently-reused pieces, so that *any* word — including ones the tokenizer has genuinely never seen — can be assembled out of pieces it already has. A real tokenizer learns which pieces to use via an algorithm called byte-pair encoding (BPE), trained by repeatedly merging the most frequently co-occurring pairs of characters across a huge corpus.

## Roughly, 4 characters per token

A commonly used rule of thumb for English is about 4 characters per token, which means token count tends to run a bit *higher* than word count — common short words are 1 token, but anything longer adds up. It's an approximation, not a law — the real number depends on the specific tokenizer and the exact text.

## Rare words cost more

A common word like "the" earns its own dedicated token because it appears constantly across training text. An unusual or made-up word — an uncommon brand name, say — won't have earned that dedicated slot, so the tokenizer falls back to building it out of smaller, more generic pieces. The widget below uses a simplified stand-in tokenizer (not a faithful copy of any one model's real vocabulary) to make this visible: type a long, unusual word and watch it fragment, versus a short common one staying whole.

## Why "tokens" show up in pricing and limits

Since tokens are the literal unit the model operates on internally, they're the natural unit for everything downstream: how much text fits in a request, how much a request costs, how fast it can be processed. Character or word counts would be an indirect, less accurate proxy for the same thing.

## Common mistakes

- Assuming "1 word = 1 token" — it's a loose correlation, not a rule.
- Expecting token boundaries to always line up with word boundaries.
- Forgetting that unusual, rare, or foreign-language text can quietly cost far more tokens than its character count suggests.
