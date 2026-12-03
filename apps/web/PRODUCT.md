# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Students of ITBA (Instituto Tecnológico de Buenos Aires). They arrive with one concrete job: build next term's schedule before enrollment, find notes, summaries or past finals for a subject, check a subject's prerequisites, or catch up on events and benefits. Usage is split about evenly between phone (links shared on Instagram and WhatsApp) and desktop.

Secondary audience: CEITBA staff, who use `/manage` and the newsletter admin. They are out of scope for the student-side redesign.

## Product Purpose

The platform of CEITBA, ITBA's student center, at ceitba.org.ar. It joins the institutional site (benefits, departments, how to join) with student tools built on ITBA's real academic data. Success is a student finishing their job fast and coming back next term because the tools are the easiest way to do it.

## Positioning

Built by students for students, on top of ITBA's real academic data (careers, plans, subjects, commissions mirrored from the SGA). A generic student-center template or a third-party notes site cannot offer schedules, prerequisites and notes tied to the actual ITBA plan.

## Operating Context

Student-side surfaces, in priority order. The tools are the core, the institutional pages support them.
	Combinador de Horarios (`/scheduler`) generates every valid schedule for the chosen subjects, with saved schedules, sharing and calendar export
	Apuntes (`/apuntes`) collects notes shared by students from their Google Drive, by subject, with subject wikis, a wiki graph and a prerequisites view (correlativas)
	Newsletter (`/newsletter`) publishes articles and events about ITBA and CEITBA
	AI connect (`/ia`) explains how to connect AI assistants to the CEITBA MCP server
	Home (`/`), Benefits (`/benefits`) and Profile (`/profile`) cover the institutional site and the student's own settings

Students sign in with their ITBA Google account. Some tools are gated by capabilities.

## Capabilities and Constraints

- One React 18 + Vite SPA. UI is built from the shared kit in `apps/web/src/components/ui`.
- Bilingual UI copy: Spanish is primary, English mirrors it. Every string goes through i18n.
- Light and dark themes, synced to the user profile.
- Every merge into `main` deploys to production, so the redesign ships surface by surface.
- `docs/EDITORIAL_UI_SYSTEM.md` is the current binding visual system. The owner considers it generic and wants it replaced, which needs an ADR that supersedes it.

## Brand Commitments

- Name: CEITBA (Centro de Estudiantes ITBA).
- Official colors: blue and white. The blue in code today is `#1A3C6E` (navy `#0F1F38` as its dark step). The amber `#F5A623` in the current code is not part of the brand and must not be used as an accent.
- Voice: informal Argentine Spanish with voseo ("Sumate", "Escribinos", "Filtrá").
- No logo file is in the repo yet. Open: where the official logo lives.

## Evidence on Hand

- Real content: benefits, departments and tool descriptions in `apps/web/src/locales/es.json`, newsletter articles and events from the API.
- Dev seed data (`apps/api/scripts/dev-seed.sh`) for local screenshots.
- No testimonials, usage numbers or member counts exist. Do not invent them.

## Product Principles

1. The tools come first. A student who came to do a task reaches it in one step from anywhere.
2. Real ITBA data is the value. Show it plainly instead of wrapping it in marketing copy.
3. Equal care for phone and desktop.
4. Write the way students talk to each other, in voseo, without institutional filler.
