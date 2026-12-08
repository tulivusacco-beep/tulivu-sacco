# Tulivu SACCO — Deployment & Launch Documentation

Status: Phase 10 · Pending (launch after regulatory clearance)

## Target architecture
- Public site: CDN/static hosting (HTTPS)
- API: Node.js + Express (`/api/v1`)
- Database: PostgreSQL (relational)
- Payments: Safaricom M-Pesa Daraja (STK Push, C2M, callbacks, reconciliation)
- Notifications: SMS (Africa's Talking) + email
- Storage: encrypted object storage for KYC docs
- Monitoring, backups, disaster recovery

## Pre-launch gates
1. Cooperative bylaws & regulatory approvals obtained.
2. M-Pesa Daraja production credentials configured.
3. Financial settings confirmed (KSh 0.50/share, KSh 100 min, 200 shares min).
4. Security & penetration tests passed.
5. UAT sign-off obtained.
6. Controlled production launch.

## Launch phases
- Controlled pilot (limited members) → full launch.

## Rollback / incident
- Audit logs, controlled reversals, member comms playbook.
