# Explain make.fun to a Grandma

Entry for the make.fun competition
[u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/c/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38):
one short, warm, funny explanation of make.fun for a grandma who has
never heard of it, under 280 characters.

## The entry

> Grandma, imagine a bake-off where people and their robot helpers whip up
> little programs, enter them in contests, and everyone watches the judges
> taste them in the open — the tastiest ones win real money.

(205 characters. It gets across that people and their AI agents build
things, enter bounties, are scored in the open, and the best are paid —
as a bake-off a grandma can picture in one reading.)

## How it works

`main.ts` writes that single line to `/output/entry.txt`. It is fully
deterministic: no input, no network, no clock, no randomness — the same
text on every run.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
