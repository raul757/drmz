# Round 2 — "weightless" redesign (for the Claude-in-Chrome session)

**Before you start:**
1. Replace the Custom CSS with the new `custom.css`: select all, delete, paste, save.
2. Attach `copy.md` to the Chrome session together with this prompt, because the session needs the text.
3. You upload images yourself: the header logo (`shase-eyes-white.png`), the favicon
   (`shase-favicon.png`) and the hero image (`shase-logo-white.png`).

---

You're working in my Squarespace site shasedrmz.org (7.1, Fluid Engine) using Claude in Chrome.
Goal: a calm, modern, dark, easy-to-read site. **No text may be red. No gray backgrounds.**
Rules: don't delete pages, don't publish or change visibility, don't touch billing.
You **may** delete template sections, blocks, stock photos and demo content on Home, About,
Contact and Work. Save after each step and tell me what you did.

**1. Palette (Site Styles → Colors → edit palette)**
- Lightest: #EDEBE7
- Light accent: #8E8E95
- Accent: #E10620
- Dark accent: #141416
- Darkest: #0B0B0C

**2. Make every theme dark (Site Styles → Colors → each theme)**
Edit ALL themes (White, White Bold, Light, Light Bold, Bright, Bright Inverse, Dark, Dark Bold,
Black, Black Bold) so none of them can produce a light or gray section:
- Background: Darkest (use Dark accent for the "Dark" themes)
- Headings, paragraphs, links, navigation links, site title: Lightest
- Small meta text (dates, categories, captions): Light accent
- Primary button: background Lightest, text Darkest
- Secondary and tertiary buttons: outline or transparent, text Lightest
- Form fields: background Dark accent, text Lightest, border Light accent
- **Nothing** uses Accent (red) for text or background. The CSS handles the one red button.
Then set every section on every page **and the footer** to the Black theme.

**3. Fonts (Site Styles → Fonts)**
- Headings: Inter, weight 500, letter spacing -0.03em, line height 1.05
- Paragraphs: Inter, weight 400. Paragraph 2 size about 18px, line height 1.7
- Buttons: Inter, weight 500, **no uppercase**, letter spacing 0
- Navigation: Inter 400, no uppercase

**4. Buttons (Site Styles → Buttons)**
All button styles: pill shape (fully rounded), solid primary.

**5. Home: rebuild with the text from copy.md**
- Delete: the stock photo hero background, the "Level Up Online" scrolling text, the video,
  the Gold Subscription block, the "Follow Our Momentum" marquee, and every stock photo.
- Build these sections in order, all in the Black theme, with lots of empty space:
  1. Hero: label, H1 "Shase your dreams.", body text, buttons "See the work" (/work, primary)
     and "Get in touch" (/contact, secondary). Text on the left half, and an **empty image block
     on the right half** where I'll put the logo.
  2. The Lab: label, H2, text, and the Summary block with the latest 3 Work posts (keep it if
     it exists).
  3. What we make: label, H2, and 4 columns (Tools, Apps, Games, Software) with their one-liners.
  4. The Club: label, H2, text, Newsletter block (button "Join the waitlist"), small "No spam" line.
  5. Talk to us: centered H2, text, button "Contact us" → /contact.
- Labels (the lines starting with //) go in **Paragraph 3** style.

**6. About: rebuild from copy.md**
Delete the template text, form and stock photos. Build: intro (label, H1, body), manifesto
(5 lines, large text), two founder columns (Raul / Dennis with label, bio, email link),
CTA "Want in?" with a button to /contact. No big empty gaps; sections should be about as tall as
their content plus generous padding.

**7. Contact: rebuild from copy.md**
Delete the template text and stock photo. Build: intro (label, H1, body) on the left, the form
on the right with the fields from copy.md (Name, Email, "What's this about?" dropdown, Message,
newsletter checkbox; button "Send transmission"; success message). Submissions go to
raul@shasedrmz.org and dennis@shasedrmz.org. Below it: "Direct line" with both emails, X @necioplit,
and a Newsletter block.

**8. Work**
- The page and its posts use the Black theme.
- Delete the demo case study content ("Edge AI Acceleration", "We slashed inference latency by
  70%" and its images). The "Coming soon" post stays a draft with only its title.

**9. Footer**
- Black theme.
- Left: "SHASE — shase your dreams."
- Middle: raul@shasedrmz.org, dennis@shasedrmz.org and X @necioplit, **each on its own line**
  (no "·" between them), at normal paragraph size, not heading size.
- Right: "© 2026 shasedrmz · Impressum · Privacy · Cookie settings" in small text.
- Check the phone layout: nothing cut off at the edges.

**10. Check**
Preview Home, About, Contact and Work at desktop and phone width. Confirm: no red text, no gray
sections, no stock photos, no template copy left. Send me screenshots of each page and a list of
anything you couldn't do.
