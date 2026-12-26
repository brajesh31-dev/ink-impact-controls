# Ink Impact Controls

**Every action lands.** A library of **84 original, independent UI controls** where kinetic manga-style sound-effect lettering is the moving control part, not a decorative animation.

[Explore the live interactive gallery](https://brajesh31-dev.github.io/ink-impact-controls/) · [Install any control](docs/INSTALL.md) · [Motion & choreography](docs/CHOREOGRAPHY.md) · [Source](https://github.com/brajesh31-dev/ink-impact-controls)

| 84 controls | 1 runtime file per control | 0 runtime dependencies |
| :---: | :---: | :---: |
| Native inputs and buttons | Embedded CSS, SVG and kinetic typography | No remote fonts, images or scripts |

## Contents

- [Quick start](#quick-start)
- [Component catalog](#component-catalog)
- [Interaction architecture](#interaction-architecture)
- [Testing and accessibility](#testing-and-accessibility)
- [Distribution](#distribution)
- [License](#license)

## Quick start

Download any `.js` source from the gallery and load it directly. No build step is needed for the control.

```html
<form>
  <script type="module" src="./ink-snap-toggle.js"></script>
  <ink-snap-toggle name="enabled" label="Enable notifications"></ink-snap-toggle>
  <button type="reset">Reset</button>
</form>
```

Each module registers its corresponding custom element when imported and exposes a `value` property. Controls expose their actual local state to native forms with `ElementInternals`; where useful, they dispatch input or change events. Default labels/options are examples; modify the standalone module to suit application-specific requirements. Slots are available in the disclosure, modal, menu, tooltip, and notice controls.

## Component catalog

### Switches and actions (14)

| Control | Mechanism | One-file module |
|---|---|---|
| [Snap Toggle](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-snap-toggle) | The moving KLIK/KLAK lettering is the switch thumb; it snaps in either direction with true switch state. | [JS](controls/ink-snap-toggle.js) |
| [Impact Check](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-impact-check) | A real checkbox whose ink slash writes the check, kicks the panel and lands a CHK! sound-effect graphic. | [JS](controls/ink-impact-check.js) |
| [Slash Range](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-slash-range) | A native range input with its moving ZIP! lettering tracking the exact value and direction. | [JS](controls/ink-slash-range.js) |
| [Ink Stamp Button](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-stamp-button) | BAM! is the real moving stamp head, with a native button and exact activation count. | [JS](controls/ink-stamp-button.js) |
| [Recoil Toggle](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-recoil-toggle) | An actual pressed-state button whose POW lettering recoils and settles into the selected state. | [JS](controls/ink-recoil-toggle.js) |
| [Fold Check](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-fold-check) | A native checkbox that folds its paper lettering back to reveal a real selected check. | [JS](controls/ink-fold-check.js) |
| [Split Confirm](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-split-confirm) | YES! and NO! become competing angled comic panels as one native radio is selected. | [JS](controls/ink-split-confirm.js) |
| [Press Hold](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-press-hold) | Hold a real button to charge the lettering and release to trigger a local activation. | [JS](controls/ink-press-hold.js) |
| [Double Tap Action](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-double-tap-action) | A two-beat TAP/BAM! sequence requires two actual presses before recording an activation. | [JS](controls/ink-double-tap-action.js) |
| [Favorite Star](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-favorite-star) | An actual pressed-state favorite uses a star recoil and POP! lettering to reveal its state. | [JS](controls/ink-favorite-star.js) |
| [Sound Preference](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-sound-preference) | A native switch morphs visual SHH and ON! lettering next to a wave graphic; no actual audio dependency. | [JS](controls/ink-sound-preference.js) |
| [Visibility Toggle](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-visibility-toggle) | The moving SHUT/FWIP! panel reveals or hides real content, following a true expanded state. | [JS](controls/ink-visibility-toggle.js) |
| [Lock Toggle](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-lock-toggle) | CLACK! lands as the shackle closes on a native local lock-preference switch. | [JS](controls/ink-lock-toggle.js) |
| [Undo Action](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-undo-action) | The reversal arrow and UNDO/REDO lettering exchange direction as a real local state is restored. | [JS](controls/ink-undo-action.js) |

### Selection controls (14)

| Control | Mechanism | One-file module |
|---|---|---|
| [Ink Radio](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-radio) | A CHK! stamp travels underneath the chosen option in a true keyboard-operable radio group. | [JS](controls/ink-radio.js) |
| [Panel Segmented Selector](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-panel-segmented-selector) | A slanted SWISH panel slides underneath the active native radio, tracking actual layout width. | [JS](controls/ink-panel-segmented-selector.js) |
| [Dropdown Impact](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-dropdown-impact) | FWIP! lettering tilts and an options strip unfolds to select a real sort preference. | [JS](controls/ink-dropdown-impact.js) |
| [Option Chips](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-option-chips) | Individual tiny TK! seals drop into actual checked chips; removing a choice reverses the seal. | [JS](controls/ink-option-chips.js) |
| [Multi-choice Tokens](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-multi-choice-tokens) | SNAP! marks and a three-tick meter track actual selected state tokens. | [JS](controls/ink-multi-choice-tokens.js) |
| [Focus Radio Group](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-focus-radio-group) | A manga ZOOM! cursor travels vertically between actual native radio choices. | [JS](controls/ink-focus-radio-group.js) |
| [Rating Stars](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-rating-stars) | A KIRAN! caption tracks the exact selected star rating, with visible progressive fill. | [JS](controls/ink-rating-stars.js) |
| [Color Swatch](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-color-swatch) | SPLAT! moves to the selected ink swatch and takes its actual color. | [JS](controls/ink-color-swatch.js) |
| [Two-option Flip](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-two-option-flip) | A physical typographic hinge flips between actual front and back preferences. | [JS](controls/ink-two-option-flip.js) |
| [Three-way Mode Switch](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-three-way-mode-switch) | SHH/KLIK/ZAP lettering physically travels between native detail-mode choices. | [JS](controls/ink-three-way-mode-switch.js) |
| [Select All](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-select-all) | A SWEEP! mark selects all real checkboxes, and MIX! shows partial selection. | [JS](controls/ink-select-all.js) |
| [Indeterminate Checkbox](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-indeterminate-checkbox) | A DASH stroke joins a second slash to form a check, then retracts to empty. | [JS](controls/ink-indeterminate-checkbox.js) |
| [Choice Wheel](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-choice-wheel) | WHIP! typography rotates around a compass dial to indicate the actual chosen direction. | [JS](controls/ink-choice-wheel.js) |
| [Choice Grid](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-choice-grid) | THUK! lettering pops into selected anchor cell with actual native radio state. | [JS](controls/ink-choice-grid.js) |

### Range, numeric and drag (14)

| Control | Mechanism | One-file module |
|---|---|---|
| [Impact Stepper](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-impact-stepper) | A typed numeric glyph slams upward or downward with each bounded activation. | [JS](controls/ink-impact-stepper.js) |
| [Twin Handle Range](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-twin-handle-range) | ZIP and WHAM lettering tracks two constrained independent real sliders. | [JS](controls/ink-twin-handle-range.js) |
| [Volume Range](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-volume-range) | The sound-effect meter grows as its actual visual level changes; no audio playback. | [JS](controls/ink-volume-range.js) |
| [Zoom Range](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-zoom-range) | ZOOM! typography scales inside a fixed frame with the actual 50–200% value. | [JS](controls/ink-zoom-range.js) |
| [Percent Dial](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-percent-dial) | KLIK! lettering follows a real intensity value along a rotary gauge. | [JS](controls/ink-percent-dial.js) |
| [Drag Split Compare](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-drag-split-compare) | SWISH! is the draggable split between two original inline mountain illustrations. | [JS](controls/ink-drag-split-compare.js) |
| [Bounded Counter](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-bounded-counter) | Each TA! slot stands up on a real reservation and drops on release. | [JS](controls/ink-bounded-counter.js) |
| [Quantity Stepper](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-quantity-stepper) | Numbered TIK tickets slide onto the actual copies stack and retract on removal. | [JS](controls/ink-quantity-stepper.js) |
| [Time Range](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-time-range) | TIK and TAK follow real start and end times while preserving a fifteen-minute gap. | [JS](controls/ink-time-range.js) |
| [Horizontal Scrubber](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-horizontal-scrubber) | The SKRR! playhead follows a real 0–48 frame scrubber over drawn film frames. | [JS](controls/ink-horizontal-scrubber.js) |
| [Color Hue Slider](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-color-hue-slider) | CHROMA! ink color and the angled marker precisely track the accent hue. | [JS](controls/ink-color-hue-slider.js) |
| [Discrete Step Range](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-discrete-step-range) | CHK! moves between five real compression levels as the discrete cells fill. | [JS](controls/ink-discrete-step-range.js) |
| [Two-value Balance](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-two-value-balance) | TEETER! sits over a physical balance beam with a conserved 100-point allocation. | [JS](controls/ink-two-value-balance.js) |
| [Sortable Chips](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-sortable-chips) | SHUF! chips move by pointer dragging or accessible up/down controls, preserving order. | [JS](controls/ink-sortable-chips.js) |

### Disclosure and navigation (14)

| Control | Mechanism | One-file module |
|---|---|---|
| [Accordion Slash](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-accordion-slash) | SLASH/FOLD changes actual disclosure state with an animated ink crease. | [JS](controls/ink-accordion-slash.js) |
| [Disclosure Triangle](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-disclosure-triangle) | The PEEK lettering is a physical rotating disclosure triangle for real content. | [JS](controls/ink-disclosure-triangle.js) |
| [Motion Tabs](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-motion-tabs) | A SWISH stroke travels below accessible tabs, with independent slot content. | [JS](controls/ink-motion-tabs.js) |
| [Breadcrumb Jump](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-breadcrumb-jump) | ZIP! underlines the chosen local breadcrumb level and updates the actual location state. | [JS](controls/ink-breadcrumb-jump.js) |
| [Pagination Flip](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-pagination-flip) | The page number pivots like a comic leaf on actual next and previous actions. | [JS](controls/ink-pagination-flip.js) |
| [Mobile Menu](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-mobile-menu) | FWIP/KRAK follows the real navigation disclosure as three bars turn into a cross. | [JS](controls/ink-mobile-menu.js) |
| [Search Reveal](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-search-reveal) | ZIP/SWISH expands a real search field, with Escape and retained form text. | [JS](controls/ink-search-reveal.js) |
| [Drawer Trigger](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-drawer-trigger) | YANK! shifts the handle as an actual supplemental drawer appears or closes. | [JS](controls/ink-drawer-trigger.js) |
| [Modal Confirm](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-modal-confirm) | WAIT/BAM marks a real native modal and an explicit local confirmation. | [JS](controls/ink-modal-confirm.js) |
| [Tooltip Pop](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-tooltip-pop) | POP! enters with real hover or focus, and Escape dismisses the hint. | [JS](controls/ink-tooltip-pop.js) |
| [Popover Toggle](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-popover-toggle) | POF! pivots as the actual contextual controls open; Escape and outside press close. | [JS](controls/ink-popover-toggle.js) |
| [Step Progress](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-step-progress) | GO! points at the exact current step and reverses as the user moves back. | [JS](controls/ink-step-progress.js) |
| [Carousel Controls](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-carousel-controls) | SWISH! moves the actual three-frame strip in either direction. | [JS](controls/ink-carousel-controls.js) |
| [Back to Top](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-back-to-top) | A ZIP arrow recoils upward while the native scroll request returns to the top. | [JS](controls/ink-back-to-top.js) |

### Input and editing (14)

| Control | Mechanism | One-file module |
|---|---|---|
| [Character Counter](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-character-counter) | TAP/HUSH/STOP lettering and the ink fill follow the actual note length. | [JS](controls/ink-character-counter.js) |
| [Clearable Input](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-clearable-input) | ERASE! ink slash crosses a real text field when its current value is cleared. | [JS](controls/ink-clearable-input.js) |
| [Password Reveal](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-password-reveal) | PEEK/SHUT flips the actual password input type without storing or transmitting text. | [JS](controls/ink-password-reveal.js) |
| [Validation Input](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-validation-input) | WAIT/CHK/NOPE stamps reflect the browser’s actual email-format validity. | [JS](controls/ink-validation-input.js) |
| [Search Filter](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-search-filter) | SCAN! marks a genuine, case-insensitive filter over the visible supply list. | [JS](controls/ink-search-filter.js) |
| [Tag Input](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-tag-input) | TIK! stamps each real distinct tag into the list, with removal and form serialization. | [JS](controls/ink-tag-input.js) |
| [Copy Button](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-copy-button) | CLIK/COPIED/NOPE reflects the actual local clipboard result without fake success. | [JS](controls/ink-copy-button.js) |
| [File Input](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-file-input) | DROP! reveals a real local filename ticket and supports removal; nothing is uploaded. | [JS](controls/ink-file-input.js) |
| [Textarea Expand](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-textarea-expand) | STRETCH/FOLD enlarges a real editor without changing its underlying text. | [JS](controls/ink-textarea-expand.js) |
| [PIN Code Entry](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-pin-code-entry) | TIK stamps each filled digit cell from a real numeric input; no verification or network. | [JS](controls/ink-pin-code-entry.js) |
| [Editable Label](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-editable-label) | EDIT/CHK stamps a committed label only on Save; Cancel discards the draft. | [JS](controls/ink-editable-label.js) |
| [Inline Number Edit](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-inline-number-edit) | STAMP/CHK commits a typed quantity and clamps only when saved. | [JS](controls/ink-inline-number-edit.js) |
| [Date Choice](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-date-choice) | FLIP! turns the visible calendar day as the real ISO date changes. | [JS](controls/ink-date-choice.js) |
| [Time Choice](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-time-choice) | TIK TAK follows the native time value with real hour and minute hand positions. | [JS](controls/ink-time-choice.js) |

### Feedback and utility (14)

| Control | Mechanism | One-file module |
|---|---|---|
| [Dismiss Notice](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-dismiss-notice) | PING is replaced by REWIND only on actual dismissal; Undo restores the notice. | [JS](controls/ink-dismiss-notice.js) |
| [Progress Bar](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-progress-bar) | ZOOM/DONE moves with real progress and accessible numeric status. | [JS](controls/ink-progress-bar.js) |
| [Circular Progress](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-circular-progress) | RUSH! orbits the actual progress ring with precise accessibility state. | [JS](controls/ink-circular-progress.js) |
| [Status Badge](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-status-badge) | SKETCH/CHECK/DONE stamps follow the explicitly selected local status. | [JS](controls/ink-status-badge.js) |
| [Toast Trigger](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-toast-trigger) | PING/POP opens a truthful local reminder that can be dismissed. | [JS](controls/ink-toast-trigger.js) |
| [Countdown](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-countdown) | TIK TAK pulses with a real monotonic local countdown, with pause and reset. | [JS](controls/ink-countdown.js) |
| [Stopwatch](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-stopwatch) | DASH! pulses while a monotonic elapsed-time counter is genuinely running. | [JS](controls/ink-stopwatch.js) |
| [Skeleton Preference](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-skeleton-preference) | ON/OFF controls a real, explicitly labeled local shimmer preview. | [JS](controls/ink-skeleton-preference.js) |
| [Tabular Sort](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-tabular-sort) | ZIP! reverses a real stable sort of the compact table’s numeric column. | [JS](controls/ink-tabular-sort.js) |
| [Filter Reset](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-filter-reset) | SWEEP! actually clears the selected filters and returns their form values. | [JS](controls/ink-filter-reset.js) |
| [List Selection](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-list-selection) | CHK stamps genuine selected items into the compact selection tray. | [JS](controls/ink-list-selection.js) |
| [Keyboard Shortcut Recorder](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-keyboard-shortcut-recorder) | REC/WAIT captures an explicitly armed, focused local shortcut without global listeners. | [JS](controls/ink-keyboard-shortcut-recorder.js) |
| [Export Action](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-export-action) | SHOO! requests a real local JSON download with bytes matching the visible preview. | [JS](controls/ink-export-action.js) |
| [Final Action Review](https://brajesh31-dev.github.io/ink-impact-controls/demo.html?control=ink-final-action-review) | WAIT/CHECK/DONE follows an explicit local review, confirmation, cancellation and undo. | [JS](controls/ink-final-action-review.js) |

## Interaction architecture

```mermaid
flowchart LR
  A[Native input or deliberate action] --> B[Validated local state]
  B --> C[Native form value]
  B --> D[Visual lettering and geometry]
  B --> E[Accessible text or state]
  D --> F[Reduced-motion adaptation]
```

A control does not require the gallery, a shared CSS file, a runtime library, or a network fetch. The gallery imports only the modules shown on each page. The state is authoritative; animation never determines whether an action succeeded.

- [Architecture and extension conventions](docs/ARCHITECTURE.md)
- [Detailed choreography](docs/CHOREOGRAPHY.md)
- [Accessibility and testing](docs/ACCESSIBILITY.md)

## Testing and accessibility

```sh
npm install
npm run check
npx playwright install --with-deps --only-shell chromium
npm test
npm run pack:release -- ./dist
```

The browser harness exercises independent demos at 930, 390 and 320 pixels, with ordinary and reduced motion. Tests check real values, reset behavior, visible state, expected actions and absence of external requests/overflow. Development test dependencies are not included in distributed packages. Native input behavior and labels are preserved where possible; no claim is made of exhaustive assistive-technology or hardware certification.

## Distribution

Use the individual one-file sources, the individual GitHub Packages or the umbrella package. GitHub Pages deploys through Actions. See the [installation index](docs/INSTALL.md) for all package names and registry setup, and [release workflow](docs/RELEASE.md) for verification details. No npmjs staging or publication is part of this release.

## License

MIT © Brajesh Kumar. Original vector illustrations, lettering and interaction choreography; no third-party franchise imagery or music included. See [LICENSE](LICENSE) and [NOTICE](NOTICE.md).
