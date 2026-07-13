---
slug: secure-file-storage
title: Secure File Storage
description: "An encrypted file storage service with server-side encryption, access control, and deduplication."
tech:
  - Node.js
  - Express
  - PostgreSQL
  - AWS S3
  - KMS
featured: true
status: Completed
year: 2025
cover: /projects/secure-file-storage/cover.png
---

# Secure File Storage — Case Study

## Overview

This service provides encrypted file uploads, server-side encryption via KMS, and a deduplication layer to avoid storing duplicate blobs. The design prioritizes confidentiality and secure key management.

## Architecture

- Client uploads encrypted blob → Service verifies metadata → Service stores blob in S3 with KMS-managed keys → Database stores metadata and deduplication index.

## Key Features

- Client-side encryption optional.
- Server-enforced ACLs.
- Deterministic chunking for deduplication.
- Per-file KMS-wrapped encryption keys.

## Security Controls

- KMS for encryption-at-rest keys.
- Fine-grained RBAC for access.
- Scan uploaded files for malware before storage (ClamAV in pipeline).

## CI/CD

- Build/test using GitHub Actions.
- Integration tests run in a disposable Postgres instance.

## Operational Notes

- Retention policies, lifecycle rules on S3.
- Key rotation strategies.

## Screenshots

- Admin console: `/projects/secure-file-storage/admin.png`
- Upload flow: `/projects/secure-file-storage/upload.png`

## Future Work

- Add client SDKs
- Add zero-knowledge proofs for content integrity
