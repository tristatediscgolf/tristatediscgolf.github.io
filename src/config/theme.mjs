// ============================================================================
// SITE COLOR PALETTE
// ============================================================================
// Change the site's colors here. Every page and component uses these values
// through Tailwind classes named `brand-<key>`, e.g. `bg-brand-primary`,
// `text-brand-secondary`, `border-brand-border`, `bg-brand-accent/10`.
//
// The keys describe each color's ROLE, not its hue, so you can swap in new
// colors without renaming anything. Use 6-digit hex values.
//
// After changing `primary`, also update "theme_color" in public/site.webmanifest
// (that file is static and can't read this one).
// ============================================================================

export const brandColors = {
  // Slate gray: page title banners, footer, headings, active nav item
  primary: '#334155',
  // Blue: links and informational tags
  secondary: '#1F6FB5',
  // Green: buttons, calls to action, link hover
  accent: '#2F855A',
  // Light green: link hover on dark (primary) backgrounds
  'accent-light': '#9AE6B4',
  // Dark slate: nav links and strong body text
  ink: '#1E293B',
  // Light slate: tag backgrounds and image placeholders
  muted: '#E2E8F0',
  // Near white: hero background and light text on dark backgrounds
  surface: '#F1F5F9',
  // Card, panel, and divider borders
  border: '#CBD5E1',
  // Page background
  background: '#F8FAFC'
};
