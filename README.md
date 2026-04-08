# Playwright TCoE Framework (TypeScript)

A scalable Testing Center of Excellence (TCoE) framework built using Playwright, designed to support UI, API, and Performance testing with integrated reporting and CI/CD.

---

## Overview

This framework provides a standardised, reusable testing solution for teams transitioning from manual testing to automation.

It enables:

* UI automation (end-to-end testing)
* API testing (fast feedback loops)
* Performance testing (k6)
* Centralised reporting (Allure)
* CI/CD integration (GitHub Actions)

---

## Tech Stack

* Playwright (TypeScript) – UI + API automation
* k6 – Performance testing
* Allure Reports – Reporting and insights
* GitHub Actions – CI/CD pipeline

---

## Project Structure

```bash
tcoe-playwright-framework/
│
├── tests/
│   ├── web/                # UI tests
│   ├── api/                # API tests
│   └── fixtures/           # Shared setup
│
├── pages/                  # Page Object Models
├── utils/                  # Helpers and reusable logic
├── config/                 # Environment configs
├── performance/            # k6 scripts
├── reports/                # Allure results and reports
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── .github/workflows/
```

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd tcoe-playwright-framework
```

---

### 2. Install Dependencies

```bash
npm install
npx playwright install
```

---

### 3. Install Allure (Global)

```bash
npm install -g allure-commandline
```

---

### 4. Install k6 (if not installed)

Mac:

```bash
brew install k6
```

Windows:

```bash
choco install k6
```

Linux:

```bash
sudo apt install k6
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

---

### Run UI Tests Only

```bash
npm run test:web
```

---

### Run API Tests Only

```bash
npm run test:api
```

---

### Run Performance Tests

```bash
npm run test:perf
```

---

## Allure Reporting

### Generate Report

```bash
npm run allure:generate
```

### Open Report

```bash
npm run allure:open
```

---

## CI/CD Pipeline

The project includes a GitHub Actions pipeline that:

* Runs tests on every push and pull request
* Generates Allure reports
* Uploads reports as build artifacts

Pipeline file:

```bash
.github/workflows/playwright.yml
```

---

## Testing Strategy

### UI Testing

* Page Object Model (POM)
* Covers critical user journeys
* Cross-browser support

### API Testing

* Uses Playwright request context
* Validates status codes and responses

### Performance Testing

* Uses k6 scripts
* Simulates concurrent users
* Measures response times

---

## TCoE Principles Applied

This framework aligns with Testing CoE best practices:

* Standardised structure across teams
* Reusable components and utilities
* CI/CD-first approach
* Shift-left testing (API and UI together)
* Scalable for multiple squads

---

## Future Enhancements

* Environment-based configuration (dev, qa, prod)
* Test tagging strategy (smoke, regression)
* Docker support
* Grafana dashboards for k6 metrics
* Test data management layer
* Mocking and service virtualization

---

## Contribution Guidelines

1. Follow folder structure and naming conventions
2. Use Page Object Model for UI tests
3. Keep tests independent and reusable
4. Add meaningful assertions
5. Ensure tests pass locally before pushing

---

## Author

Thabiso Ditabe
QA Transformation | Automation | Performance Testing

---

## License

This project is for internal and educational use. Adapt as needed for enterprise environments.
