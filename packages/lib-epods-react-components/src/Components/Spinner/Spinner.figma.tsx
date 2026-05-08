/**
 * Figma Code Connect mapping for Spinner component
 *
 * Connected to: UI-kit-v4 Spinner component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=13072-11083
 *
 * | prop                          | comment                                                                                                |
 * |-------------------------------|--------------------------------------------------------------------------------------------------------|
 * | error, warning, success (type)| Missing in Figma but are present in code as validation colors (from Validations variable mode).       |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Spinner } from './index';

figma.connect(Spinner, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=13072-11083', {
  imports: ["import { Spinner } from '@epo/epods-react-components/lib/Components/Spinner'"],
  props: {
    type: figma.enum('type', {
      neutral: 'default',
      inherit: 'inherit',
    }),
    size: figma.enum('size', {
      S: 'small',
      M: 'medium',
      L: 'large',
    }),
    hasMessage: figma.boolean('hasMessage'),
  },
  example: ({ type, size, hasMessage }) => {
    return <Spinner theme={type} size={size} loadingText={hasMessage} />;
  },
});
