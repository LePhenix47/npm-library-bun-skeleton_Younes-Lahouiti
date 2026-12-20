# @lephenix47/[PACKAGE NAME]

Description.

## Install

```sh
npm install @lephenix47/[PACKAGE NAME]
```

## Usage

```ts
import { greet } from "@lephenix47/[PACKAGE NAME]";
```

## Development

```sh
bun install
bun run build       # dist/: bundled JS + .d.ts
bun run typecheck
bun test
```

## Release

One-time setup, with npm Trusted Publishing (no token):

1. Publish the first version by hand: `npm login`, then `npm publish --access public`.
2. On npmjs.com, in the package's settings, add a Trusted Publisher: GitHub Actions, this repo, workflow `publish.yml`.

```sh
bun run release:patch   # or release:minor / release:major
```

`bun pm version` bumps the version, commits and tags it (it refuses a dirty tree), then the tag gets pushed. The tag starts the "Publish to npm" workflow, which typechecks, tests, builds, publishes (provenance is added automatically), then creates the GitHub Release with generated notes.

Every push and pull request also runs the CI workflow: typecheck, tests, build.
