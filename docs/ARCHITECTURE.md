# Interaction architecture

Each file under `controls/` is a complete ES module: custom-element class, Shadow DOM markup, embedded styles, local state, semantics and registration. There are no external runtime imports.

## State and animation

State is assigned only by the real action or an explicit value setter. Rendering projects it into native checked/pressed/expanded state, accessible labels or status, movement geometry, and the associated form value. Visual transitions do not gate success.

## Integration

Import the module, use its custom-element tag with `name`, and read its `value`. For event-driven inputs, subscribe to input/change events. Disclosure and notification components accept content via slots. Local time, clipboard, file, and export controls never send data to a server. Clipboard requires a browser-supported context and user activation; export reports a request rather than claiming the OS saved it.

## Design differences

Typography is the visual object: moving thumbs, ink slash, paper hinge, rotating stamp, traveling cue, reversible panel, fill, timer pulse, or response marker. Ordinary control semantics remain available. Reduced-motion styles suppress nonessential motion without removing state or functionality.

## Gallery

`catalog.js` is a static manifest; `gallery.js` paginates and filters it and imports selected standalone modules. `demo.html` exercises the same source through a native form. The gallery is not required for installation. Build-only metadata, scripts and tests do not add runtime dependencies.
