# AoC 2026

This year I'm trying out Deno.

## Setup

- Nix with flakes enabled
- direnv + VS Code extension
- Deno VS Code extension

## Running

Inputs aren't committed to the repo so you'll need to source them. Save each day's input as `<day>/input.txt`.

```sh
direnv reload
deno run -R <day>/main.ts
```

## Tests

This command will run all `*_test.ts` files for the specified day.

```sh
deno test <day> --watch
```
