# Accessibility

## Principles

Use native radio, checkbox, switch, range, search, text, time, date, and file inputs where possible. Buttons use explicit type and state. Selection, disclosure, feedback and progress expose ARIA state or live text. Decorative graphics are hidden from assistive technology when they do not convey additional information.

Controls implement form-associated custom-element callbacks for reset and disabled state. Interactive targets remain keyboard-operable. Escape cancels or dismisses appropriate local overlays, and focus returns on dismissal where applicable. Drag-based choices have keyboard alternatives.

## Reduced motion

CSS media queries remove nonessential transition/animation. Local timers continue based on monotonic time rather than animation frames. A shimmer preview does not indicate true background loading, and audio preferences are local visual values, not automatic playback.

## Verification scope

The browser suite tests Chromium with desktop and narrow viewports, ordinary and reduced motion, plus exact values, form reset, no external requests and horizontal overflow. This is not a substitute for platform-specific assistive technology testing, full WCAG certification, or an application-level security assessment.
