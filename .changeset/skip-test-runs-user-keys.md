---
"@replayio/cypress": patch
"@replayio/jest": patch
"@replayio/playwright": patch
---

Skip creating a test run when the reporter uses a personal API key. Only team API keys can create test runs, so every run with a personal key reported an error even though its recordings uploaded fine.
