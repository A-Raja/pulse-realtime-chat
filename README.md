# Grok Realtime Community Chat — Architecture Showcase & `@grok` Socket.IO Bot

[![CI](https://github.com/A-Raja/grok-realtime-community-chat/actions/workflows/ci.yml/badge.svg)](https://github.com/A-Raja/grok-realtime-community-chat/actions/workflows/ci.yml)

> **Live Production Platform:** **[http://152.70.74.91/](http://152.70.74.91/)** *(Deployed on Oracle Cloud Linux)*  
> **Notice:** Core production server code, hardware anti-bot fingerprinting, token-bucket rate limiting, and admin moderation internals are kept in a **private repository** to protect live deployment security. This public repository provides the system architecture showcase and the open-source **`@grok` (`grok-4.3`) Socket.IO middleware**.

---

## Distributed Architecture

```mermaid
flowchart LR
    A["Web & Mobile Clients"] --> B["Nginx Reverse Proxy"]
    B --> C["Private Core Socket.IO Server (Anti-Bot + Rate Limiter)"]
    C --> D["grok_socketio_bot.js (@grok / Auto-Moderation via grok-4.3)"]
    C --> E["Atomic Async State Persistence & Ephemeral Media Sweeper"]
```

---

## Open-Source Middleware (`grok_socketio_bot.js`)

Zero external runtime dependencies (Node.js 22 native `fetch`):

```bash
node --test test_bot.js
```
