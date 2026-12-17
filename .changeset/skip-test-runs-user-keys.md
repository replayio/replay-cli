---
"@replayio/cypress": patch
"@replayio/jest": patch
"@replayio/playwright": patch
---

Skip test run requests when the reporter uses a personal API key. Test runs require a team API key, so every run with a personal key reported an error even though its recordings uploaded fine.
