# AI Marketing, Sales & Customer Intelligence Platform

[Original page](https://ahmed-coding.vercel.app/projects/conversation-api/)

A multi-tenant SaaS foundation for AI marketing, sales, customer support, CRM, customer intelligence and revenue automation. Its Django API uses explicit workspace scoping and separates conversations, CRM, knowledge, campaigns, studio, billing, tenancy, audit and voice workflows instead of treating the product as a traditional chatbot.

Ahmed M. Hamzah · Private work

GitHub activity: Aug 2026 – Nov 2026

## The challenge

Companies need AI that can understand customer and company context, move a conversation from intent to qualification and purchase, and still obey tenant boundaries, CRM rules, campaign lifecycles, billing state and human-handoff decisions.

## My approach

I organized the backend into real domain apps for tenancy, conversations, CRM, knowledge, campaigns, studio, billing, audit, assistance and voice. Workspace scope is explicit through X-Workspace-ID and fails closed when the tenant context is missing.

I modeled append-only messages with idempotency, optimistic conversation versions and AI/human state transitions; CRM proposals require operator acceptance, while campaign, studio, billing and voice flows expose lifecycle, quarantine, approval, retry and audit controls.

## Technologies

Python · Django · Django REST Framework · PostgreSQL · Celery · Redis · RAG · Multi-tenant SaaS · CRM · Multimodal AI

## Contact

- [Ahmed M. Hamzah](https://ahmed-coding.vercel.app/)
- [Résumé (PDF)](https://ahmed-coding.vercel.app/Ahmed_Hamzah_Resume.pdf)
- [ahmed.128hemzh@gmail.com](mailto:ahmed.128hemzh@gmail.com)
- [GitHub](https://github.com/ahmed-coding)
- [LinkedIn](https://www.linkedin.com/in/ahmed-coding/)
- [WhatsApp](https://wa.me/967783772110)
- [Telegram](https://t.me/ahmed_hamza123)
- [Instagram](https://www.instagram.com/ahmed_coding/)
