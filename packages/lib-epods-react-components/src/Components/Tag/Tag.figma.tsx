/**
 * Figma Code Connect mapping for Tag component
 *
 * Connected to: UI-kit-v4 Tag component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=237-26092&t=C26OyOVYCOBPPGHv-0
 *
 * | prop    | comment                                                                                                                                                                  |
 * |---------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
 * | colour  | Outline variants of colours are not available as option from the colour prop in Figma. However, they are available through a combination of colour and isOutlined props. |
 * | mini    | Missing in Figma but is present in code.                                                                                                                                 |
 * | large   | Missing in Figma but is present in code.                                                                                                                                 |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Tag } from './index';

figma.connect(
  Tag,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=237-26092&t=C26OyOVYCOBPPGHv-0',
  {
    imports: ["import { Tag } from '@epo/epods-react-components/lib/Components/Tag'"],
    props: {
      closeable: figma.boolean('isClosable'),
      disabled: figma.boolean('isDisabled'),
      colour: figma.enum('colour', {
        indigo: 'indigo',
        cyan: 'cyan',
        'blue-grey': 'blue-grey',
        white: 'white',
      }),
      isOutlined: figma.boolean('isOutlined'),
      size: figma.enum('size', {
        default: 'default',
        compact: 'compact',
      }),

      text: figma.string('text'),
    },
    example: ({ size, colour, isOutlined, closeable, disabled, text }) => {
      let theme: string;
      if (colour === 'white') {
        theme = 'outline';
      } else if (isOutlined) {
        theme = `outline-${colour}`;
      } else {
        theme = colour;
      }

      return (
        <Tag theme={theme as any} size={size} closeable={closeable} disabled={disabled}>
          {text}
        </Tag>
      );
    },
  }
);
