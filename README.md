# JavaScript Utility Library: Unit Testing

[![Coverage Status](https://coveralls.io/repos/github/Jakub-Marciszonek/VIII-Deployment/badge.svg?branch=main)](https://coveralls.io/github/Jakub-Marciszonek/VIII-Deployment?branch=main)

A dependency-free JavaScript utility library written as ES Modules and
documented with JSDoc. This repository adds a prioritized set of unit tests,
a GitHub Actions workflow that runs them automatically, and coverage reporting
with Coveralls.

## Library overview

The library has 10 modules under `src/`:

`arrays`, `collections`, `conversion`, `dates`, `logic`, `math`, `misc`,
`objects`, `strings`, `validation`

## Chosen application: SpendLog

SpendLog is a small, imaginary personal expense tracker. The user adds
expenses (description, amount, category, date) and the app shows total and
average spending, the biggest expense, spending per category, and readable
dates. It also validates input: no empty descriptions, no non-numeric amounts,
and amounts must be within a sensible range (0.01 to 100000).

The app is not implemented. It only guides which library functions are most
important.

## Prioritization (MoSCoW)

The library was prioritized by what SpendLog needs. Summary:

| Priority | What | Examples |
|---|---|---|
| **Must** | Calculations, input validation, grouping, date formatting | `sum`, `average`, `max`, `divide`, `roundTo`, `isNumber`, `inRange`, `isEmptyString`, `groupBy`, `formatDate` |
| **Should** | Helpers with native fallbacks, cleaning and sorting | `min`, `trim`, `capitalize`, `isSameDay`, `sortAscending`, `toPercent`, `generateId` |
| **Could** | Useful as the app grows | `objects/*`, `misc/colorUtils`, `misc/fileUtils`, `dates/addDateUtils`, conversion helpers |
| **Won't** | Not relevant to expenses | temperature and time conversion, `logic/*`, advanced math, email and password validation, URL utilities |

The full table with reasons for each file is in
[PRIORITIZATION.md](PRIORITIZATION.md).

## Tested functions

The 10 most critical functions have extensive unit tests:

| Function | File | Test file |
|---|---|---|
| `sum`, `average`, `max` | `src/math/statisticsUtils.js` | `tests/statisticsUtils.test.js` |
| `divide` | `src/math/basicMathUtils.js` | `tests/mathUtils.test.js` |
| `roundTo` | `src/math/roundingUtils.js` | `tests/mathUtils.test.js` |
| `isNumber`, `inRange` | `src/validation/numberValidationUtils.js` | `tests/validation.test.js` |
| `isEmptyString` | `src/validation/stringValidationUtils.js` | `tests/validation.test.js` |
| `groupBy` | `src/collections/groupCollectionUtils.js` | `tests/groupBy.test.js` |
| `formatDate` | `src/dates/formatDateUtils.js` | `tests/formatDate.test.js` |

Each function is tested for normal use, edge cases (empty input, single
element, negatives, decimals, boundaries), invalid input, and that inputs are
not mutated. Tests whose expected behavior is not defined in the library
documentation are marked `UNSPECIFIED` in the test names.

`tests/loadAllSource.test.js` imports every file in `src/` so that the
coverage report includes the untested files too.

AI assistance was used to brainstorm test cases. Every test was run locally and
checked against the actual function behavior.

## Running the tests

Requires Node.js 22 or newer.

```bash
npm test
```

Run a single test file:

```bash
node --test tests/validation.test.js
```

Run with coverage:

```bash
node --test --experimental-test-coverage --test-coverage-include="src/**"
```

The tests use Node's built-in `node:test` runner, so there is nothing to
install.

## Continuous integration

The workflow in `.github/workflows/` runs on every push and pull request. It
checks out the repository, sets up Node, runs the tests with coverage, and
uploads the LCOV report to [Coveralls](https://coveralls.io).

## Coverage

Coverage is line coverage reported by Node and shown on Coveralls. It is
relatively high because comments, blank lines and top-level code in loaded
files count as covered. The function bodies of untested functions stay
uncovered. Only the 10 prioritized functions have dedicated tests, so the
number does not mean the whole library is tested.

## Bugs found by the tests

- `groupBy` overwrote earlier items with the same key instead of collecting
  them into an array. Fixed to push each item into an array per key.
- `sum` threw an error on an empty array because `reduce` had no initial value.
  Fixed by starting from `0`.
- `formatDate` returned `NaN-NaN-NaN` for an invalid date. It now throws a
  `TypeError`.

## Project structure

```
.
├── .github/workflows/   GitHub Actions workflow
├── src/                 the utility library
├── tests/               unit tests
├── PRIORITIZATION.md    app description and MoSCoW prioritization
├── package.json
└── README.md
```[![Coverage Status](https://coveralls.io/repos/github/Jakub-Marciszonek/VIII-Deployment/badge.svg?branch=main)](https://coveralls.io/github/Jakub-Marciszonek/VIII-Deployment?branch=main)
