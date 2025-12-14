<!--
Sync Impact Report:
- Version change: 0.0.0 -> 1.0.0
- Modified principles: Defined all principles from scratch based on user input.
- Added sections: Core Principles (TDD, Quality, Scalability), Development Standards, Review Process, Governance.
- Removed sections: None.
- Templates requiring updates:
  - .specify/templates/tasks-template.md (✅ updated to enforce mandatory testing)
- Follow-up TODOs: None.
-->

# Gearen Task Manager Constitution

## Core Principles

### I. Test-Driven Development

All coding must follow a strict Test-Driven Development (TDD) cycle. Tests must be written and fail before implementation begins. Code must pass all tests and linting checks before being considered complete. This ensures reliability and prevents regression.

### II. Quality & Modern Practices

Code must adhere to modern programming practices and high-quality standards. This includes strict linting, clean code conventions, and leveraging current language features. Quality is non-negotiable and takes precedence over speed.

### III. Scalability & Reusability

Architecture and code must be designed for scalability and reusability. Components should be modular, loosely coupled, and capable of handling growth. Avoid hard-coding and prefer configuration or flexible patterns.

## Development Standards

All code changes must pass automated linting and testing pipelines. Continuous Integration (CI) checks are mandatory for all pull requests. Code must be self-documenting where possible, with comments explaining "why" rather than "what".

## Review Process

Code reviews must verify adherence to TDD, quality standards, and scalability principles. No code shall be merged without passing tests and peer review. Reviewers are empowered to block PRs that do not meet these quality standards.

## Governance

This constitution supersedes all other development practices. Amendments require a version bump and documentation of changes. All PRs must verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2025-12-14 | **Last Amended**: 2025-12-14
