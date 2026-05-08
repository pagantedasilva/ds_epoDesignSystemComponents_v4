/**
 * Figma Code Connect mapping for RadioGroup component
 *
 * Connected to: UI-kit-v4 RadioGroup component
 *
 * Note: RadioGroup page is missing in storybook or website!
 *
 * | prop         | comment                                                                                                         |
 * |--------------|-----------------------------------------------------------------------------------------------------------------|
 * | large (size) | Missing in Figma but is present in code.                                                                        |
 * | items        | Not mappable from Figma - requires manual array since these props are not on the top level of the component in Figma. |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { RadioGroup } from './index';

// RadioGroup/Vertical
figma.connect(RadioGroup, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1204-105481', {
  imports: ["import { RadioGroup } from '@epo/epods-react-components/lib/Components/Radio-group'"],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    legend: figma.boolean('hasLegend', {
      true: figma.string('Legend.content'),
      false: undefined,
    }),
  },
  example: ({ size, legend }) => {
    return (
      <RadioGroup
        align="vertical"
        size={size}
        legend={legend}
        items={[
          { label: 'Option 1', value: '1', description: 'Optional text' },
          { label: 'Option 2', value: '2', description: 'Optional text' },
          { label: 'Option 3', value: '3', disabled: true },
        ]}
      />
    );
  },
});

// RadioGroup/Horizontal
figma.connect(RadioGroup, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=1429-1514311', {
  imports: ["import { RadioGroup } from '@epo/epods-react-components/lib/Components/Radio-group'"],
  props: {
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),
    legend: figma.boolean('hasLegend', {
      true: figma.string('Legend.content'),
      false: undefined,
    }),
  },
  example: ({ size, legend }) => {
    return (
      <RadioGroup
        align="horizontal"
        size={size}
        legend={legend}
        items={[
          { label: 'Option 1', value: '1', description: 'Optional text' },
          { label: 'Option 2', value: '2', description: 'Optional text' },
          { label: 'Option 3', value: '3', disabled: true },
        ]}
      />
    );
  },
});
