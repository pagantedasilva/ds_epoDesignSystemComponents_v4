/**
 * Figma Code Connect mapping for Steps component
 *
 * Connected to: UI-kit-v4 Steps component
 *
 * | prop  | comment                                                                      |
 * |-------|------------------------------------------------------------------------------|
 * | size  | Missing in Figma but is present in code.                                     |
 * | model | Not mappable from Figma - requires manual array of {label: string}.          |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Steps } from './index';

// Steps/EqualWidths
figma.connect(Steps, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=13638-157666', {
  imports: ["import { Steps } from '@epo/epods-react-components/lib/Components/Steps'"],
  props: {
    type: figma.enum('type', {
      dot: 'dot',
      circle: 'circle',
      square: 'square',
      icon: 'icon',
    }),
  },
  example: ({ type }) => {
    // Map Figma type to code variant
    let variant: 'circle' | 'square' | 'decorated-circle' | 'decorated-square' | undefined;
    if (type === 'circle') variant = 'circle';
    else if (type === 'square') variant = 'square';
    else if (type === 'icon') variant = 'decorated-circle';

    return (
      <Steps
        variant={variant}
        model={[{ label: 'Step 1' }, { label: 'Step 2' }, { label: 'Step 3' }, { label: 'Step 4' }]}
      />
    );
  },
});

// Steps/VariableWidths
figma.connect(Steps, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=8276-52047', {
  imports: ["import { Steps } from '@epo/epods-react-components/lib/Components/Steps'"],
  props: {
    type: figma.enum('type', {
      dot: 'dot',
      circle: 'circle',
      square: 'square',
      icon: 'icon',
    }),
  },
  example: ({ type }) => {
    let variant: 'circle' | 'square' | 'decorated-circle' | 'decorated-square' | undefined;
    if (type === 'circle') variant = 'circle';
    else if (type === 'square') variant = 'square';
    else if (type === 'icon') variant = 'decorated-circle';

    return (
      <Steps
        variant={variant}
        model={[{ label: 'Step 1' }, { label: 'Step 2' }, { label: 'Step 3' }, { label: 'Step 4' }]}
      />
    );
  },
});
