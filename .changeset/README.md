# Releasing svelte-stripe

Run `pnpm exec changeset` for changes that affect package users. Choose patch for a fix, minor for a new feature or major for a breaking change. Describe the change and any migration steps, then commit the generated Markdown file with your PR. Skip docs and tooling changes that don't affect users.

On `main`, Changesets collects pending notes into a **Version Packages** PR. Review the version and `CHANGELOG.md` there instead of editing them in feature PRs. Merge when ready to release. With no pending notes, the workflow publishes an unpublished version to npm after `prepublishOnly` builds and validates the package.

## One-time setup

1. In [GitHub Actions settings](https://github.com/joshnuss/svelte-stripe/settings/actions), enable **Allow GitHub Actions to create and approve pull requests**. Leave the default token permissions read-only.
2. Once `release.yml` is on `main`, open [npm package settings](https://www.npmjs.com/package/svelte-stripe/access) and add a GitHub Actions trusted publisher. Use owner `joshnuss`, repository `svelte-stripe`, workflow filename `release.yml` and no environment. Allow `npm publish`. No npm token is needed.
