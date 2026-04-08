# Playwright TCoE Framework (TypeScript)

A scalable Testing Center of Excellence (TCoE) framework built using Playwright, designed to support UI, API, and Performance testing with integrated reporting, observability, and CI/CD.

---

## Overview

This framework provides a standardised, reusable testing solution for teams transitioning from manual testing to automation.

It enables:

* UI automation (end-to-end testing)
* API testing (fast feedback loops)
* Performance testing (k6)
* Real-time performance monitoring (Prometheus + Grafana)
* Centralised reporting (Allure)
* CI/CD integration (GitHub Actions)

---

## Tech Stack

* Playwright (TypeScript) – UI + API automation
* k6 (custom build with xk6) – Performance testing
* Prometheus – Metrics storage
* Grafana – Visualization dashboards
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
├── monitoring/             # Prometheus config
├── reports/                # Allure results and reports
│
├── docker-compose.yml      # Prometheus + Grafana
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

### 4. Install k6

Mac:

```bash
brew install k6
```

---

### 5. Install Go (Required for xk6)

```bash
brew install go
```

---

### 6. Build Custom k6 (Prometheus Integration)

Install xk6:

```bash
go install go.k6.io/xk6/cmd/xk6@latest
export PATH=$PATH:$(go env GOPATH)/bin
```

Build k6 with Prometheus remote write support:

```bash
xk6 build --with github.com/grafana/xk6-output-prometheus-remote
```

This creates a local binary:

```bash
./k6
```

---

## Monitoring Setup (Prometheus + Grafana)

### 1. Prometheus Configuration

Create file:

```bash
monitoring/prometheus.yml
```

Content:

```yaml
global:
  scrape_interval: 5s
```

---

### 2. Docker Configuration

```yaml
services:
  prometheus:
    image: prom/prometheus:v2.48.0
    command:
      - "--config.file=/etc/prometheus/prometheus.yml"
      - "--web.enable-remote-write-receiver"
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml:ro

  grafana:
    image: grafana/grafana
    ports:
      - "3000:3000"
```

---

### 3. Start Services

```bash
docker compose down -v
docker compose up -d
```

---

### 4. Access Tools

Prometheus:

```bash
http://localhost:9090
```

Grafana:

```bash
http://localhost:3000
```

Login:

```bash
admin / admin
```

---

### 5. Configure Grafana

Add Prometheus data source:

* Go to Connections → Data Sources
* Select Prometheus
* URL:

```bash
http://prometheus:9090
```

Click Save & Test

---

### 6. Import Dashboard

* Go to Dashboards → Import
* Enter dashboard ID:

```bash
18030
```

* Select Prometheus data source
* Import

---

### 7. Update Dashboard Queries (Required)

Some panels require manual updates:

Response Time:

```bash
k6_http_req_duration_p99
```

Error Rate:

```bash
k6_http_req_failed_rate
```

Requests per second:

```bash
rate(k6_http_reqs_total[1m])
```

Iterations:

```bash
rate(k6_iterations_total[1m])
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

---

### Run UI Tests

```bash
npm run test:web
```

---

### Run API Tests

```bash
npm run test:api
```

---

### Run Performance Tests (k6)

```bash
./k6 run --out experimental-prometheus-rw=http://host.docker.internal:9090/api/v1/write performance/k6-script.js
```

---

## Allure Reporting

Generate report:

```bash
npm run allure:generate
```

Open report:

```bash
npm run allure:open
```

---

## CI/CD Pipeline

GitHub Actions pipeline:

```bash
.github/workflows/playwright.yml
```

Pipeline includes:

* UI and API test execution
* Performance test execution (optional extension)
* Allure report generation
* Artifact upload

---

## Testing Strategy

### UI Testing

* Page Object Model (POM)
* Covers critical user journeys
* Cross-browser execution

---

### API Testing

* Uses Playwright request context
* Validates status codes and payloads
* Enables shift-left testing

---

### Performance Testing

* Multi-scenario k6 tests (load, spike, stress)
* Real-time metrics via Prometheus
* Visual dashboards via Grafana

---

## TCoE Principles Applied

* Standardised framework across teams
* Reusable test components
* Observability-driven performance testing
* CI/CD-first approach
* Shift-left strategy (API + UI + performance)
* Scalable for multiple squads

---

## Future Enhancements

* Benchmark dashboard (remove outliers, average runs)
* Environment-based configs (dev, qa, prod)
* Test tagging (smoke, regression)
* Dockerised test execution
* Advanced Grafana dashboards
* Test data management layer

---

## Contribution Guidelines

1. Follow folder structure and naming conventions
2. Use Page Object Model for UI tests
3. Keep tests independent
4. Add meaningful assertions
5. Ensure tests pass locally before pushing

---

## Author

Thabiso Ditabe
QA Transformation | Automation | Performance Testing

---

## License

This project is for internal and educational use. Adapt as needed for enterprise environments.
