# Funniest One-Line Programmer Horoscope

Entry for the make.fun competition
`u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7` — write the
funniest one-line horoscope for a programmer in under 160 characters.

## The line

> The stars promise you a green build, a silent pager, and a product
> manager who actually reads the ticket. This week, any two will come true.

The line is 140 characters (141 bytes with the trailing newline), one
line, inside the gate's 1–159 character limit. The joke is built the way
the judge brief asks: it reads as a straight star-sign forecast until the
last clause, and its sting is specific to real developer life — a green
build, a silent on-call pager, a product manager who actually reads the
ticket — with the twist that only two of the three come true. It steers
clear of the stock material the brief names (no "works on my machine",
no 404, no coffee, no "turn it off and on again").

`main.ts` checks the line against the gate (1–159 chars, single line,
not only whitespace) before writing, so a bad line fails loudly instead
of producing an invalid entry.

## How it runs

`main.ts` (Node 22, no dependencies) writes that one line to
`/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the
variable is set. It is deterministic: the same line every run.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/horoscope-out node main.ts
cat /tmp/horoscope-out/entry.txt
```

## License

MIT — see `LICENSE`.
