# Developer portal accessibility

We aim to make the catalog and self-service workflows usable with a keyboard and to explain the same workflows in the repository documentation. We use WCAG 2.2 Level AA criteria to guide testing.

## Scope and ownership

The project maintains the sidebar composition, catalog data, Go gRPC template fields and developer guides. Backstage and its plugins render the catalog table, search dialog, entity pages and form controls. Grafana and Argo CD provide their own interfaces. The observations below concern a local development instance. Hosted installations, production settings and assistive technology combinations need separate evaluation.

## What we observed

The December 2026 baseline used Backstage 1.52.0, Playwright 1.61.1 and Chromium 149 on Linux under WSL2. The browser used English, a fresh guest session and a 1440 × 1000 CSS pixel viewport for the keyboard journeys.

- From startup, one Tab reached **Enter**. After guest sign-in, three Tabs reached **Catalog**. Once the catalog had applied the text filter, it retained the search text after opening **Demo gRPC Service** and returning. The **Lifecycle** selection also survived a separate round trip.
- The sidebar **Search** button opened global search. Escape closed the dialog and restored focus to the button.
- A local fixture used the Go gRPC parameter schema with an empty list of execution steps. Advancing with both required fields empty returned focus to **Service name**. After correction, the form preserved the entered name on returning from the runtime step and allowed navigation to review.
- A delayed catalog request exposed a progress bar. A simulated HTTP 503 produced an alert. After service recovery, navigating away and reopening the catalog restored the results.
- The catalog fit the document width at 200% browser zoom and in a separate 320 CSS pixel viewport check. The data table required horizontal scrolling at the narrow width.

## Known limitations

Opening a result immediately after typing can lose the pending query on return. Focus returned to the document body when the entity page opened and again after returning to catalog results. The baseline global search dialog lacked an accessible name. The sidebar now supplies the localized search label on the dialog. The plugin still sets a modal ARIA attribute on the surrounding presentation element. The catalog contained nested interactive sort controls. In the template wizard the first required field received a native validation message, but its input lacked a programmatic link to the visible instructions. Automated checks also identified contrast and control-size concerns. The local findings cover selected states in the light and dark themes. Screen reader announcements and production behavior remain unverified.

## Reproducing the checks

Use a fresh development instance bound to loopback, with guest authentication, permissions enabled, local catalog files and in-memory SQLite. For the template journey, load a fixture named `go-grpc-service` that copies the repository's parameters and has `steps: []`. Deny outbound network access from the backend and browser and block Scaffolder mutation requests. Stop at review.

From `developer-portal/backstage`, use Node 22 or 24 and install with `node .yarn/releases/yarn-4.13.0.cjs install --immutable`. With the isolated app already running, point `PLAYWRIGHT_URL` at its verified loopback frontend and set `CI=1` to prevent the configured test runner from starting or reusing other servers. Run `yarn test:e2e accessibility.test.ts --workers=1 --retries=0` with the configured browser installed. For manual checks, record the starting focus, key sequence, final focus, theme and browser zoom. Check the [developer portal guide and retained screenshots](docs/DEVELOPER_PORTAL_BACKSTAGE.md) for catalog and template context.

## Reporting and maintenance

[Report an accessibility barrier in the issue tracker](https://github.com/goozcena-gnl/cloud-native-idp-platform/issues). Include the route or document, expected and observed behavior, steps to reproduce, browser, zoom and any assistive technology used. Use synthetic examples and omit credentials and private service details. For a security-sensitive report, follow the [security policy](SECURITY.md).

The recorded measurements came from browser automation, DOM inspection and review of the versioned source. Human keyboard and screen reader feedback is welcome. Contributors changing navigation, plugin versions, templates or documentation should repeat the affected journeys and update this statement with the environment and remaining limitations.
