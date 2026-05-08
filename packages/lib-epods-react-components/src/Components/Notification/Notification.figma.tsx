/**
 * Figma Code Connect mapping for Notification component
 *
 * Connected to: UI-kit-v4 Notification component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3213-63720&t=C26OyOVYCOBPPGHv-0
 *
 * | prop      | comment                                                                                                                                                                                                                                                                                                                                                                |
 * |-----------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | showIcon  | Missing in Figma but is present in code.                                                                                                                                                                                                                                                                                                                               |
 * | closeable | Missing in Figma but is present in code.                                                                                                                                                                                                                                                                                                                               |
 * | shadow    | Missing in Figma but is present in code.                                                                                                                                                                                                                                                                                                                               |
 * | title     | Missing in Figma but is present in code.                                                                                                                                                                                                                                                                                                                               |
 * | actions   | We have hasActions prop in Figma which is showing/hiding buttons/links in the bottom part of the Notification component, however we don't have a way to customize those buttons/links in Figma (like we do in code with actions prop which accepts array of objects with text, url and action properties) so we are only able to show/hide them without customizing their content. |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Notification } from './index';

figma.connect(
  Notification,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=3213-63720&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Notification } from '@epo/epods-react-components/lib/Components/Notification'"],
    props: {
      type: figma.enum('type', {
        information: 'info',
        success: 'positive',
        warning: 'warning',
        error: 'negative',
        neutral: 'neutral',
      }),
      text: figma.string('text'),
      hasActions: figma.boolean('hasActions'),
    },
    example: ({ type, text }) => {
      return <Notification theme={type} text={text} />;
    },
  }
);
