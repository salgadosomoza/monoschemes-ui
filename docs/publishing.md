<a name="guía-de-primera-publicación-en-npm"></a>

# First npm release guide

This guide prepares the public release of `@monoschemes/ui@0.1.0` after the agent package has been completed and reviewed. Commit and push the release before publishing. Do not publish from an unreviewed working session.

<a name="1-preparar-la-cuenta-y-la-organización"></a>

## 1. Prepare the account and organization

1. Create or verify an account on [npmjs.com](https://www.npmjs.com/signup) and confirm its email address.
2. Enable two-factor authentication (2FA) for authorization and writes. npm requires 2FA or a granular token with 2FA bypass to publish. Prefer interactive publishing with 2FA.
3. On npmjs.com, create the `monoschemes` organization on the free public package plan or confirm that you already have access.
4. Do not create or store npm tokens in the repository. Use the interactive flow for the first release.

<a name="2-iniciar-sesión-y-comprobar-el-acceso"></a>

## 2. Sign in and verify access

In Terminal, run the following.

```sh
npm login --auth-type=web
npm whoami
```

Complete the browser sign-in and 2FA challenge. Confirm that `npm whoami` shows the expected account and that the account belongs to `monoschemes`.

<a name="3-preparar-la-versión"></a>

## 3. Prepare the release

Before releasing `0.1.0`, confirm that step 2 is complete and reviewed. Verify that the package includes the agent docs and `llms.txt`, that the component contract has been expanded, and that the consumer skill is ready. Then run the following.

```sh
npm run lint
npm run test:run
npm run typecheck
npm run build
npm run check:dist
npm pack --dry-run
```

Check that the package contains `dist/`, `README.md`, `LICENSE`, `docs/agent-package/AGENTS.md`, `docs/agent-package/patterns.md`, `skills/monoschemes-ui/SKILL.md`, `src/tokens/components.json`, `src/tokens/tokens.json`, `llms.txt`, and `package.json`. Check that tests, stories, secrets, and working files are excluded. Confirm that `package.json` declares `name: "@monoschemes/ui"`, `version: "0.1.0"`, `private: false`, and `publishConfig.access: "public"`.

Prepare the release in a change reviewed by Carlos. Publish only after committing and pushing that release.

<a name="4-publicar-la-primera-versión-pública"></a>

## 4. Publish the first public release

Once the release and package are ready, run this from the repository root.

```sh
npm publish --access public
```

Complete the interactive 2FA challenge. The `--access public` flag is required to make the first publication of an organization-scoped package public.

<a name="5-comprobar-la-publicación"></a>

## 5. Verify the release

```sh
npm view @monoschemes/ui version
npm view @monoschemes/ui dist.tarball
npm install @monoschemes/ui@0.1.0
```

Check that the published version is `0.1.0`, install it in a clean project, and verify component imports and `@monoschemes/ui/style.css`. Also check the public package page at `https://www.npmjs.com/package/@monoschemes/ui`.

<a name="referencias-oficiales"></a>

## Official references

- [Creating an npm organization](https://docs.npmjs.com/creating-an-organization/)
- [Creating and publishing a public scoped package](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/)
- [npm login](https://docs.npmjs.com/cli/login/)
- [Two-factor authentication and publishing](https://docs.npmjs.com/requiring-2fa-for-package-publishing-and-settings-modification/)
- [Reviewing package contents with `npm pack --dry-run`](https://docs.npmjs.com/cli/pack/)
