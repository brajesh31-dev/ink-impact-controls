# Installation

Each control is one self-contained ES module. Copy its `.js` file and use a module script; no CSS, external fonts, assets or third-party runtime libraries are required. The gallery exposes a direct download for each module.

## Registry setup

Configure this package scope to use GitHub Packages (not the public npm registry):

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Authenticate to GitHub Packages with your own permitted credentials if required by the registry. Never place an access token in the source code or commit an authenticated npm configuration.

Once a verified release is published to GitHub Packages, the individual commands are:

| Component | GitHub Packages command |
|---|---|
| Snap Toggle | npm install @brajesh31-dev/ink-snap-toggle |
| Impact Check | npm install @brajesh31-dev/ink-impact-check |
| Slash Range | npm install @brajesh31-dev/ink-slash-range |
| Ink Stamp Button | npm install @brajesh31-dev/ink-stamp-button |
| Recoil Toggle | npm install @brajesh31-dev/ink-recoil-toggle |
| Fold Check | npm install @brajesh31-dev/ink-fold-check |
| Split Confirm | npm install @brajesh31-dev/ink-split-confirm |
| Press Hold | npm install @brajesh31-dev/ink-press-hold |
| Double Tap Action | npm install @brajesh31-dev/ink-double-tap-action |
| Favorite Star | npm install @brajesh31-dev/ink-favorite-star |
| Sound Preference | npm install @brajesh31-dev/ink-sound-preference |
| Visibility Toggle | npm install @brajesh31-dev/ink-visibility-toggle |
| Lock Toggle | npm install @brajesh31-dev/ink-lock-toggle |
| Undo Action | npm install @brajesh31-dev/ink-undo-action |
| Ink Radio | npm install @brajesh31-dev/ink-radio |
| Panel Segmented Selector | npm install @brajesh31-dev/ink-panel-segmented-selector |
| Dropdown Impact | npm install @brajesh31-dev/ink-dropdown-impact |
| Option Chips | npm install @brajesh31-dev/ink-option-chips |
| Multi-choice Tokens | npm install @brajesh31-dev/ink-multi-choice-tokens |
| Focus Radio Group | npm install @brajesh31-dev/ink-focus-radio-group |
| Rating Stars | npm install @brajesh31-dev/ink-rating-stars |
| Color Swatch | npm install @brajesh31-dev/ink-color-swatch |
| Two-option Flip | npm install @brajesh31-dev/ink-two-option-flip |
| Three-way Mode Switch | npm install @brajesh31-dev/ink-three-way-mode-switch |
| Select All | npm install @brajesh31-dev/ink-select-all |
| Indeterminate Checkbox | npm install @brajesh31-dev/ink-indeterminate-checkbox |
| Choice Wheel | npm install @brajesh31-dev/ink-choice-wheel |
| Choice Grid | npm install @brajesh31-dev/ink-choice-grid |
| Impact Stepper | npm install @brajesh31-dev/ink-impact-stepper |
| Twin Handle Range | npm install @brajesh31-dev/ink-twin-handle-range |
| Volume Range | npm install @brajesh31-dev/ink-volume-range |
| Zoom Range | npm install @brajesh31-dev/ink-zoom-range |
| Percent Dial | npm install @brajesh31-dev/ink-percent-dial |
| Drag Split Compare | npm install @brajesh31-dev/ink-drag-split-compare |
| Bounded Counter | npm install @brajesh31-dev/ink-bounded-counter |
| Quantity Stepper | npm install @brajesh31-dev/ink-quantity-stepper |
| Time Range | npm install @brajesh31-dev/ink-time-range |
| Horizontal Scrubber | npm install @brajesh31-dev/ink-horizontal-scrubber |
| Color Hue Slider | npm install @brajesh31-dev/ink-color-hue-slider |
| Discrete Step Range | npm install @brajesh31-dev/ink-discrete-step-range |
| Two-value Balance | npm install @brajesh31-dev/ink-two-value-balance |
| Sortable Chips | npm install @brajesh31-dev/ink-sortable-chips |
| Accordion Slash | npm install @brajesh31-dev/ink-accordion-slash |
| Disclosure Triangle | npm install @brajesh31-dev/ink-disclosure-triangle |
| Motion Tabs | npm install @brajesh31-dev/ink-motion-tabs |
| Breadcrumb Jump | npm install @brajesh31-dev/ink-breadcrumb-jump |
| Pagination Flip | npm install @brajesh31-dev/ink-pagination-flip |
| Mobile Menu | npm install @brajesh31-dev/ink-mobile-menu |
| Search Reveal | npm install @brajesh31-dev/ink-search-reveal |
| Drawer Trigger | npm install @brajesh31-dev/ink-drawer-trigger |
| Modal Confirm | npm install @brajesh31-dev/ink-modal-confirm |
| Tooltip Pop | npm install @brajesh31-dev/ink-tooltip-pop |
| Popover Toggle | npm install @brajesh31-dev/ink-popover-toggle |
| Step Progress | npm install @brajesh31-dev/ink-step-progress |
| Carousel Controls | npm install @brajesh31-dev/ink-carousel-controls |
| Back to Top | npm install @brajesh31-dev/ink-back-to-top |
| Character Counter | npm install @brajesh31-dev/ink-character-counter |
| Clearable Input | npm install @brajesh31-dev/ink-clearable-input |
| Password Reveal | npm install @brajesh31-dev/ink-password-reveal |
| Validation Input | npm install @brajesh31-dev/ink-validation-input |
| Search Filter | npm install @brajesh31-dev/ink-search-filter |
| Tag Input | npm install @brajesh31-dev/ink-tag-input |
| Copy Button | npm install @brajesh31-dev/ink-copy-button |
| File Input | npm install @brajesh31-dev/ink-file-input |
| Textarea Expand | npm install @brajesh31-dev/ink-textarea-expand |
| PIN Code Entry | npm install @brajesh31-dev/ink-pin-code-entry |
| Editable Label | npm install @brajesh31-dev/ink-editable-label |
| Inline Number Edit | npm install @brajesh31-dev/ink-inline-number-edit |
| Date Choice | npm install @brajesh31-dev/ink-date-choice |
| Time Choice | npm install @brajesh31-dev/ink-time-choice |
| Dismiss Notice | npm install @brajesh31-dev/ink-dismiss-notice |
| Progress Bar | npm install @brajesh31-dev/ink-progress-bar |
| Circular Progress | npm install @brajesh31-dev/ink-circular-progress |
| Status Badge | npm install @brajesh31-dev/ink-status-badge |
| Toast Trigger | npm install @brajesh31-dev/ink-toast-trigger |
| Countdown | npm install @brajesh31-dev/ink-countdown |
| Stopwatch | npm install @brajesh31-dev/ink-stopwatch |
| Skeleton Preference | npm install @brajesh31-dev/ink-skeleton-preference |
| Tabular Sort | npm install @brajesh31-dev/ink-tabular-sort |
| Filter Reset | npm install @brajesh31-dev/ink-filter-reset |
| List Selection | npm install @brajesh31-dev/ink-list-selection |
| Keyboard Shortcut Recorder | npm install @brajesh31-dev/ink-keyboard-shortcut-recorder |
| Export Action | npm install @brajesh31-dev/ink-export-action |
| Final Action Review | npm install @brajesh31-dev/ink-final-action-review |

Umbrella: `npm install @brajesh31-dev/ink-impact-controls`.

GitHub Packages access may require authentication. No npmjs staging or publication is performed.
