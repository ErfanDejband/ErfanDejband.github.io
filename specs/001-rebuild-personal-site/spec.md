# Feature Specification: Rebuild the personal site

**Feature Branch**: `full-rewrite`

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "We are going to fully rebuild this personal website. You can find relevant information and the task file in ~/Documents/CVs/claude outputs"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Judge the candidate in thirty seconds (Priority: P1)

A hiring manager opens the public site and, without hunting, sees who Yury Davydov is, what he ships, and that he is open to roles. The first view is a profile, not a blog and not a generic academic template.

**Why this priority**: The site exists to make a hiring manager think "this person ships real systems" within 30 seconds. If the profile fails, the rest of the site does not matter.

**Independent Test**: Open the profile on a desktop display and, using only that page, read the identity, download each CV, and see the featured work. No other page is required for this test.

**Acceptance Scenarios**:

1. **Given** a first-time visitor, **When** they open the profile, **Then** they see the name Yury Davydov and the headline "AI Engineer: production LLM systems, recommendations, real-time vision".
2. **Given** the profile, **When** the visitor reads the short introduction, **Then** it is two or three sentences and conveys only these facts: he is a physics graduate and former researcher with 17 papers on spiking neural networks and computer vision; he then did real-time computer vision research and development; he now ships LLM, recommendation, and image and video generation features to paying users of consumer AI apps; he designs systems end to end and works with AI coding agents daily.
3. **Given** the profile, **When** the visitor reads the system readout, **Then** it shows location "Bangkok, Thailand (remote-friendly)", focus "LLM serving & routing, recommendation systems, applied computer vision", the approved tool list "Python, C++, TypeScript, Go · PyTorch · vLLM · FastAPI · PostgreSQL · Docker/Kubernetes", and status "open to roles".
4. **Given** the profile, **When** the visitor reads experience, **Then** they see only these three entries, with the dates and context given and with no counted duration such as "18 months" or "2 years of experience": Studio Neiro, AI Engineer, Jun 2025 – present, consumer AI apps on iOS and web, remote; MotionX Studio, AI Engineer, Oct 2023 – Jun 2025, real-time computer vision research and development, Bangkok; VIA Technologies, Intelligent Vision intern, Feb 2023 – Jun 2023, Taipei.
5. **Given** the profile, **When** the visitor reads education, **Then** they see M.S. Mechanical Engineering & Automation, National Taipei University of Technology (2021–2023), and B.S. Physics with Honors, Moscow State University (2016–2020).
6. **Given** the profile, **When** the visitor chooses "CV: AI Engineer" or "CV: Software Engineer (Full-Stack)", **Then** the matching supplied CV downloads.
7. **Given** the profile, **When** the visitor looks at featured work, **Then** they see three or four cards, exactly the four engineering projects named in User Story 2, each linking to that project's page.

---

### User Story 2 - Read the proof he ships systems (Priority: P1)

A hiring manager opens a project and reads a short engineering story: the problem, what he built, and the result. The claims match the approved facts and do not leak employer secrets.

**Why this priority**: The profile's promise is only credible if the project pages carry the evidence.

**Independent Test**: Open the projects index and one project page. Confirm the sections, the approved claims, and that the open-source cache work is labeled in review and is not described as merged.

**Acceptance Scenarios**:

1. **Given** the projects index, **When** a visitor opens it, **Then** it lists five write-ups: the four engineering projects and the experimentation write-up.
2. **Given** any project page, **When** a visitor reads it, **Then** the body is a few short paragraphs in the order Problem, What I built, Result, and it contains only the claims listed for that project.
3. **Given** "Serving a 12B dialogue LLM on one GPU", **When** a visitor reads it, **Then** the only engineering claims are: a self-hosted 12B dialogue model was quantized to AWQ 4-bit and INT8 for single-GPU serving with vLLM; traffic was routed across 5 LLM providers by language and cost; conversation memory and proactive messaging were added. The period shown is Studio Neiro, 2025–present.
4. **Given** "Rebuilding a character recommender", **When** a visitor reads it, **Then** the only engineering claims are: revenue-aware LightFM labels, image and bio embeddings, and scheduled retraining; a shadow deployment before A/B tests on 11K users. The employer shown is Studio Neiro. No dates are invented.
5. **Given** "200 Hz multi-camera tracking in C++", **When** a visitor reads it, **Then** the only engineering claims are: a concurrent C++ capture pipeline fusing multiple cameras and IMUs at 200 Hz; a PyTorch multi-object tracker with 1% error, served at 200 Hz on CPU through ONNX Runtime. The period shown is MotionX Studio, 2023–2025.
6. **Given** "Open source: a result cache for ClickHouse AI functions", **When** a visitor reads it, **Then** it is marked in review, it links to the public pull request https://github.com/ClickHouse/ClickHouse/pull/124076, and it does not say the work is merged. The only engineering claims are: a server-wide result cache for ClickHouse's AI functions, written in C++; an SLRU cache with time-to-live and per-user keys; requests with temperature above 0 bypass the cache; a system command to clear the cache with its own access right; metrics and memory accounting; integration and stateless tests, and docs.
7. **Given** "Experimentation at product scale", **When** a visitor reads it, **Then** the only claims are: 30 or more A/B tests on dialogue, onboarding, monetization, and feed ranking; a ship-or-iterate call for each test against revenue and retention guardrails. No employer, dates, or extra metrics are invented. This write-up is not one of the featured cards on the profile.

