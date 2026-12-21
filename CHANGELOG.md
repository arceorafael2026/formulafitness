# Changelog

## Team section: six coaches in a 3 x 2 grid
- Meet the Team now shows six coaches at once on desktop (3 across, 3 top and 3 bottom; 2 across on tablets) in this order: Tony, Christy, Dwayne, Chris, Jason, Michael. J.P. and Mikaela fit on page 2 of the slider (Previous / Next with a 1 / 2 counter). Phones keep the swipe carousel, now in the new order with all eight.
- All images use `loading="eager"` (matches the change made on the live Personal Training page).

## Round 10: hero auto-advance
- Removed the three labelled slide buttons (Personal Training / Certified Trainers / Meet Tony) on all widths. The hero now starts on Personal Training and advances every 5 s: Personal Training -> Certified Trainers -> Meet Tony -> repeat. Headline, copy and photo switch together; copy, booking button and ratings are unchanged.
- Added a small Pause/Play button (44 px target, aria-label and aria-pressed, live region polite only when paused). Autoplay also holds while the hero is hovered or has keyboard focus, and the tab is hidden. With `prefers-reduced-motion` the hero stays on slide 1 and shows Play.
- Mobile photo box (under 900 px) is per slide, never stretched, capped at min(58svh, 440px): slide 1 3:2 cover (the 3:2 photo is shown whole), slide 2 3:2 contain (never cropped), slide 3 Tony 4:5 cover at 50% 18% (face and upper body). Desktop framing is as before (Tony 50% width, contain).
- Other slide images are preloaded. `hero-portrait` class replaced by `hs0/hs1/hs2`.
## Round 9: PT Booking preview applied
- Base: the supplied PT Booking Preview (hero slider, 24-comparison results slider, booking calendar section, ratings, map, mobile header) applied over the current Personal Training source.
- Restored from the current source: GTM-K28JZ7N (head script + noscript, once), favicon links, `form_embed.js` helper.
- Results images: 24 comparisons added as `public/images/results/result-01..24.webp`, faces blurred in both panels. Old `client-result-*` and hero-ai images removed from `public/`.
- Booking CTAs: six `a[href="#book-consultation"]` buttons with `data-booking-cta` (header, hero, coaching, closing, sticky, footer), label **Book a Consultation Call** (**Book now** on phones). Pricing modal / form ID removed from the page.
- Fixes found in QA: 6 px header overflow at 320 px (new `max-width:340px` block in `style.css`); booking anchor landed 166 px low because `scroll-margin-top` stacked with `scroll-padding-top` (now `0`).
- New `tools/blur-booking-results.py`.
- Everything below this entry is history from earlier versions of this project (CTA wording then was "Enter Info to Get Prices"; it no longer applies to this build).

## Round 8: CTA wording "Enter Info to Get Prices" (nothing else changed)
- Every "Book a Consultation" button (header, hero, results, coaching sections, closing card, sticky mobile bar, mobile menu, modal heading, form iframe title) now reads **Enter Info to Get Prices**. Related sentences updated: meta description, hero note, step 01, two FAQ answers (beginners, what happens after I submit), the pricing FAQ, the closing paragraph and card ("We'll contact you to discuss pricing and your next steps"). Small-phone header button tightened so it stays on one line.
- Unchanged: GHL form ID, URL, embed, fields, redirects, modal behaviour, images, GTM, favicons, coaches, results. Text inside the GHL form itself is not editable from this project.

## Round 7: AI hero integrated, results reselected (draft)
**Changed files**
- `public/index.html`: hero `<img>` replaced by a `<picture>` (portrait source under 700 px, landscape otherwise), new alt text; Amber and CJ team cards removed (eight coaches remain, same order, names, titles and photos).
- `public/style.css`: hero framing only (portrait 4:5 card on phones, 16:9 card on tablets, landscape image anchored right at full height from 900 px, lighter left overlay). Nothing else.
- New images: `public/images/hero-ai-landscape-640/960/1280/1672.webp`, `hero-ai-portrait-480/720/960/1024.webp`.
- Replaced images: `public/images/client-result-01.webp`, `client-result-02.webp`, `client-result-03.webp` now show the approved selections (`22389831`, `7764d0a5`, `76d5fb68`), all six faces blurred inside the files (strong Gaussian blur in elliptical masks; everything else, including bodies, backgrounds and BEFORE/AFTER labels, untouched; 1080x1080, shown whole with `object-fit: contain`). These have no srcset or picture variants.
- Deleted: `public/images/pt-coach-guided-deadlift-*.webp` (old hero), `trainer-amber.webp`, `trainer-cj.webp`.
- Tools/docs: `tools/build-hero.py`, `tools/blur-faces.py`, `source-images/hero-ai/` (AI masters), `README.md`, `CHANGELOG.md`, `LAUNCH-CHECKLIST.md`. Removed from the project (kept private): all unblurred results originals and the old hero master.
- **Unchanged:** section order, layout, colours, typography, copy, results heading/intro/disclaimer/button, all other photos, GHL form URL/ID/embed/modal and CTA wiring, one GTM-K28JZ7N loader, favicons, `script.js`, `noindex`. No tracking or conversion actions added; clicks and modal opens are not lead events.

