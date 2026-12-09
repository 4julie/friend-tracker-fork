# Friend Tracker Fork 1 - Agent Guide

## Project purpose

This is an Obsidian community-plugin fork. The runtime plugin is the root-level
`main.js`, `manifest.json`, and `styles.css`; TypeScript source lives in `src/`.
The plugin ID is `friend-tracker-fork-1` and must remain unique so it can coexist
with the upstream `friend-tracker` plugin.

## Local development

Install dependencies once per checkout:

```powershell
npm ci
```

Use the watch build while developing:

```powershell
npm run dev
```

It watches `src/` and writes a development `main.js` to the repository root.
After source changes, reload Obsidian (or toggle the plugin off and back on) to
load the rebuilt bundle.

For a live vault install, the vault plugin directory may be a Windows junction
to this checkout. In that setup, do not copy release files by hand: edit source,
let `npm run dev` rebuild, then reload Obsidian. `data.json` contains local
plugin settings and is intentionally ignored by Git. Do not commit it.

## Contact behavior

- Contacts are Markdown files directly inside the configured `contactsFolder`.
- A contact needs YAML frontmatter with a `name` for the custom contact view.
- The optional **Open contacts in Friend Tracker view** setting redirects normal
  file opens for qualifying contacts into the custom view.
- Plugin-initiated **Edit markdown** opens must stay in the normal Markdown
  editor. Preserve the one-shot bypass in `openContactFileInMarkdownView`; do
  not let the file-open redirect catch those opens.
- Be aware that other vault plugins, especially Templater folder templates, can
  modify a newly created contact after this plugin writes it. Diagnose that as
  vault configuration before changing contact-creation code.

## Verification

Before committing production changes, run:

```powershell
npm run build
git diff --check
```

`npm run build` type-checks the TypeScript code and generates the production
bundle. There is no automated test suite in this repository, so manually verify
affected behavior in Obsidian after reloading the plugin.

## Versioning and releases

Release version must stay synchronized across:

- `manifest.json` (`version`)
- `package.json` (`version`)
- `versions.json` (version to minimum Obsidian-version mapping)

Use this release sequence from an up-to-date `master`:

1. Update the three version locations.
2. Run `npm run build` and `git diff --check`.
3. Commit and push the release commit to `master`.
4. Create and push an annotated tag named `v<version>`.

```powershell
git tag -a vX.Y.Z -m "Release vX.Y.Z"
git push origin vX.Y.Z
```

Pushing a `v*` tag runs `.github/workflows/release.yml`. The workflow builds the
plugin and publishes a GitHub Release with `main.js`, `manifest.json`,
`styles.css`, and `friend-tracker-fork-1.zip`. The ZIP contains the correctly
named plugin folder and is the end-user installation artifact. Do not publish
GitHub's automatically generated source-code ZIP as the plugin package.

## Git workflow

- Keep `master` releasable and synchronize with `origin/master` before work.
- Use a feature branch for non-trivial changes unless the user explicitly asks
  for a direct fix on `master`.
- Do not overwrite or delete user vault data. Preserve an installed-plugin
  backup before replacing it with a junction or another development setup.