---

### User Story 3 - Check the research record (Priority: P2)

A reader who wants the research background sees the citation summary and a complete, honest publication list taken from the owner's bibliography, including Russian-language titles.

**Why this priority**: The profile claims 17 papers. The publications page is how a reader verifies that claim. It is not required to understand the current engineering work.

**Independent Test**: Open the publications page and compare the list with the owner's bibliography export after the one documented exclusion. No project page is required.

**Acceptance Scenarios**:

1. **Given** the publications page, **When** a visitor reads the introduction, **Then** it states "17 peer-reviewed papers, 158 citations, h-index 6" and links to Google Scholar and ORCID.
2. **Given** the publications page, **When** a visitor looks for highlighted venues, **Then** they see Neural Networks (2023) and Sensors (2022, 2024).
3. **Given** the owner's 18-record bibliography export, **When** the page is built, **Then** the un-venued 2021 modeling record that repeats the Mathematics (2021) paper is omitted, and the page lists the remaining 17 papers.
4. **Given** a Russian-language paper, **When** it is shown, **Then** the title stays in the original Cyrillic, a small note says it is in Russian, and the title is not machine-translated.
5. **Given** the list, **When** a visitor scans it, **Then** papers are grouped by year, newest year first, each journal paper is badged as a journal, and each conference paper is badged as a conference.
6. **Given** the 2022 Sensors paper "Supervised object-specific distance estimation from monocular images for autonomous driving" and the 2022 ICCAS paper "Monocular Supervised Metric Distance Estimation for Autonomous Driving Applications", **When** they are shown, **Then** each carries a first-author mark. No other paper carries that mark.
7. **Given** any author list, **When** it is shown, **Then** Yury's name is emphasized, including the forms Davydov, Yury; Davydov, Yury A; Davydov, YA; Davydov, Y; and Давыдов, ЮА. Author names use one consistent initials-and-surname pattern.
8. **Given** any paper, **When** the visitor activates its title, **Then** they get a Google Scholar search for that exact title. The page does not invent a title, a DOI, or an article address.

---

### User Story 4 - Reach him without a form (Priority: P2)

A reader who wants to talk can copy an email address or open a public profile. Nothing asks them to submit a message on the site, and no phone number is shown.

**Why this priority**: Contact is necessary for hiring, and it must stay possible on a published site that has no server to receive form posts.

**Independent Test**: Open the contact page and confirm each destination. Confirm a search of the whole site finds no phone number.

**Acceptance Scenarios**:

1. **Given** the contact page, **When** a visitor reads it, **Then** they can use email davydov.workbox@gmail.com, LinkedIn https://www.linkedin.com/in/yury-davydov, GitHub https://github.com/vexing-shusher, Google Scholar https://scholar.google.com/citations?user=T5ZI8X4AAAAJ&hl=en, and ORCID https://orcid.org/0000-0002-8596-4196.
2. **Given** the contact page, **When** a visitor looks for a way to send a message, **Then** there is no contact form.
3. **Given** any page, **When** its text is reviewed, **Then** no phone number appears.

---

### User Story 5 - Use a distinctive original terminal (Priority: P1)

The site feels like a green-phosphor CRT terminal from an atomic-age computer: a framed screen, chunky type, and a calm glow. The look is original. A visitor can switch colors, read comfortably on a phone, and use the keyboard. People who ask their device to reduce motion are not shown flicker or typing effects.

**Why this priority**: The look is what makes the site memorable. It has to stay readable, or the thirty-second impression fails.

**Independent Test**: On the profile alone, switch all three themes, check a phone-width and a desktop-width layout, tab through the navigation with a keyboard, and repeat with reduced motion turned on.

**Acceptance Scenarios**:

