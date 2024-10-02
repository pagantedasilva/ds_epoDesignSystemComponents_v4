# Overview

This repository contains the v4 of the official EPO Design System (DS), a collection of reusable UI components, patterns, and utilities.

## Project structure

This monorepo contains multiple libraries managed using Lerna. Here is a brief overview of the packages:

```bash
└──packages
   ├── lib-epods-ckeditor-build
   ├── lib-epods-ckeditor-component
   ├── lib-epods-product-patterns
   ├── lib-epods-react-components
   ├── lib-epods-react-components-corporate
   └── lib-epods-svg-icons
```

### lib-epods-ckeditor-build

The DS' CKEditor solution is divided in two parts. First, we have the build that contains a custom CKEditor build and plugins. This is simply the build and it is not to be used by itself, it should be injected in the component. For more specifics about this package see the [CKEDITOR_BUILD document](overview/CKEDITOR_BUILD.md).

### lib-epods-ckeditor-component

The second part of DS' CKEditor solution is the component itself. This custom component wraps the CKEditor within an `<iframe>` to be able to be used within microfrontends without issues. For more specifics about this package see the [REACT_COMPONENTS document](overview/REACT_COMPONENTS.md).

### lib-epods-product-patterns

Application specific components and patterns.

### lib-epods-react-components

The core React components for the design system. This package contains all the neutral themed components, it hosts from atomic components such as buttons, to a more complex ones like the AppSwitcher that is composed from atomic components within the DS. For more specifics about this package see the [REACT_COMPONENTS document](overview/WIP_REACT_COMPONENTS.md).

### lib-epods-react-components-corporate

Corporate-specific components.

### lib-epods-svg-icons

SVG icon library for the design system.

## Libraries used
