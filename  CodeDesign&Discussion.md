# Code Design & Discussion

## Refactoring

Don’t hardcode anything the tests need; create it fresh per run. This prevents conflicts during parallel execution and reduces the maintenance required to keep static data aligned as validation rules evolve.

***Centralize in factories. A factory module with builder functions keeps generation logic in one place.
Every test calls the factory; nobody duplicates Faker logic inline. When the data shape changes, you fix it once.***

Seed for reproducibility. Mock/Fake data generators generate random data by default, so if a test fails in CI, it is not easy to reproduce locally, since the data that caused the failure is gone. The fix is to log the seed or the test data on every run and reuse it when needed

> **Note**
>A note about dynamic data. Dynamic data is not always the right choice. A core testing principle is controlled environment: the same test, executed repeatedly, should always produce the same result. Random data works against that.

>When, for example, generating a random email and asserting that the API returns it, the assertion becomes programmatic, asserting against the variable rather than a known expected value. That's fine for uniqueness checks, but it shifts the test away from verifying a specific behavior and toward verifying that the system echoes back whatever you sent. In that scenario, you're not really testing the data; you're testing the round-trip.

>For scenarios where the exact value matters — validation rules, formatting, boundary conditions, business logic, static controlled data is the better choice. knowing exactly what goes in and exactly what should come out. The test is deterministic, readable, and easy to debug when it fails.

>Practical Rule: use dynamic data for uniqueness and collision avoidance, use static controlled data for anything where the specific value drives the assertion.

## Playwright handles multiple browsers out of the box; everything is in the config:

````ts
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  { name: 'api',      testMatch: '**/api/**', use: {} },
]
````

## Parallel execution:

````ts
fullyParallel: true,
workers: process.env.CI ? 4 : 2,
````


## Sharding in CI 

### Sharding in GitHub Actions:

````groovy
strategy:
  matrix:
    shard: [1, 2, 3]
steps:
  - run: npx playwright test --shard=${{ matrix.shard }}/3
  
# After all shards finish:
  - run: npx playwright merge-reports ./blob-reports --reporter html
````

### Sharding in Jenkins:

````groovy
parallel {
  stage('Shard 1') { steps { sh 'npx playwright test --shard=1/3' } }
  stage('Shard 2') { steps { sh 'npx playwright test --shard=2/3' } }
  stage('Shard 3') { steps { sh 'npx playwright test --shard=3/3' } }
}
````

### Sharding in Supertest:

For Supertest, there’s no built-in sharding — but since Supertest tests run inside Playwright’s runner in this project, they inherit everything above automatically. The api project runs independently with no browser overhead, fully parallel, and shardable the same way.

If Supertest were running standalone outside Playwright — for example, in Jest — you’d use --testPathPattern to split files across jobs manually, or Jest’s --shard flag introduced in v29:

```bash
jest --shard=1/3
jest --shard=2/3
jest --shard=3/3
```

> **Note**
> Each shard must stash its results before finishing, otherwise the merge job has nothing to collect.
> Once all shards complete, the final job unstashes everything and combines it into a single report.
> Without that stash/unstash cycle, we'll get parallel execution but no unified reports.


