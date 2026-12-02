# Live Viewer Counter

## 1. Ticket Information

- **Ticket ID:** DEV-005
- **Ticket Name:** Live viewer counter ("N viewing now")
- **Type:** Feature
- **Priority:** Low
- **Status:** Draft (approved as spec by user 2026-12-03; parked by D-23, not scheduled)
- **Dependencies:** DEV-001, DEV-003 (footer), DEV-006 (deploy). Decisions D-12, D-23. Needs a SEC ticket before release.

## 2. Purpose

The user wanted a subtle live signal that people are viewing the site. It was removed from the page in UX-002 (D-23). This ticket keeps the spec ready so it can return without re-planning.

## 3. Goal

When un-parked: the footer shows "● N viewing now" with a live count of open, visible tabs, updated in real time, with no cookies and no personal data stored, and it hides itself on any failure.

## 4. Scope

### In Scope

- A Worker with one Durable Object holding live connection count only (WebSocket, hibernation API to keep cost near zero).
- Client: open a WebSocket when the tab is visible; close it 30 seconds after the tab is hidden; reconnect with backoff; skip known bots.
- Footer UI per `components.css`: 8px accent dot with 2.4s pulse (static under reduced motion), "N viewing now", live region on the number only, render nothing when hidden or failed.
- Deploy shape decision: Pages Functions cannot host a Durable Object class, so a separate Worker owns it and the Pages Function or route binds to it.

### Out of Scope

- Total view counts or history.
- Any visitor identifier, cookie or IP storage.
- Abuse protection details (SEC ticket).

## 5. Requirements

### Functional Requirements

- FR-001: Count equals open, visible tabs connected to the Durable Object.
- FR-002: A tab hidden for 30 seconds drops off the count; visible again, it rejoins.
- FR-003: On connection failure the counter renders nothing, with no error shown.
- FR-004: Count updates on every join and leave without reload.

### Non-Functional Requirements

- NFR-001 (Performance): No impact on LCP; the socket opens after page load.
- NFR-002 (Security): Validate `Origin`; cap connections per IP in memory only; no personal data stored; reviewed by a SEC ticket before release.
- NFR-003 (Accessibility): Live region announces only the number, politely; pulse off under reduced motion.
- NFR-004 (Maintainability and cost): Stays on Cloudflare's free tier at expected traffic; verify current limits when un-parked.

## 6. Tasks

- [ ] Analyze existing implementation.
- [ ] Identify affected components and dependencies.
- [ ] Implement required functionality.
- [ ] Handle errors and edge cases.
- [ ] Write or update automated tests.
- [ ] Execute regression testing.
- [ ] Update relevant documentation.
- [ ] Review and validate implementation.

## 7. Technical Considerations (If needed)

- **Architecture:** Separate Worker with a Durable Object; footer component subscribes.
- **Affected Files:** `workers/presence/*`, `src/components/ViewerCounter.tsx`, footer.
- **Dependencies:** `wrangler`.
- **Constraints:** Re-confirm with the user before starting; it adds a server component and a SEC review.
- **Error Handling:** Fail silent on the client; Worker rejects bad origins.
- **Security:** See NFR-002.
- **Backward Compatibility:** Footer layout already reserves the three-column grid.

## 8. Skills/Plugins (Check the list of skills we have installed)

For the Project Senior Dev chat:
- `mattpocock-skills:tdd`
- `agent-skills:security-and-hardening`
- `agent-skills:source-driven-development` (Durable Objects, WebSocket hibernation docs)
- `superpowers:verification-before-completion`

## 9. Definition of Done

- [ ] All functional requirements are implemented.
- [ ] All applicable non-functional requirements are satisfied.
- [ ] All acceptance criteria are met.
- [ ] All identified edge cases are handled.
- [ ] All relevant automated tests pass.
- [ ] No unintended regression is introduced.
- [ ] No unresolved critical or high-severity defects remain.
- [ ] Code follows project naming conventions and coding standards.
- [ ] Code is clean, maintainable, scalable, and reusable where appropriate.
- [ ] No unnecessary dependencies or unrelated changes are introduced.
- [ ] Build, linting, and type-checking validations pass.
- [ ] Relevant documentation is updated.
- [ ] Implementation has been reviewed and approved.

## 10. References

- `docs/brief/decisions.md` (D-12, D-23)
- `docs/design/UX-002/components.css` (counter styles), `handoff.md` Footer
- Cloudflare Durable Objects WebSocket hibernation: https://developers.cloudflare.com/durable-objects/best-practices/websockets/
