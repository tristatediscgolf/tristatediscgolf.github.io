# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Local regulars.** Players already active in the region. They check Tri-State Series schedules and division standings, weekly league times, and course records. They come back often, usually on a phone, often right before heading out to play.
- **Newcomers and visitors.** People new to disc golf, or new to the area, who want to know where to play, what the leagues are like, and how to join in.

The site also credits the local clubs, towns, and landowners who run each course, and it points players to them.

## Product Purpose

The site is the regional hub for disc golf where Massachusetts, Vermont, and New Hampshire meet. It puts course information, the Tri-State Series, league details, and community news in one place, so players can find a game across state lines. It works when a regular can get the standings or this week's league time in seconds, and when a newcomer leaves knowing where to go and who runs it.

## Positioning

The Tri-State Disc Golf Association is a volunteer-run umbrella group. It has no members, dues, or staff. It doesn't own or run courses. It connects the clubs that do, and it runs the Tri-State Series, a regional points series whose standings come straight from tournament results. Its value is a single regional view across three states, which no single club page or course listing gives.

## Operating Context

- Static Astro site on GitHub Pages, rebuilt on push to `main`.
- Series data is fetched at build time from the leaderboarder API (`tourApiURL` in `src/config/site.ts`). Standings are only as fresh as the last build. If the API can't be reached, the pages say the standings aren't available.
- Course records come from the per-course leaderboarder APIs set in course front matter.
- Volunteers edit content through Sveltia CMS at `/admin`, as Markdown content collections.
- Players link out to PDGA player and event pages, UDisc course pages, and club Facebook pages.

## Capabilities and Constraints

- Routes: home, about, courses (directory, detail, and record boards per format), series (latest season, season, division leaderboard), leagues, news, clubs, and event detail pages. `/events/` redirects to `/series/`.
- The API calls it "Tri-State Tour". The site always shows `seriesName` ("Tri-State Series").
- Divisions are listed Open first, then Women, then the rest in API order. Open is the season's overall standings.
- League play is organized by each course's club. Times and season dates change, so the site sends players to the organizer for current details.
- There is no membership page and no volunteer page, on purpose.
- `siteConfig.email` is blank, so email links are hidden until the association has an address.
- CI runs `scripts/qa-content.sh` before every build.
- Content QA, the CMS schema, and the content collections constrain which fields exist. Design work must not need fields editors can't fill in.

## Brand Commitments

- Name: "Tri-State Disc Golf Association". Short form: "Tri-State DGA".
- Tagline: "Disc Golf Across Massachusetts, Vermont, & New Hampshire".
- Voice: friendly, plain, community-minded. Credit the local clubs, towns, and landowners who run each course.
- Logo: `public/images/tri-state-logo.png`, black line art of a moose, horse, and deer under a triangle with a disc golf basket. The tab and home-screen icons in `public/` are made from it.
- Colors and fonts in `src/config/theme.mjs` and `BaseLayout.astro` are the current implementation, not a binding brand commitment.

## Evidence on Hand

- Real photos in `public/images/uploads/`: Otter Brook holes, entrance, beach, and course map; The Pines hole 9; club group shots; players at the basket and throwing.
- Five course pages in `src/content/courses/`, with real directions and history.
- Real league details for Otter Brook, The Pines at Wheelock, and Westy Acres in `src/content/site/leagues.md`.
- Live Series standings and course records from the leaderboarder API.
- Clubs and course memberships in `src/content/clubs/`, listed in two sections on the Clubs page.
- Not on hand: testimonials, membership numbers, sponsors, or press. Don't invent them.

## Product Principles

1. **Credit the people who run the courses.** The Association connects. It doesn't own anything, and the clubs, towns, and landowners get named credit.
2. **Answer the quick question fast.** Standings, league times, and directions should take seconds to find on a phone.
3. **Welcome newcomers without slowing regulars.** Explain what a newcomer needs to know without burying what returning players come for.
4. **Show real data honestly.** Show only what the API and content actually hold, say how fresh it is, and say plainly when it's missing.
5. **Keep it volunteer-maintainable.** Everything has to be editable through the CMS and survive content QA.