1. **Given** a first visit, **When** the profile loads, **Then** the default theme is green phosphor: a near-black green-cast background, phosphor-green text, darker green for secondary text and borders, and one accent for links and the active state.
2. **Given** the status area, **When** the visitor chooses Amber or Cool white, **Then** the whole site switches to that theme, the choice is remembered on that device, and a later visit starts in the remembered theme without a flash of the wrong theme. If remembering the choice fails, the page still works and stays on the default green theme.
3. **Given** any theme, **When** body text is checked against its background, **Then** it meets WCAG AA contrast. Body text stays crisp. Headings may have a faint glow. Scan lines, a soft vignette, and a slight screen-edge curve never distort, cover, or shift the text.
4. **Given** a desktop width, **When** the visitor looks at the page, **Then** the content sits in a framed terminal, the top offers PROFILE, PROJECTS, PUBLICATIONS, and CONTACT, and the bottom status shows Bangkok, GMT+7, "STATUS: OPEN TO ROLES", and the theme switch.
5. **Given** a width of 375px or wider, **When** the visitor uses the site, **Then** the frame no longer crowds the screen, the tabs scroll horizontally inside the navigation, and the page itself never scrolls horizontally.
6. **Given** a keyboard user, **When** they move through the site, **Then** every primary control and link can be reached, and the focused item is shown as an inverted selection block.
7. **Given** the visitor has asked the device to reduce motion, **When** any page loads, **Then** there is no flicker, no typing animation, and no blinking cursor.
8. **Given** a normal visit to the profile, **When** the page appears, **Then** a short original boot sequence may play once per session, any key or tap skips it, and the real profile text is present in the page from the start so it is never hidden from a crawler or from someone who skips the animation.
9. **Given** any page, **When** it is reviewed for decoration, **Then** it uses original or openly licensed marks only. It does not use Fallout or Bethesda names, logos, characters, fonts, or sounds, and it does not show skill-percentage bars or a role-playing stat sheet.

---

### User Story 6 - Stay at the same address and be findable (Priority: P2)

Someone who already has the public address, or who receives a shared link, still lands on Yury's site after the rebuild. Search and share previews describe him, not the old academic template. A bad address shows a themed dead-end with a way home.

**Why this priority**: The rebuild must not throw away the existing public address. Findability matters once the new pages exist.

**Independent Test**: Open the public address, a shared preview, a missing address, and the list of public pages. Confirm the old blog, talks, and teaching pages are not part of the published site.

**Acceptance Scenarios**:

1. **Given** the rebuilt site is published, **When** a visitor opens https://vexing-shusher.github.io, **Then** they get the new profile, not the previous academic template.
2. **Given** any public page, **When** it is shared or indexed, **Then** it has its own title and short description, its canonical address is on https://vexing-shusher.github.io, and the share preview uses one image in the site's visual style.
3. **Given** a search engine, **When** it reads the site, **Then** it can find a list of the public pages, a crawler policy, and a person description with his name, job title, site address, and the LinkedIn, GitHub, Google Scholar, and ORCID profiles.
4. **Given** an unknown address, **When** a visitor opens it, **Then** they see a themed "SIGNAL LOST" page with a link back to the profile.
5. **Given** the published site, **When** a visitor looks for a blog, comments, talks, teaching pages, or a language switcher, **Then** those are absent.

### Edge Cases

