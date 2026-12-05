# Round 2 report (browser-tasks-2.md)

Every step was saved in the Squarespace editor. Nothing was published, no page was deleted, and billing was not touched.

## Done
1. **Custom CSS:** replaced with `custom.css` v2. The site has no `#sections`, so 2 selectors use `#page` instead:
   - `.homepage #sections > .page-section:first-child .section-background` became `.homepage #page .page-section:first-child .section-background`
   - `#sections .page-section .content-wrapper` became `#page .page-section .content-wrapper`
2. **Palette:** EDEBE7 / 8E8E95 / E10620 / 141416 / 0B0B0C.
3. **Themes:** all 10 edited.
   - Background is Darkest; text, links and nav are Lightest; meta text is Light accent.
   - Primary button is Lightest with Darkest text; form fields are Dark accent.
   - No setting uses Accent.
   - Every section and the footer use Darkest 1 (Black).
4. **Fonts:** Inter everywhere.
   - Headings: 500, -0.03em.
   - Body: 400, 1.125rem, line height 1.7.
   - Buttons and header button: 500, no uppercase.
5. **Buttons:** primary and secondary are pills.
6. **Home:** exactly 3 sections.
   - Hero: label, H1, body, "See the work" → /work and "Get in touch" → /contact. Empty image block on the right.
   - The Lab: label, H2, body, "All projects" → /work.
   - The Club: label, H2, body. Newsletter block with "Join the waitlist" and the footnote "No spam. One email when the doors open." Below it, "Or just talk to us:" with both emails and X @necioplit.
   - Marquee, pricing, video, stock images and "Connect Now" deleted.
7. **About:** intro, manifesto (5 lines, H3), Raul and Dennis in two columns, and the "Want in?" CTA with "Join the waitlist" → /contact. Stock photo and template form removed.
8. **Contact:**
   - Intro on the left, with "// DIRECT LINE" and the emails and X below it.
   - Form on the right: Name, Email, "What's this about?" (required dropdown with the 5 options), Message, and the "Keep me posted…" checkbox.
   - Submit button reads "Send transmission". After-submit text: "Got it. A human will get back to you soon."
   - Stock image removed and the section shortened (26 → 16 rows).
9. **Work:**
   - Section is Black; stock background image removed.
   - "Coming soon" is now a title-only **Draft**: the "Edge AI Acceleration" text and gallery section were deleted, and the featured image removed.
10. **Footer:**
    - Black theme, tagline on the left.
    - Emails and X stacked at paragraph size.
    - © line is Paragraph 3 and right-aligned. Nothing is cut off at 390px.

## Not done / needs a human
- **Lab Summary block:** Squarespace Summary blocks can't use a Portfolio page as their source, and Work is a Portfolio. Only "Services" and "Course" were offered. The block was removed; the "All projects" button is there instead. To get it, Work would have to be rebuilt as a Blog (copy.md already plans that).
- **Form emails to both founders:** Squarespace only notifies the account email (raul@). Notifications are also disabled during the trial. Adding Dennis needs a contributor account or an extra storage option, such as Google Sheets or Zapier.
- **Newsletter placeholder:** the block has no placeholder setting, so it shows "Email Address" instead of "your@email.com".
- **Contact side newsletter block** (copy.md, not in the brief): not added.
- **Work intro** ("// THE ARCHIVE…"): the Portfolio layout has no intro section, so it wasn't added. With no published projects, /work is an empty black page.
- **The 3 template projects** (5G Network Orchestrator, Quantum-Ready Scheduler, Autonomous Fleet Brain) are still drafts with stock thumbnails. The brief didn't mention them, and drafts aren't public.

## Layout nits seen in the screenshots
- Desktop Home hero text starts about 300px in, not on the left margin.
- The "All projects" and About "Join the waitlist" buttons are large pills on the right.
- On phone:
  - Footer order is tagline → © → emails.
  - Home Club order is text → "Or just talk to us" → waitlist form.
  - Fluid Engine set these orders automatically; fix them in the mobile layout view if wanted.
- Labels in Paragraph 3 show uppercase from the CSS, including the © line ("SHASEDRMZ").

## Screenshots
`01–09` desktop (1568px wide), `10–17` phone (390px), all from Squarespace preview mode.
