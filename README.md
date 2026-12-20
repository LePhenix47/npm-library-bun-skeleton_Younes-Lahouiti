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

Needs a clean git tree and `npm login` (or a `NPM_CONFIG_TOKEN`).

```sh
bun run release:patch   # or release:minor / release:major
```

Each one bumps the version with `bun pm version` (commit + tag), pushes with the tag, then publishes. `prepublishOnly` typechecks and builds first.