## Round 5: GTM and favicon
- **GTM:** replaced the empty placeholder comments with Google's standard GTM-K28JZ7N script (first in `<head>`, right after `<meta charset>`) and the standard `<noscript>` iframe immediately after `<body>`. One loader only; no duplicate GTM, gtag, Analytics or Ads loaders exist in the project.
- **Favicon:** new `favicon.ico`, 16 and 32 px PNGs and a 180 px Apple touch icon from the logo mark (white mark on black), linked in `<head>` with `?v=20261030`. `/favicon.ico` now serves this icon, replacing whatever default a platform serves.
- **Not changed:** design, copy, images, forms, GHL modal and consultation flow, `script.js`, `noindex`.


## Round 4: client results added early, old testimonial removed
- **New section `#results`** between the three benefit cards (`#program`) and "Your Goals. Your Plan. Your Coach." (`#features`): heading "Real People. Real Results.", the supplied supporting sentence, three before-and-after composites, the line "Individual results vary. Training history, consistency and other factors influence outcomes.", and a "Book a Consultation" button that opens the existing shared GHL modal (`data-open-form`).
- **Images:** `client-result-01/02/03.webp` (1080x1080, from supplied files `05fbcf7b-image.png`, `22389831-image.png`, `76d5fb68-image.png`). Whole composite kept, with both panels and BEFORE/AFTER labels; `object-fit: contain`; no crop, stretch, reorder or retouching. Masters are in `source-images/results-masters/` (outside `public/`).
- **No names, timeframes, numbers or training-format claims** are shown. Alt text is neutral.
- **Layout:** three columns from 900 px; stacked cards below that (max 30rem wide on tablet). White cards on the existing light-blue tint, 20px radius, Sora.
- **Removed:** the entire Christopher C. panel (quote, name, one-on-one/small-group note), its HTML comment, the `#reviews` section and the unused `.review-card` CSS. Normal section spacing closes the gap. Nothing replaces it.
- **Not changed:** hero, copy, other images, nav anchors (all still resolve), coach carousel, FAQ, address, GHL form/ID/embed/modal/fallback, CTA wiring, sticky mobile button, `script.js`, GTM placeholders, `noindex`. Semi-Private and Personal Training projects untouched.

