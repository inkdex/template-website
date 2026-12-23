<!--
SPDX-FileCopyrightText: 2026 The Inkdex maintainers

SPDX-License-Identifier: CC-BY-SA-4.0
-->

# Contributing Guidelines

Before checking the contributing guidelines, please read through our [Code of Conduct][code-of-conduct].

These guidelines are specific to the Template Website. To contribute to an extension, read the [Contributing Guidelines of the registry repository][extensions-contributing-guidelines] instead.

## Table of Contents

- [Repository Conventions](#repository-conventions)
- [Website Conventions](#website-conventions)
- [Development Workflow](#development-workflow)
  - [Viewing the Website](#viewing-the-website)
  - [Adding a Title](#adding-a-title)
  - [Testing Changes](#testing-changes)
- [Support and Suggestions](#support-and-suggestions)

## Repository Conventions

- **Branch Naming:** Branches should follow the [Conventional Branch 1.0.0][conventional-branch-spec] specification.

- **Commit Messages:** Commit messages should follow the [Conventional Commits 1.0.0][conventional-commits-spec] specification, e.g. `fix(Titles): ...`.

- **Pull Requests:** Each pull request should be focused, clearly described, and linked to related issues when applicable.

- **AI Assistance:** Contributions made with the help of AI tools must follow the [AI Tool Use Policy][ai-tool-use-policy].

- **Licensing:** The repository follows the [REUSE Specification][reuse-specification], so every file needs license information. Add it as a comment at the top of the file, or in `REUSE.toml` if that isn't possible.

## Website Conventions

- **Static Files:** The website consists of plain HTML, CSS, and JavaScript. Don't add a build step, a framework, or dependencies.

- **File Structure:** Everything in `src` is deployed as is.

- **Page Structure:** The Content Template extension in [Template Extensions][template-extensions] relies on the structure of the pages, including their paths, class names, and `data-*` attributes. If a change to the structure requires changes to the extension, make those as well and link the pull requests to each other.

- **Links:** Links to pages and images have to be relative, as the website isn't hosted at the root of its domain.

- **Artwork:** Add artwork to `src/static`, state its artist and license in `REUSE.toml`, and link to the original post on the title page. Only add artwork that you're allowed to share.

## Development Workflow

### Viewing the Website

Open `src/index.html` in a browser. There is nothing to install or build.

### Adding a Title

1. Add the title page as `src/titles/TITLE_ID.html`, using an existing title page as a base.
2. Add a page for each chapter as `src/chapters/TITLE_ID/CHAPTER_ID.html`.
3. Add the title to `src/search/1.html`, which lists all titles.
4. Add the title to the page of each of its genres and tags in `src/genres` and `src/tags`.
5. Add the title to the lists it should appear in: `src/featured`, `src/popular`, `src/latest`, and `src/index.html`.

### Testing Changes

1. Open the changed pages in a browser and check that their links and images work.
2. Check that the Content Template extension still works with the changed pages.
3. Run `reuse lint` (requires the [REUSE tool][reuse-tool]) to check the license information. This also runs on every pull request.

Changes are deployed to GitHub Pages once they're merged into `main`.

## Support and Suggestions

You can also contribute by answering questions, reproducing bug reports, and giving feedback on suggestions in the [Q&A Discussions][q-a-discussions], the [issue tracker][issue-tracker], and our [Discord server][discord-server]. To ask a question, report a bug, or suggest an enhancement yourself, read the [Support Guidelines][support-guidelines].

[code-of-conduct]: https://github.com/inkdex/.github/blob/master/CODE_OF_CONDUCT.md
[extensions-contributing-guidelines]: https://github.com/inkdex/extensions/blob/master/.github/CONTRIBUTING.md
[conventional-branch-spec]: https://conventional-branch.github.io
[conventional-commits-spec]: https://www.conventionalcommits.org/en/v1.0.0
[ai-tool-use-policy]: https://github.com/inkdex/.github/blob/master/AI_TOOL_POLICY.md
[reuse-specification]: https://reuse.software/spec
[template-extensions]: https://github.com/inkdex/template-extensions
[reuse-tool]: https://github.com/fsfe/reuse-tool
[q-a-discussions]: https://github.com/inkdex/template-website/discussions/categories/q-a
[issue-tracker]: https://github.com/inkdex/template-website/issues
[discord-server]: https://discord.gg/inkdex
[support-guidelines]: SUPPORT.md
