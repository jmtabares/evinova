# Automation Assessment

Small TypeScript test project using Playwright for UI tests and Supertest for API tests.

## Setup

Install dependencies:

```bash
npm install
```

Install the Playwright browser:

```bash
npx playwright install chromium
```

Create local env files from the templates:

```bash
cp .env.ui.example .env.ui
cp .env.api.example .env.api
```

## API Key

ReqRes requires an API key for requests.

Register on the ReqRes site to get a key:

```text
https://reqres.in
```

Then add the key to `.env.api`:

```bash
REQRES_BASE_URL=https://reqres.in
REQRES_API_KEY=your_key_here
```

## Commands

Run type-checking:

```bash
npm run type-check
```

Run all Playwright tests:

```bash
npm run test:e2e
```

Run only UI tests:

```bash
npm run test:ui
```

Run Playwright API tests:

```bash
npm run test:api
```

Run standalone Supertest API tests:

```bash
npm run test:api:standalone
```

Playwright writes the HTML report to `playwright-report/`.
Traces are kept only for failed Playwright tests.

