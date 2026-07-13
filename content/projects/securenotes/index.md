---
slug: securenotes
title: SecureNotes
description: "A DevSecOps-first note-taking API with automated SAST and container scanning, and CI/CD gating."
tech:
  - Flask
  - Docker
  - GitHub Actions
  - Bandit
  - Trivy
featured: true
status: Completed
year: 2024
cover: /projects/securenotes/cover.png
---

# SecureNotes — Case Study

## Problem Statement

Note-taking applications are widely used but often overlook security. The goal of SecureNotes was to build a simple note API with security integrated into the SDLC rather than bolted on after development.

## Architecture Overview

Client → Flask app → Authentication layer → Database (SQLite/Postgres)

The app is containerized with Docker and deployed through a CI/CD pipeline that runs static analysis and container scans before permitting deploy.

(Place architecture diagram at `/projects/securenotes/architecture.png`)

## Authentication & Authorization

- Session/token-based login.
- Protected routes enforce ownership checks on notes.
- Role checks for read/write where appropriate.

## DevSecOps Pipeline

Bandit runs as a SAST step on every push to catch insecure Python patterns. Trivy scans the built Docker image for CVEs before publishing.

### Example GitHub Actions (annotated)

```yaml
name: CI
on: [push, pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install
        run: pip install -r requirements.txt
      - name: Lint
        run: flake8 .

  sast:
    needs: lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Bandit (SAST)
        run: bandit -r app/ -f json -o bandit-results.json
      - name: Upload Bandit results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: bandit-results
          path: bandit-results.json

  build:
    needs: [sast]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build image
        run: docker build -t ${{ github.repository }}:${{ github.sha }} .

  scan-image:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Trivy scan
        run: trivy image --exit-code 1 --severity HIGH,CRITICAL ${{ github.repository }}:${{ github.sha }}

  deploy:
    needs: scan-image
    runs-on: ubuntu-latest
    steps:
      - name: Deploy
        run: echo "deploy step — runs only if scans pass"
```

## CI/CD Workflow (summary)

push → lint → SAST (Bandit) → build image → Trivy container scan → (pass/fail gate) → deploy

## Security Features

- Authentication and authorization checks
- Encrypted/protected storage for sensitive fields
- Automated vulnerability scanning in CI
- Secure handling of secrets via encrypted GitHub secrets

## Screenshots

- App UI: `/projects/securenotes/ui.png`
- GitHub Actions pipeline passing: `/projects/securenotes/pipeline.png`

## Lessons Learned

- SAST tools produce false positives; triaging is essential.
- Pipeline speed vs. scan thoroughness requires tradeoffs.

## Future Work

- Add DAST integration
- Add secrets scanning (Gitleaks)
- Generate SBOMs during build
