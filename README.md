Assistant Factory
Overview

Assistant Factory is a controller-driven system that designs, builds, validates, packages, and optionally deploys job-specific automated AI assistants only after explicit human confirmation.

By default, the system produces deployment-ready artifacts (code, prompts, configs, docs).
Live deployment is gated, requires manual approval, and uses user-supplied credentials.

The objective is minimal human effort with maximum correctness, transparency, and production readiness.

What This Repo Does

Accepts a structured job specification for an AI assistant
Orchestrates multiple AI roles:
Planner — designs the assistant and acceptance criteria
Builder — generates code/prompts/configs
Validator — audits logic, security, and gaps; enforces fix loops
Packager — prepares deploy-ready output
Produces a complete, reviewable project that includes:
Source code or prompts
Platform configs (e.g., Vercel/Render/Railway)
Deployment instructions
Verification steps
Rollback procedures
Environment variable templates
Optional Live Deployment (Human-Gated)

Live deployment is disabled by default
Deployment occurs only after:
Human approval
Credentials/secrets are provided by the user
A confirmation step is explicitly acknowledged
The system verifies deployment via concrete checks (URLs/health endpoints)
The system never claims “live” unless verification passes
What This Repo Does NOT Do

It does NOT auto-deploy without confirmation
It does NOT manage DNS or payments without approval
It does NOT embed secrets in generated artifacts
It does NOT bypass verification or rollback steps
Design Principles

Human-in-the-loop for irreversible actions
Deterministic, repeatable outputs
Validation before deployment
Clear separation of planning, building, auditing, and deploying
Transparency over automation hype
Typical Use Cases

Generating AI assistants for specific business roles
Producing prompt-based assistants for resale
Building API-based AI agents and microservices
Creating near-live, one-click deployment repos
Rapid prototyping with controlled rollout
Repository Structure

assistant-factory/
├── controller/        # Orchestration logic
├── workspace/         # Generated assistants (output)
├── configs/           # Templates and rules
├── scripts/           # Verification, deploy, rollback helpers
└── README.md
