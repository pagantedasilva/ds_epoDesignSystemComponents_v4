/**
 * Figma Code Connect mapping for Avatar component
 *
 * Connected to: UI-kit-v4 Avatar component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2024-4267&t=ObFih1YrrK1Be0h2-0
 *
 * | prop           | comment                                                                                                                |
 * |----------------|------------------------------------------------------------------------------------------------------------------------|
 * | default (size) | Missing in Figma but is present in code.                                                                               |
 * | x-large (size) | Missing in Figma but is present in code.                                                                               |
 * | src            | Prop is missing in Figma, but present in code. When no src prop is used, initials are shown in the avatar automatically. |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Avatar } from './index';

figma.connect(
  Avatar,
  'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=2024-4267&t=ObFih1YrrK1Be0h2-0',
  {
    imports: ["import { Avatar } from '@epo/epods-react-components/lib/Components/Avatar'"],
    props: {
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        large: 'large',
      }),
      name: figma.string('hasName.name'),
    },
    example: ({ size, name }) => {
      return <Avatar size={size} name={name} />;
    },
  }
);
