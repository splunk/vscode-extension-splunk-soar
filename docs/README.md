# Website

This website is built using [Docusaurus 3](https://docusaurus.io/).

Use the Node.js version in the repository's `.nvmrc` and its bundled npm version. Run the commands below from `docs/`.

### Dependency updates

Keep the `@docusaurus/*` packages on the same stable version. Run `npm audit` and `npm run build` after updating this project's `package-lock.json`.

The scoped Tinypool override fixes [the worker-options vulnerability](https://github.com/advisories/GHSA-5gmw-xhrv-c9v3) and [the run-options vulnerability](https://github.com/advisories/GHSA-85c8-ppgw-ccpr). Docusaurus 3.10.2 requires Tinypool 1.x, whose release line has no patched version. Remove the override when Docusaurus supports a patched Tinypool release. Validate changes to it with SSG worker threads enabled and at least two workers. The default build disables that path.

### Installation

```
$ npm ci
```

### Local Development

```
$ npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```
$ USE_SSH=true npm run deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
