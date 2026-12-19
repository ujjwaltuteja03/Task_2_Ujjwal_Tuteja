# Studio Hub: five apps, one home

Live: https://ujjwaltuteja03.github.io/Task_2_Ujjwal_Tuteja/
Repo: https://github.com/ujjwaltuteja03/Task_2_Ujjwal_Tuteja

One app that holds Projects, Clients, Finance, Hiring and Sales, built on a small design
system so every part looks and behaves like the same product.

## What to look at first
- **Home** (`#/`): what needs attention today across all five parts.
- **Before the client call** (`#/clients/sunrise-foods/call`): one page that pulls from every module for one client.
- **Design system** (`#/design-system`): tokens and components.
- **View as** (bottom of the sidebar): switch to Editor to see the two-module version.

## How the five parts fit together
All five modules share one data model (`src/data/`). Every open record, whether a
project, invoice, deal or hiring opening, has the same core fields:

- `clientId`: which client it belongs to (hiring openings may have none)
- `due`: when it matters
- `waitingOn`: `"us"`, `"client"` or `null`
- `since`: when the waiting started

Because of that, one status tag, one row component and one "needs attention" rule work
the same way everywhere. Messages decide who owes the next reply: if the last message in
a thread is from the client, we owe a reply.

The demo date is fixed at 21 Dec 2026 so the app looks the same whenever it's opened.
All names and numbers are made up.

## Navigation
- Sidebar with Home, the five modules, and the Before-the-client-call page.
- On a phone the sidebar collapses behind a Menu button.
- **View as** limits the sidebar to the modules a person uses. The Editor view shows only
  Projects and Clients, and Home and the client page then show only their items. Opening a hidden
  module's URL shows an explanation and a way back instead of a blank page. The choice is
  remembered.

## Design system (`src/design-system/`, shown at `#/design-system`)
- **Colour tokens** (light and dark): surfaces, text, accent, and status colours. Amber means
  *waiting on us*, teal means *waiting on the client*, red is overdue.
- **Type scale:** 7 sizes. **Spacing:** 7 steps on a 4px base.
- **8 components:** Button, Input, Table row, Status tag, Card, Tabs, Empty state, Alert.
- The screens contain layout CSS only, and that CSS uses only tokens. Dropdowns use the input style.

## The two screens
**Home.** Three counts (waiting on us, waiting on client, overdue), then two lists. Waiting on us comes
first, since that's what the person can act on. Each row says who owes the next move, why it is on the list
("3d overdue", "Client quiet for 5d"), and links to its module.

**Before the client call.** From top to bottom: a banner saying who owes the next move, the last
thing the client said (visible without scrolling on a laptop and a phone), the open count per module,
then tabs for open items (waiting on us first, then waiting on the client) and the full conversation.

## Making "waiting on whom" obvious
Never colour alone: every row has a text tag ("Waiting on us" / "Waiting on client"), a coloured left edge,
and sits under its own heading. The call page also opens with a banner that states it in words.

## Run it
```
npm install
npm run dev
```
Built with React and Vite, routed with `HashRouter` so deep links work on GitHub Pages. Deployed by a
GitHub Actions workflow on every push to `main`.

## Decisions
- One fictional client (Sunrise Foods) has records in every module so the call page has something to pull
  together. The other three clients keep Home and Clients realistic.
- Plain CSS with tokens, no UI library, so the design system is the only source of style.
- Hash routing instead of clean URLs, since GitHub Pages has no server rewrites.

## Limitations
- Data is static sample data. Nothing is saved except the theme and the "view as" choice.
- Module pages are lists, not full tools.

## How I used AI
I used Claude (chat) throughout.
- It helped plan the structure and the data model, and wrote first drafts of the components and screens.
- I ran, tested and committed each step myself, on a laptop and a phone, in both themes, and fixed the problems I'd find.
- I decided what to keep and checked the counts on Home and the call page against the data by hand to ensure the pipeline works.