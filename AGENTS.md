# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js App Router portfolio site. Keep the top level for configuration and documentation. Use the existing layout:

- `app/` holds routes, page components, styles, and editable content.
- `public/` holds static files served as-is, such as images and favicon assets.
- `tests/` holds automated tests for important application behavior.

Group a feature's components, styles, and tests near one another where that improves discoverability. Do not commit generated build output or dependency directories.

## Build, Test, and Development Commands

Use the scripts in `package.json`:

- `npm install` - install dependencies, including Anime.js.
- `npm run dev` - start the local development server.
- `npm run build` - create a production build.
- `npm test` - run automated tests.
- `npm run lint` - check code-quality rules.

On this Windows setup, use `npm.cmd` if PowerShell blocks `npm.ps1`. Prefer `npm run <script>` over undocumented commands.

## Coding Style & Naming Conventions

Use 2-space indentation for HTML, CSS, JSON, and TypeScript. Use PascalCase for React components, camelCase for variables and functions, and kebab-case for filenames and asset names. Keep personal copy in `app/content.ts`; use small, descriptive components. Run ESLint before opening a pull request.

## Testing Guidelines

Use `*.test.ts` or `*.test.tsx` for tests. Test user-visible behavior, important edge cases, and reduced-motion fallbacks rather than implementation details. Add coverage for new functionality and bug fixes, then run `npm test` and `npm run lint`.

## Commit & Pull Request Guidelines

The repository has no commit history yet. Use concise imperative subjects, such as `Add responsive project grid` or `Fix contact form validation`. Keep commits focused. Pull requests should explain the change, note testing performed, link relevant issues, and include screenshots for visual changes.

## Security & Configuration

Never commit secrets, API keys, or local environment files. Keep local values in `.env` files, provide safe placeholders in `.env.example`, and document each required variable.
