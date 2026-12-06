# Windowlight

**You are not alone.**

Windowlight is a peer-support platform for people who have lost a job, anywhere in the world. People join small circles of up to 8 members, share what helps, and get practical tools and AI assistance, with human moderation and country-specific crisis helplines.

> Status: clickable prototype. All data stays in the browser (localStorage). The AI features run only inside claude.ai.

## What the prototype does
- Anonymous handles, no real names
- Small circles (max 8 seats) shown as lit windows
- AI circle matching with a 3-step plan for the week
- AI host assistant: conversation starter and thread summary
- AI safety triage of posts (distress, scam, abuse), with a human moderation queue
- Country selector that shows the right crisis helpline (verify numbers before launch)
- Money runway calculator

## Run it
Open `index.html` in a browser. No build step.

## Roadmap
1. Supabase backend: auth, circles, posts, row-level security
2. Server-side AI functions (post triage, circle matching, host prompts, translation)
3. Volunteer circle hosts and a real moderation workflow
4. Localization, per-country helplines and benefits guides
5. Revenue without user subscriptions: employer and outplacement partnerships, grants, donations, strictly limited contextual ads on public pages only

## Safety principles
Peer support only, not therapy or emergency care. Adults only (18+). AI is always labeled and never replaces people or crisis lines. No ads inside circles.
