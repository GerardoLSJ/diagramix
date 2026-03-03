# Architecture Overview

## 1. The Big Picture

How all layers work together.

```
╔═════════════════════════╗
║  3-LAYER ORCHESTRATION  ║
╠═════════════════════════╣
║                         ║
║  ┌───────────────────┐  ║
║  │  LAYER 1           │  ║
║  │  Orchestrator      │  ║
║  └─────────┬─────────┘  ║
║            │             ║
║  ┌─────────┴─────────┐  ║
║  │  LAYER 2           │  ║
║  │  Harness           │  ║
║  └─────────┬─────────┘  ║
║            │             ║
║  ┌─────────┴─────────┐  ║
║  │  LAYER 3           │  ║
║  │  Subagents         │  ║
║  └───────────────────┘  ║
╚═════════════════════════╝
```

## 2. Message Lifecycle

The harness processes messages.

```
┌──────────┐    ┌──────────┐
│ WhatsApp │───▶│ Handler  │
└──────────┘    └────┬─────┘
                     │
                     ▼
               ┌──────────┐
               │ SQLite   │
               └──────────┘
```

## 3. Security Model

Container isolation is key.

```
HOST MACHINE
┌─────────────────────────────┐
│  .env (ANTHROPIC_API_KEY)   │
│  stdin JSON → container     │
│                             │
│  ┌── Container A ────────┐  │
│  │  BIND MOUNTS:         │  │
│  │  /workspace/ [RW]     │  │
│  │  SECRETS: DELETE after │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```
