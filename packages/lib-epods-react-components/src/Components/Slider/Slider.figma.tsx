/**
 * Figma Code Connect mapping for Slider component
 *
 * Connected to: UI-kit-v4 Slider component
 *
 * Slider has two variants in Figma:
 * - Slider/Default - single value slider (node-id=3443-40336)
 * - Slider/Range - range slider with two values (node-id=3786-13113)
 *
 * | prop     | comment                                                      |
 * |----------|--------------------------------------------------------------|
 * | disabled | Missing in Figma but is present in code.                     |
 * | min      | Missing in Figma props but can be set in code.               |
 * | max      | Missing in Figma props but can be set in code.               |
 * | value    | Missing in Figma props but can be set in code.               |
 */

import figma from '@figma/code-connect';
import React from 'react';
import { Slider } from './index';

// Slider/Default - single value
figma.connect(Slider, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3443-40336', {
  imports: ["import { Slider } from '@epo/epods-react-components/lib/Components/Slider'"],
  props: {
    percentage: figma.enum('percentage', {
      '10%': 10,
      '30%': 30,
      '50%': 50,
      '70%': 70,
      '90%': 90,
    }),
    kind: figma.enum('Type', {
      Default: 'default',
      Circle: 'circle',
    }),
  },
  example: ({ percentage, kind }) => {
    return <Slider value={[percentage || 50]} kind={kind} />;
  },
});

// Slider/Range - range with two values
figma.connect(Slider, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3786-13113', {
  imports: ["import { Slider } from '@epo/epods-react-components/lib/Components/Slider'"],
  props: {
    percentage: figma.enum('percentage', {
      '10%': 10,
      '30%': 30,
      '50%': 50,
      '70%': 70,
    }),
    kind: figma.enum('Type', {
      Default: 'default',
      Circle: 'circle',
    }),
  },
  example: ({ percentage, kind }) => {
    const startValue = percentage || 30;
    const endValue = startValue + 40;

    return <Slider value={[startValue, endValue]} kind={kind} />;
  },
});
