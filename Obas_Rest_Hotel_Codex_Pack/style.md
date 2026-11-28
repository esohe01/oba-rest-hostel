# Oba’s Rest Hotel — visual identity and UI guide

## Product feel
Build a minimalist luxury hotel experience with an architectural, editorial character. Art direction should feel intentional, calm and distinctive rather than like a generic hotel template. Use generous whitespace, large photography, considered asymmetry and a varied rhythm as visitors scroll. Keep the interface clear and welcoming.

## Design tokens
Use these shared CSS tokens across the website. Olive is a recurring brand colour, not a small decorative accent.

```css
:root {
  --color-olive: #596044;
  --color-sage: #899078;
  --color-deep-olive: #343B2B;
  --color-ivory: #F3F0E7;
  --color-stone: #DCD5C7;
  --color-espresso: #342A22;
}
```

Alternate deep olive, muted olive and warm ivory sections. Use espresso for readable text and stone for supporting surfaces. Do not add bright accent colours or arbitrary gradients. Maintain clear contrast, visible focus, readable body text and comfortable touch targets.

## Typography
- Display: Bodoni Moda, self-hosted from the free SIL Open Font License package; fall back to Cormorant Garamond, Georgia and a generic serif.
- Body and interface: Montserrat, self-hosted from the free SIL Open Font License package; fall back to Arial and a generic sans-serif.
- Use Bodoni Moda for the hotel name, section headlines, room categories and editorial statements. Use Montserrat for body text, navigation, labels and controls.
- Use large but controlled display sizes, generous line-height and deliberate line breaks. Avoid oversized text that crowds mobile layouts.

## Navigation and routes
- Preserve the existing four routes: Home, Rooms & Suites, Amenities & Guest Information, Location & Contact.
- Use a compact wordmark and crown, Home, Rooms & Suites, Experience, Amenities and Contact links, plus a restrained enquiry action where appropriate.
- Experience points to the homepage showcase for the confirmed guest area, food and bar, and swimming pool.
- Preserve functional mobile navigation, keyboard access and active/focus states.

## Homepage story
Use this order: cinematic hero; concise hotel introduction; four room categories; guest area; food and bar; swimming pool; confirmed amenities; location and contact; footer. Give each section its own composition and connect them through spacing, typography and restrained motion. Avoid repeating the same card grid or image/text arrangement.

The hero should use a wide architectural bedroom photograph with a cream bed and off-white duvet. The hotel name is the focal point, treated as an elegant suspended sign integrated into the scene. Keep one primary hero action: Explore Rooms. Use text links for secondary actions.

## Rooms, facts and enquiry language
- Show Junior Suite; Suite (Standard / Executive Suite); Penthouse Suite; Presidential Suite.
- The overall hotel price range is ₦30,000–₦230,000 per night. Do not assign a category-specific price, feature, room number or availability without approval.
- Confirmed facilities: 24-hour power, parking for every room, guest area, food and bar, and swimming pool.
- Do not invent policies, room facilities or service details. Direct guests to reception when a detail is not confirmed.
- Use “Request a booking”, “Make an enquiry” or “Contact reception.” A request is not a booking confirmation. Reception checks availability and confirms every booking.
- Preserve the approved address reference (Airport Road, Benin City, Edo State, Nigeria) and phone/WhatsApp number 08163186622. Do not invent an exact street address or map pin.

## Images
- Use cohesive, realistic illustrative concepts with warm natural light, architectural framing and believable materials.
- Requested concepts: hero master bedroom with cream bedding; guest area; food/bar; swimming pool. Use approved hotel photos only when supplied.
- Keep generated concepts clearly identified as illustrative and not actual photographs of Oba’s Rest Hotel. Do not imply an image verifies a facility or room detail beyond approved text.
- Use descriptive alt text for visible content, preserve focal points while cropping, and avoid repeating the same image without a clear reason.

## Motion
Use restrained reveals, image masks, subtle image scale and carefully chosen sticky storytelling when they support the page narrative. Never hijack scrolling or hide content if JavaScript or an observer fails. Animate once where appropriate, support `prefers-reduced-motion`, and keep the experience usable without motion. Avoid adding animation libraries without a specific need.

## Existing functionality
Preserve the React, TypeScript, Vite and React Router application, all four routes, crown identity, phone and WhatsApp links, enquiry behaviour, accessibility features and the Botpress webchat integration. Botpress is the approved chatbot platform for this project; do not replace it with Chatbase or invent chatbot replies.
