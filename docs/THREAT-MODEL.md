# Initial Threat Model

**Scope:** Static prototype only. Reassess when backend, accounts, uploads or integrations are added.

## Assets
Source code and deployment credentials; institutional content and research integrity; future participant data; repository access and release pipeline; brand identity and reputation.

## Threats
Accidental secret disclosure; compromised maintainer account; malicious dependency; defacement or misleading content; phishing using the institutional name; abuse of future community/upload features; unauthorised exposure of personal data.

## Current controls
No secrets required by prototype; static local sample data; no accounts, payments, uploads or analytics; CI typecheck/build; security reporting guidance.

## Required before expansion
MFA and least privilege; dependency review; secret scanning; protected branches and reviewed changes; moderation and audit trail; secure authentication if accounts are introduced; input validation and rate limits for user content; backups and incident response; privacy impact assessment and retention controls.

This is preliminary and not a penetration test or security audit.
