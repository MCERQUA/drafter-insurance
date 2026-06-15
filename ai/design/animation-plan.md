# Animation Plan

## Motion Philosophy
**Overall level:** Moderate-to-rich
**Why:** Every competitor is static. Rich motion is our biggest visual differentiator after dark mode. Animations make the site feel premium and modern.

## Entrance Animations
| Element | Animation | Duration | Delay | Trigger |
|---------|-----------|----------|-------|---------|
| Hero H1 | Fade up + blur-in | 0.6s | 0s | Page load |
| Hero subtitle | Fade up + blur-in | 0.5s | 0.2s | Page load |
| Hero CTAs | Fade up | 0.4s | 0.4s | Page load |
| Hero decorative element | Fade in + float | 0.8s | 0.3s | Page load |
| Trust bar items | Fade in | 0.4s | 0.1s stagger | Scroll |
| Section headings | Fade up + blur-in | 0.5s | 0s | Scroll |
| Coverage cards | Stagger fade up | 0.4s each | 0.1s stagger | Scroll |
| How It Works steps | Stagger fade in | 0.4s each | 0.2s stagger | Scroll |
| Why Choose Us cards | Stagger fade up | 0.4s each | 0.1s stagger | Scroll |
| Stats numbers | Count up | 1.5s | 0s | Scroll |
| Testimonial cards | Stagger fade up | 0.4s each | 0.15s stagger | Scroll |
| FAQ items | Fade in | 0.3s | 0s | Scroll |
| Final CTA | Fade up | 0.5s | 0s | Scroll |

## Hover Interactions
| Element | Hover Effect | Purpose |
|---------|-------------|---------|
| CTA buttons (amber) | Scale 1.05 + shadow glow | Invites click |
| Coverage cards | Lift up -8px + shadow + border glow | Shows interactivity |
| Nav links | Underline slide in | Navigation feedback |
| "Learn More" links | Arrow slides right | Forward motion cue |

## Scroll Effects
| Effect | Where | Description |
|--------|-------|-------------|
| Navbar solid on scroll | Navbar | Transparent → solid dark bg after 100px scroll |
| Smooth scroll | All pages | Lenis smooth scroll with lerp 0.1 |

## Continuous Animations
| Element | Animation | Purpose |
|---------|-----------|---------|
| Floating gradient orbs | Slow drift/pulse (12-15s) | Hero + CTA section ambient backgrounds |
| Subtle grid pattern | Very slow drift (30s) | Background visual interest matching drafting theme |

## Performance Rules
- All animations respect `prefers-reduced-motion`
- No animation longer than 1.5s (except counters at 2s)
- Stagger delays max 0.15s between items
- Use `will-change` sparingly
- Disable parallax/floating orbs on mobile