## Round 3: clarity, credibility and enquiry journey (approved copy)
- **Hero:** already matched the brief (headline, "One-on-One Coaching · Los Alamitos, CA" label, sentence, button); no change.
- **Two coaching sections now distinct:** "Your Goals. Your Plan. Your Coach." explains personalization (new body; points Your Goals, Your Starting Point, Your Coach's Guidance). "Build Strength. Keep Moving Forward." explains progression and consistency (new body; points Technique Feedback, Progress Reviews, Appropriate Adjustments, Consistent Support). No benefit is repeated between them. The three benefit cards above are unchanged.
- **Client proof:** unchanged (single Christopher C. review with its mixed-format context). No additional verified testimonial was in the attachments, so no proof panel was added; missing inputs are in `CONTENT-NEEDED.md`.
- **Enquiry journey:** heading is now "YOUR NEXT STEP STARTS HERE" (same layout, id `#first-visit`, nav label "Your First Visit" unchanged); steps Send Your Enquiry, Talk Through Your Goals, Explore Your Training Options; added the line "Submitting the form is an enquiry, not a confirmed appointment." No duration, price, format, response time or free offer is stated.
- **FAQ:** five questions and answers replaced as supplied (same styling). The address answer is a link to the confirmed Google Maps location.
- **Closing section:** body now says "one-on-one coaching" instead of "one-on-one personal training"; heading, card, button and microcopy unchanged.
- **Not changed:** design, images, section order, GHL modal, form URL and ID, embed tag, CTA wiring, sticky mobile button, `script.js`, GTM placeholders, `noindex`.
- New file `CONTENT-NEEDED.md`.

---

## Round 2: focused refinements (approved copy)
- Hero headline "Build Strength. / For Life."; supporting sentence "One-on-one personal training in Los Alamitos to help you build strength, move with confidence and stay capable in everyday life." Eyebrow label and Book a Consultation button unchanged.
- Benefits heading "Strength for Today. A Plan for the Long Term." The three cards (everyday strength, technique guidance, consistency) are unchanged.
- Second coaching row heading "Build Strength. / Keep Moving Forward." on two lines; its paragraph, checklist and button unchanged.
- Photos: "Your Goals. Your Plan. Your Coach." now uses the supervised kettlebell photo (3:2, replaces the machine/dumbbell-curl photo). The closing section now uses the coach-and-client tablet photo (was the kettlebell photo) so nothing repeats.
- Spacing: section padding reduced (desktop 192px to 128px top+bottom, phone 112px to 80px, row sections 176px to 112px desktop and 96px to 64px phone; fluid in between). Hierarchy unchanged. Full-page height at 1440 px: 6,121 px to 5,515 px (about 10% shorter).
- Not changed: testimonial and context, coach details, FAQ, address, GHL modal, all CTA wiring, `script.js`, GTM placeholders.

---

Baseline: the current Personal Training project (v2.1). New visual design; approved copy unchanged.

## Design
- Dark photographic hero with a gradient overlay behind the text, coaching photo beside it (stacked with an intentional crop on phones). Two-line headline replaces the staggered one.
- Compact benefit strip, white sections, light-blue accents, three benefit cards, alternating photo/checklist rows, three-step consultation section, testimonial card, team carousel, FAQ accordion, closing consultation card, compact footer.
- Mobile layout built separately: stacked content, stacked cards, sticky bottom "Book a Consultation" button with page padding, hidden while the modal is open.
- New `i-check` icon symbol. `style.css` rewritten; the modal, carousel, team and FAQ rules are carried over unchanged.

## Where the existing copy went (nothing rewritten)
- Hero: headline, sentence, button, microcopy as before. Eyebrow = the old badges "One-on-One Coaching" and "Los Alamitos, CA". Strip = old stats ("1:1 Personal Attention", "Your Goals / Your Training Plan") plus "Los Alamitos, CA".
- Three cards (heading "Personal Training That Fits You"): Strength for Everyday Life, Guidance on Every Rep, Support to Stay Consistent (strength, movement guidance, consistency).
- Row 1 "Your Goals. Your Plan. Your Coach." + paragraph; checklist = the other three carousel cards (One-on-One Attention, A Plan for Your Goals, Progress You Can Follow).
- Row 2 "Build Confidence With Every Session" + paragraph; checklist = diagram items Exercise Guidance, Progress Reviews, Ongoing Adjustments, Consistent Support.
- Steps ("What Your First Visit Looks Like"): Your Consultation and Your Starting Point (old first-visit cards), Your Training Plan (old diagram item 2).
- Testimonial, FAQ, closing heading/body, footer, address and links: unchanged text.
- Closing card: heading "Book a Consultation" and the existing sentences "We'll contact you to arrange your consultation." and "Submitting the form does not confirm an appointment."
- **Not carried over (layout reasons):** the six-benefit diagram's item 1 text ("Begin with a conversation about your experience, goals and current training needs.", covered by the Starting Point step), the hero "Private Studio" chip, the first-visit location chips and the hero avatar "+" control. Nav labels are unchanged but re-ordered to follow the page (Training, Coaching, Progress, First Visit, Trainers); "Your Progress" now links to the second coaching row (`#progress`).

## Images
Hero deadlift/kettlebell coaching photo; row 1 dumbbell-curl photo (4:5); row 2 guided-hinge photo; closing kettlebell photo. Removed from `public/` because unused: floor-movement, tablet, first-visit and avatar derivatives (masters kept).

## Preserved
Shared modal, form URL and ID, one embed tag, GTM placeholders, `script.js`, footer address, map link, phone, email, social links, `noindex`, `robots.txt`, Sora.

## 2026-12-05: Game Plan Call + Design 1 feedback
- All 'Book a Consultation Call' / 'consultation call' wording is now 'Book Your Game Plan Call' / 'game plan call' (buttons, headings, FAQ, meta, structured-data FAQ, booking-confirmed page). Tracking event names, #book-consultation anchor id and the GHL calendar URL slug are unchanged on purpose.
- New '?' help buttons beside the main booking buttons and the calendar heading; hover/focus (desktop) or tap (mobile) shows what a game plan call is. New 'What's a game plan call?' explainer above the calendar. FAQ answer rewritten to match.
- FAQ and explainer wording follows Tony's notes; 'movement dysfunction' phrased as 'spot muscle imbalances' (needs sign-off).
- Personal Training: hero is now fixed on 'Elite Certified Trainers' (no carousel, no pause button).
- Here's What You Get: card 03 uses a clean posture illustration instead of the masked photo (AI-photo swap pending); card 04 uses the heavy barbell deadlift photo; card 06 back to the indoor incline-bench photo; card 01 now the kettlebell coaching photo; card 09 is the Satisfaction Guarantee or Your Money Back (guarantee also shown as a pill under the section heading).
- Guarantee terms are not stated on the page; get Tony's exact terms/fine print before launch.
- 2026-12-10: Removed the 'Satisfaction Guarantee or Your Money Back' badge and card 09 line (page used for ads); card 09 now has two neutral bullets.
- 2026-12-10: Footer: added Terms of Service and Refund Policy links (formulafitness.co).
- 2026-12-10: LIVE build from the method build: indexable, self-canonical https://personal-training.formulafitness.co/, og/twitter tags restored.
- 2026-12-22: Phone set to (714) 380-2562 (tel:+17143802562) to match the GHL number pool; removed the visible 'Review counts shown as supplied for design review' note.
- 2026-12-22: Added the GHL number-pool script (number_pool.js + user_session.js) in the head, same as the other pages.
