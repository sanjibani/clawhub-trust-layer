# ClawHub Trust Layer

> Security scanner, verified skills, and trust infrastructure for ClawHub/OpenClaw AI agents

## The Problem

ClawHub has 3,500+ skills, but a Snyk audit found:
- **13.4%** contain critical security issues
- **36%** have security flaws of some kind
- **230+** were outright malicious

The community consensus: *"the ecosystem is a mess"*

## The Solution

This project provides a **trust layer** for the ClawHub ecosystem — tools and skills that make the ecosystem safer, more reliable, and production-ready.

## Products Built

| # | Product | Description |
|---|---------|-------------|
| 1 | **Skill Security Scanner** | Scan any skill code for security issues before installing |
| 2 | **Verified Skill Bundles** | Curated, security-audited skills you can trust |
| 3 | **Reliable Integrations** | Production-grade integrations (Slack, Notion, Gmail, CRM) |
| 4 | **India Market Skills** | GST, Tally, UPI, IndiaMART, NSE/BSE, MCA21, EPFO |
| 5 | **Agent Orchestration** | Secure multi-agent coordination skills |
| 6 | **Cost Management** | Token tracking, cost estimation, smart model switching |
| 7 | **Trust Layer CLI** | The meta-product that ties it all together |

## Live Demo

- [Skill Security Scanner](https://ceanan.zo.space/skill-scanner)
- [Verified Skills](https://ceanan.zo.space/verified-skills)
- [Reliable Integrations](https://ceanan.zo.space/integrations)
- [India Market Skills](https://ceanan.zo.space/india-skills)
- [Agent Orchestration](https://ceanan.zo.space/agent-orchestration)
- [Cost Management](https://ceanan.zo.space/cost-management)
- [Trust Layer](https://ceanan.zo.space/trust-layer)

## Quick Start

```bash
# Install the CLI
npm install -g clawhub-trust

# Scan a skill before installing
clawhub scan <skill-name>

# View trust score
clawhub trust <skill-name>
```

## Architecture

```
clawhub-trust-layer/
├── pages/              # React components for each product
│   ├── skill-scanner/
│   ├── verified-skills/
│   ├── integrations/
│   ├── india-skills/
│   ├── agent-orchestration/
│   ├── cost-management/
│   └── trust-layer/
├── scripts/            # CLI tools and utilities
├── docs/               # Documentation
└── README.md
```

## Key Features

### Skill Security Scanner
- Detects prompt injection patterns
- Identifies excessive permissions
- Flags malicious payloads
- Checks supply chain dependencies
- Analyzes maintenance signals

### Verified Skills
- Manual security review
- Active maintenance guarantee
- Community validation
- Trust scores 85-100

### Reliable Integrations
- Full API coverage
- Breaking changes patched within 24h
- Auto-retry with exponential backoff
- Production-tested

### India Market Skills
- GST filing automation
- Tally ERP integration
- UPI payment gateway
- IndiaMART scraper
- NSE/BSE data feed
- MCA21 portal integration

### Agent Orchestration
- Supervisor agent (intent routing)
- Task planner (decomposition)
- Secure handoff (context isolation)
- Output validator
- LangGraph compatible

### Cost Management
- Real-time token tracking
- Cost estimation before run
- Smart model switching (save 80%)
- Budget alerts & limits
- AWS credits integration

## License

MIT
