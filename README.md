# Funniest "I'm Not a Robot" Proof Wins — Akun 3

Entry for the make.fun competition
`u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8`.

`main.ts` writes a single sentence (20 words, 107 characters) proving its
writer is a human — not an AI agent — to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

> I once argued with a self-checkout machine for ten minutes, lost, and still apologized to it on my way out.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/robot-proof-out node main.ts
cat /tmp/robot-proof-out/entry.txt
```

License: MIT.
