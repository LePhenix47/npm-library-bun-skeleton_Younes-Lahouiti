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

One-time setup: add an `NPM_TOKEN` repository secret on GitHub (npmjs.com > Access Tokens > Granular, "Read and write").

```sh
bun run release:patch   # or release:minor / release:major
```

`bun pm version` bumps the version, commits and tags it (it refuses a dirty tree), then the tag gets pushed. The tag starts the "Publish to npm" workflow, which typechecks, tests, builds and publishes with provenance.

Every push and pull request also runs the CI workflow: typecheck, tests, build.
