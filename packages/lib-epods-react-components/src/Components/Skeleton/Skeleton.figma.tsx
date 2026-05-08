/**
 * Figma Code Connect mapping for Skeleton component
 *
 * Connected to: UI-kit-v4 Skeleton component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=8468-2180&t=C26OyOVYCOBPPGHv-0
 *
 * | prop      | comment                                                                                          |
 * |-----------|--------------------------------------------------------------------------------------------------|
 * | size      | Possible to set via width/height in code but in Figma it is set via pre-defined sizes.          |
 * | rows      | Missing in Figma but is present in code.                                                         |
 * | rowHeight | Missing in Figma but is present in code.                                                         |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Skeleton } from './index';

figma.connect(
  Skeleton,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=8468-2180&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Skeleton } from '@epo/epods-react-components/lib/Components/Skeleton'"],
    props: {
      type: figma.enum('type', {
        square: 'square',
        circle: 'circle',
      }),
    },
    example: ({ type }) => {
      const borderRadius = type === 'circle' ? '50%' : undefined;

      return <Skeleton borderRadius={borderRadius} />;
    },
  }
);
