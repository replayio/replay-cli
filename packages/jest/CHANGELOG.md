# @replayio/jest

## 0.3.16

### Patch Changes

- [#670](https://github.com/replayio/replay-cli/pull/670) [`9c4349f`](https://github.com/replayio/replay-cli/commit/9c4349f70f4897547f77bf1cef84cb867024c758) Thanks [@Andarist](https://github.com/Andarist)! - Skip test run requests when the reporter uses a personal API key. Test runs require a team API key, so every run with a personal key reported an error even though its recordings uploaded fine.

## 0.3.15

### Patch Changes

- [#668](https://github.com/replayio/replay-cli/pull/668) [`678727a`](https://github.com/replayio/replay-cli/commit/678727a2dcd0fa60d577be8b43305305aa735fd3) Thanks [@Domiii](https://github.com/Domiii)! - Use the `title` from recording metadata as the uploaded recording title; derive it from the URL or command line only when no title is set. Test reporter uploads are now titled with the spec path (Cypress) or the test title (Playwright, Jest).

## 0.3.14

### Patch Changes

- [#662](https://github.com/replayio/replay-cli/pull/662) [`827f671`](https://github.com/replayio/replay-cli/commit/827f671eff958351d191f29d284b350a3aad66f6) Thanks [@Domiii](https://github.com/Domiii)! - Prevent recording uploads from hanging when the Replay connection closes.

## 0.3.13

### Patch Changes

- [#655](https://github.com/replayio/replay-cli/pull/655) [`490dab1`](https://github.com/replayio/replay-cli/commit/490dab1c3223901b5c2c6abbb65ec2060ab021c2) Thanks [@michaelfward](https://github.com/michaelfward)! - internal: add a way to attribute the client origin of the outbound traffic to Replay services

## 0.3.12

### Patch Changes

- [#650](https://github.com/replayio/replay-cli/pull/650) [`984ee77`](https://github.com/replayio/replay-cli/commit/984ee77df9fbcec8e1e412df370d78b8feeeb42c) Thanks [@bhackett1024](https://github.com/bhackett1024)! - Support proxy environment variables

## 0.3.11

### Patch Changes

- [#636](https://github.com/replayio/replay-cli/pull/636) [`34bc229`](https://github.com/replayio/replay-cli/commit/34bc229cc77dff7a3cd4215868102a4545311d48) Thanks [@Andarist](https://github.com/Andarist)! - Removed usage of LaunchDarkly from the codebase

## 0.3.10

### Patch Changes

- [#624](https://github.com/replayio/replay-cli/pull/624) [`82852c2`](https://github.com/replayio/replay-cli/commit/82852c2d1e9f58c7036a8c0ab5b50e8ef79efa3e) Thanks [@bvaughn](https://github.com/bvaughn)! - Improve async initialization and teardown logic

## 0.3.9

### Patch Changes

- [#594](https://github.com/replayio/replay-cli/pull/594) [`78f5c72`](https://github.com/replayio/replay-cli/commit/78f5c72a62a38772cad90cccf1283b80eea49b61) Thanks [@miriambudayr](https://github.com/miriambudayr)! - Add missing stack-utils dependencies

## 0.3.8

### Patch Changes

- [#573](https://github.com/replayio/replay-cli/pull/573) [`9494138`](https://github.com/replayio/replay-cli/commit/9494138fe6235fd365ce952be384524d30415f21) Thanks [@hbenl](https://github.com/hbenl)! - Log broken entries when reading the recordings.log file

## 0.3.7

### Patch Changes

- Updated dependencies [[`40beb19`](https://github.com/replayio/replay-cli/commit/40beb199c1d1dec640611fec0e04e911e24b5fe3)]:
  - @replayio/replay@0.22.10
  - @replayio/test-utils@3.0.5

## 0.3.6

### Patch Changes

- Updated dependencies []:
  - @replayio/replay@0.22.9
  - @replayio/test-utils@3.0.4

## 0.3.5

### Patch Changes

- Updated dependencies [[`40a1ec8`](https://github.com/replayio/replay-cli/commit/40a1ec8a828b398605c3855746d675bea3090d0c)]:
  - @replayio/test-utils@3.0.3
  - @replayio/replay@0.22.8

## 0.3.4

### Patch Changes

- Updated dependencies [[`0488c9f`](https://github.com/replayio/replay-cli/commit/0488c9f9cbffe33b1a52b1109c7765802a0ed304)]:
  - @replayio/test-utils@3.0.2

## 0.3.3

### Patch Changes

- Updated dependencies [[`a6f8f10`](https://github.com/replayio/replay-cli/commit/a6f8f105654b39c5c457dfac91c5169f0ba6cc04)]:
  - @replayio/test-utils@3.0.1

## 0.3.2

### Patch Changes

- Updated dependencies [[`34b1ba7`](https://github.com/replayio/replay-cli/commit/34b1ba705d5c6918333482707b5232fc8edf6170), [`8343abe`](https://github.com/replayio/replay-cli/commit/8343abe8f74fc67ef4fd374d943b73fdcead5a5c), [`34b1ba7`](https://github.com/replayio/replay-cli/commit/34b1ba705d5c6918333482707b5232fc8edf6170), [`d56ebda`](https://github.com/replayio/replay-cli/commit/d56ebda0a761ee6cf531a1e86d0fa99f7f192df5), [`8343abe`](https://github.com/replayio/replay-cli/commit/8343abe8f74fc67ef4fd374d943b73fdcead5a5c)]:
  - @replayio/replay@0.22.7
  - @replayio/test-utils@3.0.0

## 0.3.1

### Patch Changes

- Updated dependencies [[`c27e2af`](https://github.com/replayio/replay-cli/commit/c27e2afa983dab6668c90a7b4704ef42f4836ec7)]:
  - @replayio/test-utils@2.1.2
  - @replayio/replay@0.22.6
