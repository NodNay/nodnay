# Contributing

Fixes, examples and adapters for other frameworks are welcome.

1. Open an issue first for anything larger than a fix.
2. Run `npm test`. It needs Node 18+ and Python 3.10+, no keys and no network.
3. Keep words short and plain. Never commit a key.

A new adapter is about 40 lines: copy [sdk/js/adapters/gemini.mjs](sdk/js/adapters/gemini.mjs) and add it to the contract test. By opening a pull request you agree it is licensed under Apache 2.0.
