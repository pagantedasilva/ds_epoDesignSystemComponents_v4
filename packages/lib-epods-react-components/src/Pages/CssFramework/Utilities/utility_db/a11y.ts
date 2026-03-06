// Auto-generated - do not edit manually
// Source: util-a11y.min.css

export default [
  {
    label: 'sr-only',
    definition:
      '.sr-only, .visually-hidden {\n    clip: rect(0,0,0,0) !important;\n    border-width: 0 !important;\n    height: 1px !important;\n    left: -10000px;\n    margin: -1px !important;\n    overflow: hidden !important;\n    padding: 0 !important;\n    position: absolute !important;\n    white-space: nowrap !important;\n    width: 1px !important;\n}',
    group: 'a11y',
  },
  {
    label: 'sr-only-focusable',
    definition:
      '.sr-only-focusable:focus {\n    clip: auto !important;\n    height: auto !important;\n    margin: inherit !important;\n    overflow: visible !important;\n    padding: inherit !important;\n    position: static !important;\n    white-space: normal !important;\n    width: auto !important;\n}',
    group: 'a11y',
  },
  {
    label: 'focus-ring',
    definition:
      '.focus-ring:focus {\n    box-shadow: 0 0 0 2.01px var(--epods--color-bg),0 0 0 4.01px var(--epods--color-border-focus) !important;\n    outline: 2.01px solid transparent !important;\n    outline-offset: 0;\n    z-index: 1;\n}',
    group: 'a11y',
  },
  {
    label: 'focus-ring-outline',
    definition:
      '.focus-ring-outline:focus {\n    outline: 2.01px solid var(--epods--color-border-focus) !important;\n    outline-offset: 0;\n}',
    group: 'a11y',
  },
  {
    label: 'focus-ring-inset',
    definition:
      '.focus-ring-inset:focus {\n    box-shadow: 0 0 0 2.01px var(--epods--color-border-focus) inset !important;\n}',
    group: 'a11y',
  },
  {
    label: 'focus-ring-inset',
    definition:
      '.focus-ring-inset:focus, .focus-ring-no-gap:focus {\n    outline: 2.01px solid transparent !important;\n    outline-offset: 0;\n    z-index: 1;\n}',
    group: 'a11y',
  },
  {
    label: 'focus-ring-no-gap',
    definition:
      '.focus-ring-no-gap:focus {\n    box-shadow: 0 0 0 2.01px var(--epods--color-border-focus) !important;\n}',
    group: 'a11y',
  },
  {
    label: 'motion-reduce',
    definition:
      '@media (prefers-reduced-motion:reduce) {\n    .motion-reduce {\n        scroll-behavior: auto !important;\n    }\n}',
    group: 'a11y',
  },
  {
    label: 'motion-reduce',
    definition:
      '@media (prefers-reduced-motion:reduce) {\n    .motion-reduce, :not(.motion-safe):not(.motion-safe *), :not(.motion-safe):not(.motion-safe *):after, :not(.motion-safe):not(.motion-safe *):before {\n        animation-duration: .01ms !important;\n        animation-iteration-count: 1 !important;\n        transition-duration: .01ms !important;\n    }\n}',
    group: 'a11y',
  },
  {
    label: 'skip-link',
    definition:
      '#skiplinks a, .skip-link, .skip-links a {\n    background: #fff;\n    color: #000;\n    left: 0;\n    position: absolute;\n    top: -40px;\n    -webkit-transition: top .5s ease-out;\n    transition: top .5s ease-out;\n    z-index: 100;\n}',
    group: 'a11y',
  },
  {
    label: 'skip-link',
    definition: '#skiplinks a:focus, .skip-link:focus, .skip-links a:focus {\n    top: 0 !important;\n}',
    group: 'a11y',
  },
  {
    label: 'p-hidden-accessible',
    definition: '.p-hidden-accessible {\n    opacity: 0;\n}',
    group: 'a11y',
  },
];
