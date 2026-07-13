---
slug: smart-attendance
title: Smart Attendance
description: "An automated attendance system using facial recognition and automated scheduling for universities and training centers."
tech:
  - Python
  - OpenCV
  - Flask
  - Redis
featured: true
status: Prototype
year: 2023
cover: /projects/smart-attendance/cover.png
---

# Smart Attendance — Case Study

## Problem

Manual attendance is error-prone and time-consuming. Smart Attendance automates attendance capture using face embeddings and scheduled roll calls.

## Design

- Capture images from classroom cameras → extract embeddings → match against enrolled student embeddings → record attendance to Redis and persist to DB.

## Privacy & Ethics

- Enrollment is opt-in.
- Embeddings stored with encryption.
- Data retention policies respect institutional rules.

## Components

- Capture worker (OpenCV)
- Recognition service (Flask + face embeddings)
- Scheduler (cron-like service)

## Deployment

- Containerized services orchestrated via Docker Compose or Kubernetes for scale.

## Future Work

- Improve accuracy with better models
- Add differential privacy for aggregate reporting
