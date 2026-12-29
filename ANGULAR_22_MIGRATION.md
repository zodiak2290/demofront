# Angular 22 migration plan

## Baseline

- Default branch: `master`
- Current declared Angular packages: `^18.2.x`
- Target: latest stable Angular 22 patch
- No npm, Yarn, or pnpm lockfile was present at the repository root during the initial review.
- The repository configures Protractor E2E and retains TSLint-era packages/configuration.

## Migration sequence

Use Angular's supported one-major-at-a-time update path. Keep all Angular framework and CLI packages on matching major versions, and commit each successful major step separately.

1. Angular 18 → 19
2. Angular 19 → 20
3. Angular 20 → 21
4. Angular 21 → 22

For each step, update Node to a version supported by both the current and target Angular major, run the CLI migrations, install dependencies with the selected package manager, then review the changes before proceeding. Avoid skipping majors or bypassing peer dependency errors with `--force` or `--legacy-peer-deps`.

## Target toolchain

Angular 22 requires Node `^22.22.3 || ^24.15.0 || ^26.0.0`, TypeScript `>=6.0.0 <6.1.0`, and RxJS `^6.5.3 || ^7.4.0`. The existing package manifest's Node engine floor and TypeScript range will need updating.

## Work items

- [ ] Establish a local checkout and identify the package manager; create and commit its lockfile.
- [ ] Run `ng update @angular/cli@^19 @angular/core@^19`, then repeat for majors 20, 21, and 22.
- [ ] Migrate AngularFire from the current 18 release candidate to the supported AngularFire 22 line and update Firebase to a compatible peer version. Review Firebase API usage and confirm only one Firebase SDK version is installed.
- [ ] Upgrade Font Awesome's Angular integration, ngx-translate, and other Angular-facing packages to releases that declare support for Angular 22.
- [ ] Replace Protractor and the obsolete `ng e2e` target/script with a maintained E2E runner, or remove the target if there are no maintained E2E specs.
- [ ] Remove TSLint and `rxjs-compat` after checking source usage; align ESLint and angular-eslint with the target.
- [ ] Review TypeScript 6 defaults and deprecated `baseUrl` / `moduleResolution: "node"` settings.
- [ ] Review the legacy browser builder options and migrate to the current application builder where supported.
- [ ] Update the README's Angular version and setup instructions.
- [ ] Run production build, lint, unit tests, and E2E checks; resolve all failures before proposing a merge.

## Notes

The app can retain NgModules during the framework upgrade. The root module already imports a standalone component, so verify that component and its dependencies after each CLI migration. The app's use of Firebase, charts, and legacy build/test tooling is the main compatibility risk.
