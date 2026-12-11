---
"@replayio/cypress": patch
"@replayio/jest": patch
"@replayio/playwright": patch
"@replayio/puppeteer": patch
"replayio": patch
---

Use the `title` from recording metadata as the uploaded recording title; derive it from the URL or command line only when no title is set. Test reporter uploads are now titled with the spec path (Cypress) or the test title (Playwright, Jest).
