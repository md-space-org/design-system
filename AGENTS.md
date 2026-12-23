# Repository Guidelines

This design system is starting from an empty workspace. The conventions below are provisional. Update this guide as the project adopts a framework, tooling, and a review process.

## Project Structure

Create directories as needed. Keep each component’s implementation, styles, examples, and tests together under `src/components/<ComponentName>/`. For example, a button and its tests belong in `src/components/Button/`.

Store shared design values such as colors, spacing, and typography in `src/tokens/`. Place reusable icons and fonts in `assets/`. Document the source and license of third-party assets.

## Development and Build Commands

No build, development, or test commands are configured yet. When introducing tooling, document the required runtime version and exact commands for installing dependencies, starting a local preview, building, and running tests. Verify the instructions from a clean checkout.

## Coding Style and Naming

Use two spaces for indentation in JSON and CSS. Use PascalCase for component names and directories, and lowercase hyphenated names for CSS custom properties, such as `--color-text-muted`. Reuse existing tokens before adding new values. Document formatting and linting commands when those tools are added.

## Testing Guidelines

Keep tests beside the component using the pattern `<ComponentName>.test.<extension>`. Cover public behavior, including keyboard interaction, focus, and disabled states where applicable. Check visual changes in the component examples. No test framework or coverage threshold has been selected.

## Commits and Pull Requests

Git history is unavailable in this workspace. Use short, imperative commit subjects such as `Add keyboard navigation to Tabs`. In each pull request, explain the change, link any related issue, and list the checks performed. Include before-and-after screenshots for visual changes and migration instructions for breaking changes.
