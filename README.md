# Ink Impact Controls

**Every action lands.** Individual dependency-free UI controls inspired by original manga sound-effect choreography. The sound-effect lettering is part of the actual mechanism, not a decorative GIF. State remains native and editable; the control itself is exactly one JavaScript module with inline styles and original vector art.

[Live interactive gallery](https://brajesh31-dev.github.io/ink-impact-controls/) · [Installation](docs/INSTALL.md) · [Choreography](docs/CHOREOGRAPHY.md)

## Use a control

```html
<script type="module" src="./ink-snap-toggle.js"></script>
<ink-snap-toggle name="enabled" label="Enable notifications"></ink-snap-toggle>
```

Download just one file from the gallery. There are no runtime imports, fonts, image requests or libraries. Native keyboard interaction, form values, disabled state, form reset and reduced-motion preferences are considered.

## Initial controls

| Control | Purpose | Interaction |
|---|---|---|
| Snap Toggle | binary switch | KLIK/KLAK lettering crosses the track |
| Impact Check | checkbox | an ink stroke writes a reversible check |
| Slash Range | bounded slider | ZIP lettering travels with the selected value |

## Development

`npm run check` checks the source modules. The development-only browser harness runs via `npm test`; end users install no dependencies. Pages deploy through GitHub Actions.

The MIT license applies to original code. Visual lettering and shapes are original; no franchise imagery or copyrighted soundtrack is reproduced.
