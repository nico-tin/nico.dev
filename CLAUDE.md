# nico.dev

## Design guidance

Apply these three references whenever building or changing UI here:

- **Impeccable** (https://github.com/pbakaus/impeccable): the quality bar. Avoid default-AI tells (Inter everywhere, purple-to-blue gradients, nested cards, gray text on colored backgrounds, icon tile above every heading, cream page + thin serif + italic accent + pill buttons). Build each page around one strong idea. Finish with a critique pass (usability) and an audit pass (accessibility, performance, theming, responsive), fixing P0 and P1 issues first.
- **Taste Skill** (https://github.com/Leonxlnx/taste-skill): plain copy, one design system, one section per screen, equal left and right edges, real photography and real brand icons rather than placeholders, a hero entrance plus one or two deliberate moments, quiet micro-interactions, shader and scroll effects only where the subject is technical. Verify in a real browser.
- **unslop** (https://github.com/heydamir/unslop): audit for slop first (glows, emoji labels, shouty copy, uneven spacing), set a direction from the product, then fix pass by pass. If a screen is already good, say so and only suggest small refinements.

Working rules:
1. Before designing, state the direction (audience, tone, one signature idea) in a sentence or two.
2. Use a consistent spacing scale and a deliberate type pairing; define them as tokens once.
3. Check the result in Chromium at mobile and desktop widths before calling it done.
4. Keep copy short, specific, and free of marketing filler.
