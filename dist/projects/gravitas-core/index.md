# Gravitas Core

[Original page](https://ahmed-coding.vercel.app/projects/gravitas-core/)

A Python-native MCP control plane that gives AI coding tools persistent task state, memory, terminal and browser capabilities.

Ahmed M. Hamzah · Public code

GitHub activity: Feb 2026

## The challenge

Switching models mid-task can cost an agent its working context. A new session needs to know what changed, which checks failed and what to try next.

## My approach

I built a task ledger in SQLite that records each transition from planning to execution and verification. It keeps failed attempts alongside the current state.

I connected browser checks in Playwright to the same workflow. A handover package carries the goal, constraints and evidence into the next session.

## Technologies

Python · MCP · SQLite · Playwright

## GitHub

- [Gravitas-Core](https://github.com/ahmed-coding/Gravitas-Core)

## Contact

- [Ahmed M. Hamzah](https://ahmed-coding.vercel.app/)
- [Résumé (PDF)](https://ahmed-coding.vercel.app/Ahmed_Hamzah_Resume.pdf)
- [ahmed.128hemzh@gmail.com](mailto:ahmed.128hemzh@gmail.com)
- [GitHub](https://github.com/ahmed-coding)
- [LinkedIn](https://www.linkedin.com/in/ahmed-coding/)
- [WhatsApp](https://wa.me/967783772110)
- [Telegram](https://t.me/ahmed_hamza123)
- [Instagram](https://www.instagram.com/ahmed_coding/)
