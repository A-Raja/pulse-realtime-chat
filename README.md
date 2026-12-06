# 💬 Pulse Realtime Chat — Live Socket.IO Platform & `@grok` Middleware

> **🌐 Visual Case Study & Live Architecture:** **[https://a-raja.github.io/pulse-realtime-chat/](https://a-raja.github.io/pulse-realtime-chat/)**  
> **🚀 Live Production App (Oracle Cloud Linux):** **[http://152.70.74.91/](http://152.70.74.91/)**

> **Security Notice:** Core production server code, hardware fingerprint salts, token-bucket rate limiters, and admin controls remain in a **private repository** to protect the live deployment at `152.70.74.91`. This public showcase documents the live UI screens and open-sources the zero-dependency **`grok_socketio_bot.js` (`grok-4.3`) middleware**.

---

## Multi-Screen Production Walkthrough

| 1. Live Zero-Signup Guest Onboarding | 2. Active Multi-Room Lobby |
| :---: | :---: |
| ![Landing Page](docs/screenshots/01_landing_instant_join.png) | ![Multi-Room Lobby](docs/screenshots/02_multi_room_lobby_chat.png) |

| 3. `@grok` AI Channel (`AI & Startups`) | 4. Anti-Bot Fingerprint & Token-Bucket Shield |
| :---: | :---: |
| ![AI & Startups Room](docs/screenshots/03_grok_ai_room_assistant.png) | ![Abuse Defense Architecture](docs/screenshots/04_antibot_rate_limit_arch.png) |

---

## ⚙️ How It Works

```mermaid
flowchart LR
    A["Web & Mobile Clients"] --> B["Nginx WebSocket Proxy (OCI ARM64)"]
    B --> C["WebGL/Canvas Fingerprint + Token-Bucket Limiter"]
    C --> D["Socket.IO Room Bus (<30ms Latency)"]
    D --> E["grok_socketio_bot.js (@grok 4.3 Q&A + Moderation)"]
    D --> F["Atomic Rename-Swap Persistence + Media Sweeper"]
```

---

## Open-Source Middleware (`grok_socketio_bot.js`)

Zero external runtime dependencies (Node.js 22 native `fetch`):

```bash
node --test test_bot.js
```
