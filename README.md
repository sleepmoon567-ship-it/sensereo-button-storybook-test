# Sensereo — button interaction test

[Try the buttons in Storybook](https://main--6b3239cc3668228c1c3d6431.chromatic.com/?path=/story/figma-interactive-buttons--comparison) · [Download the source ZIP](https://github.com/sleepmoon567-ship-it/sensereo-button-storybook-test/archive/refs/heads/main.zip)

Public design-to-code pilot, limited to the three Figma / Interactive buttons:
- ExploreFill — expand fill
- OutlineTrace — outline trace
- SlidingUnderline — sliding underline

## Preview

`npm ci` installs the locked dependencies. Run `npm run storybook` for the interactive preview, or `npm run build-storybook` to generate the static Storybook build.

## Component handoff

- `src/FigmaButtons.jsx`: three reusable React components
- `src/figma-buttons.css`: visual styles and motion
- `src/FigmaButtons.stories.jsx`: component demonstrations and state controls
- `src/figma-assets/manrope.ttf`: required preview font

Components accept a label, state, disabled flag and click callback. No production navigation URLs or business logic are included. The motion geometry has been recreated in CSS; developer approval is required before production use, and WordPress integration may require a framework-compatible adaptation.

This test is for evaluation only. The bundled Manrope font is covered by the [SIL Open Font License](src/figma-assets/OFL.txt).