- The portrait file is missing, or the owner rejects it. The profile is complete without a photo.
- Remembering the theme fails, or scripting is unavailable. All written content on the profile, projects, publications, and contact pages remains readable in the default green theme. The boot sequence and the theme switch may be absent.
- A publication title is long or written in Cyrillic. It remains visible, wraps inside the reading column, and is not replaced by empty boxes.
- The visitor opens a project address directly. That project still shows Problem, What I built, and Result.
- The visitor skips the boot sequence immediately, or returns later in the same session. The sequence does not play again, and it never covers the real text.
- The reading width is about 70 characters. Body text does not stretch into a full-bleed line on a wide screen.
- A fact is not in the approved material. The page shows a clearly marked TODO instead of an invented employer, date, metric, or title.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The profile MUST show the name Yury Davydov and the headline "AI Engineer: production LLM systems, recommendations, real-time vision".
- **FR-002**: The profile introduction MUST be two or three sentences and MUST convey only the four approved biographical facts in User Story 1.
- **FR-003**: The profile MUST show the system readout with the location, focus, tool list, and open-to-roles status specified in User Story 1, and no other readout fields.
- **FR-004**: The profile MUST show the three experience entries and two education entries specified in User Story 1, and no others.
- **FR-005**: The profile MUST offer two CV downloads, labeled "CV: AI Engineer" and "CV: Software Engineer (Full-Stack)", each delivering the CV file the owner supplied for that label.
- **FR-006**: The profile MUST feature exactly four projects: single-GPU 12B dialogue serving, the character recommender, 200 Hz multi-camera tracking, and the ClickHouse AI-function result cache. Each card MUST link to its project page.
- **FR-007**: A portrait MAY appear on the profile. The profile MUST remain complete and credible if the portrait is omitted.
- **FR-008**: The projects index MUST list the four featured projects plus the experimentation write-up.
- **FR-009**: Every project page MUST use the sections Problem, What I built, and Result, and MUST stay within the claims in User Story 2.
- **FR-010**: The ClickHouse project MUST be labeled in review, MUST link to https://github.com/ClickHouse/ClickHouse/pull/124076, and MUST NOT be described as merged.
- **FR-011**: The experimentation write-up MUST appear on the projects index and MUST NOT be a featured card on the profile. It MUST NOT name an employer or dates, because none were supplied.
- **FR-012**: Project pages MUST NOT add employer secrets, internal product names, or numbers that are not in User Story 2.
- **FR-013**: The publications introduction MUST state "17 peer-reviewed papers, 158 citations, h-index 6" and MUST link to the supplied Google Scholar and ORCID profiles.
- **FR-014**: The publications page MUST highlight Neural Networks (2023) and Sensors (2022, 2024).
- **FR-015**: The publication list MUST be exactly the owner's bibliography export minus the un-venued 2021 duplicate of the Mathematics (2021) modeling paper, leaving 17 papers.
- **FR-016**: The site MUST NOT invent a paper title, author, venue, year, DOI, or article address. A title MUST open a Google Scholar search for that exact title.
- **FR-017**: Russian-language papers MUST keep the original Cyrillic title, MUST show a short note that the paper is in Russian, and MUST NOT be machine-translated.
- **FR-018**: Publications MUST be grouped by year, newest first. Journal papers and conference papers MUST be visually distinguishable. Only the two named 2022 first-author papers MUST carry a first-author mark.
- **FR-019**: Yury's name MUST be emphasized in every author list. Author names MUST use one consistent initials-and-surname pattern. Cyrillic author lists MUST stay in Cyrillic.
- **FR-020**: Publication titles in Cyrillic MUST render as readable text, not as missing glyphs.
- **FR-021**: The contact page MUST offer the email address and the LinkedIn, GitHub, Google Scholar, and ORCID destinations specified in User Story 4, presented as a command menu. It MUST NOT include a contact form.
- **FR-022**: The site MUST NOT publish a phone number.
- **FR-023**: An unknown address MUST show a themed "SIGNAL LOST" page with a link to the profile.
- **FR-024**: The site MUST offer Green, Amber, and Cool white themes. Green MUST be the default. The visitor's choice MUST be remembered on that device across visits, without a flash of another theme. A failure to remember the choice MUST leave the page usable on the green theme.
- **FR-025**: Body text MUST meet WCAG AA contrast against its background in every theme. Decorative scan lines, vignette, glow, and screen-edge curve MUST NOT distort, cover, or reduce the readability of the text.
- **FR-026**: The profile MAY play a short original boot sequence once per session. Any key or tap MUST skip it. The real page content MUST be present from the start.
- **FR-027**: When the visitor has asked their device to reduce motion, the site MUST NOT flicker, play a typing animation, or blink a cursor.
- **FR-028**: At desktop width the site MUST look like a framed terminal with the four-tab menu and the Bangkok / GMT+7 / open-to-roles status. From 375px upward the frame MUST give way to the screen, the tabs MUST remain usable, and the page MUST NOT scroll horizontally at any width.
- **FR-029**: Body text MUST stay near a 70-character line length. Focus MUST be visible as an inverted selection. The primary path MUST be fully usable from the keyboard.
- **FR-030**: The visual design MUST evoke a phosphor CRT and atomic-age terminal without using Fallout or Bethesda names, logos, characters, fonts, sounds, or vault imagery. Type MUST be openly licensed. Icons and glyphs MUST be original or openly licensed.
- **FR-031**: The site MUST NOT show skill-percentage bars or a role-playing stat sheet.
- **FR-032**: The site MUST NOT contain the words Langfuse, Kurchatov, Georgia, United States, US, or LuraTalk, MUST NOT describe weaknesses or gaps, and MUST NOT state a length of experience as a count of months or years.
- **FR-033**: Where an approved fact is missing, the site MUST show a clearly marked TODO instead of an invented fact.
- **FR-034**: The published site MUST NOT include a blog, comments, analytics, a language switcher, or the previous academic template's talks, teaching, sample posts, or portfolio pages.
- **FR-035**: After the owner publishes the rebuild, the site MUST be reachable at https://vexing-shusher.github.io.
- **FR-036**: Every public page MUST have its own title and short description, a canonical address on https://vexing-shusher.github.io, and MUST share one preview image in the site's visual style. The site MUST expose a list of public pages, a crawler policy, a small original favicon glyph, and a person description containing his name, job title, site address, and the four public profiles.
- **FR-037**: With scripting disabled, all written content on the profile, projects, publications, and contact pages MUST remain readable. The boot sequence and theme switching MAY be absent.
- **FR-038**: The owner MUST have written instructions for previewing the site, adding or editing one project write-up, replacing either CV, and publishing, including the one-time change of publish source.

