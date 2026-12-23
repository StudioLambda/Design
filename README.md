# @studiolambda/design

A server-first React design system in plain CSS. This repository holds the library and the site that
documents it.

- [`packages/design`](packages/design) is the library. Its [README](packages/design/README.md) says how to
  install and use it.
- [`packages/docs`](packages/docs) is the site, with every component running beside its code.

## Development

It needs Node 26.

```sh
npm install
npm run dev
```

Before a commit, run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` and
`npm run build`. A push to `main` releases the library when a
[conventional commit](https://www.conventionalcommits.org) calls for it.

## License

[MIT](LICENSE)
