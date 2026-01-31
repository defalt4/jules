# UI Library

This is a StencilJS component library containing basic UI components.

## Components

### ui-button

A simple button component.

Properties:
- `label`: Button text.
- `type`: Button type (button, submit, reset).
- `disabled`: Whether the button is disabled.

### ui-input

A simple input component.

Properties:
- `value`: Input value.
- `placeholder`: Placeholder text.
- `type`: Input type.

Events:
- `valueChange`: Emitted when the value changes.

### ui-card

A card container component.

Usage:
```html
<ui-card>
  <p>Card content</p>
</ui-card>
```

## Getting Started

To start building a new web component using Stencil, clone this repo to a new directory:

```bash
git clone https://github.com/stenciljs/component-starter.git ui-library
cd ui-library
git remote rm origin
```

and run:

```bash
npm install
npm start
```

To build the component for production, run:

```bash
npm run build
```

To run the unit tests for the components, run:

```bash
npm test
```