### Key Entities

- **Profile**: The home page identity: name, headline, short introduction, system readout, experience, education, CV downloads, optional portrait, and featured project cards.
- **Experience entry**: One role with organization, title, date range, and the approved one-line context.
- **Education entry**: One degree, field, institution, and year range.
- **Project**: A public engineering story with a title, short summary, tags, period only when supplied, optional external link, display order, and a status. The body is Problem, What I built, and Result.
- **Publication**: One paper from the bibliography export, with title, authors, venue, year, and whether it is a journal or conference paper. It has no invented DOI or article address.
- **Theme preference**: The visitor's choice of Green, Amber, or Cool white, remembered on that device. Green is the default.
- **Contact channel**: An outbound email address or public profile. It is not a submitted message.
- **CV**: One of the two owner-supplied documents, AI Engineer or Software Engineer (Full-Stack).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a moderated first look, at least 4 out of 5 readers can, within 30 seconds of opening the profile and without leaving it, say his name, his role as an AI engineer who ships production systems, and that he is open to roles.
- **SC-002**: From the profile, a reader can open a featured project and read Problem, What I built, and Result on one page in under one minute.
- **SC-003**: Each CV downloads in one action from the profile, and the file that opens is the document the owner supplied for that label.
- **SC-004**: The publications page lists exactly 17 papers. A comparison with the bibliography export finds no missing paper other than the one excluded duplicate, and no invented title.
- **SC-005**: Body text meets WCAG AA contrast in Green, Amber, and Cool white.
- **SC-006**: At 375px, 768px, and 1440px, the page has no horizontal scroll, the four sections are reachable from the keyboard, and focus is visible.
- **SC-007**: With reduced motion requested, a full pass of the profile, a project page, publications, and contact shows no flicker, typing animation, or blinking cursor.
- **SC-008**: With scripting disabled, a reader can still read the profile, every project, the publication list, and the contact details.
- **SC-009**: A mobile review of the published pages scores at least 95 for perceived speed, at least 95 for accessibility, at least 95 for best practice, and 100 for findability.
- **SC-010**: A full-text review of the published pages finds none of the forbidden names, no phone number, no counted duration of experience, no weakness statement, and no Fallout or Bethesda name, logo, character, or game asset.
- **SC-011**: After publication, opening the existing public address shows the new profile, and the previous blog, talks, and teaching pages are not offered.

## Assumptions

- The two written briefs in the owner's CV outputs describe the same rebuild. Where they differ, the later brief is the source. The difference that matters here is publications: the bibliography export is present, so the publication list is built from it rather than left empty.
- The owner supplied both CV files: the AI Engineer CV in the CV folder, and the Full-Stack CV in the CV outputs folder. Those files are the downloads. No CV text is retyped onto the site.
- The portrait already in the current site may be shown. The owner decides whether it stays. Launch does not depend on it.
- The experimentation write-up is included on the projects index because its claims are approved and an index can hold a fifth item. It is kept off the profile so the first screen stays on the four engineering stories.
- Author names are shown as initials followed by surname, consistently. Cyrillic lists stay in Cyrillic in that same pattern. Yury's name is emphasized in both scripts.
- No project constitution has been ratified. This specification does not invent engineering principles. The placeholder constitution does not constrain the work.
- The owner reviews the result and publishes it. Preparing the rebuild does not include publishing it.
- Nothing is taken from the employer's private codebase. Facts on the site come only from the approved briefs, the bibliography export, and the two CVs.
- The previous site remains in version history. The published site shows only the new pages.
- The owner's quality bar for SC-009 is a mobile page-experience audit with those four scores. The share preview is the common wide preview image, produced once in the site's visual style.
- Public page addresses continue to work with a trailing slash, matching how the site is published.
- Out of scope: a blog or writing section, analytics, comments, more than one language, a contact form, accounts, and any live server feature.
- The working branch is `full-rewrite`. Spec Kit did not create a separate feature branch.
